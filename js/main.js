/**
 * 主程序：游戏状态、导航、战役流程、保存
 */

const Game = {
  state: null,
  storyQueue: [],
  storyCallback: null,

  // 初始化
  init() {
    const saved = Save.load();
    if (saved) {
      this.state = saved;
      this.migrateState();
    } else {
      this.state = Save.createInitialState();
    }
    this.updateResourceBar();
  },

  // 简单的存档迁移（未来扩展用）
  migrateState() {
    if (!this.state.version) this.state.version = 1;
    if (!this.state.battleState) this.state.battleState = null;
  },

  // 更新资源显示
  updateResourceBar() {
    const els = ['money', 'parts', 'ace'];
    const keys = ['money', 'parts', 'acePoints'];
    els.forEach((id, i) => {
      const el = document.getElementById('res-' + id);
      if (el) el.textContent = this.state.player[keys[i]] || 0;
    });
  },

  // 导航
  showTitle() {
    if (Battle.running) Battle.stop();
    UI.showScreen('screen-title');
  },

  showHangar() {
    UI.showScreen('screen-hangar');
    Hangar.init();
  },

  showEditors() {
    UI.showScreen('screen-editors');
    Editors.init();
  },

  showCampaign() {
    UI.showScreen('screen-campaign');
    this.renderCampaignList();
  },

  // 渲染战役列表
  renderCampaignList() {
    const container = document.getElementById('campaign-list');
    container.innerHTML = this.state.campaigns.map(c => {
      const completed = c.levels.filter(lid => this.state.player.completedLevels.includes(lid)).length;
      const total = c.levels.length;
      const tags = [
        UI.tag(`进度 ${completed}/${total}`),
        UI.tag(`${total} 个关卡`)
      ].join('');
      const content = `<p>${c.desc}</p>`;
      return UI.card(c.name, content, tags, `Game.startCampaign('${c.id}')`);
    }).join('');
  },

  // 开始战役
  startCampaign(campaignId) {
    const campaign = findById(this.state.campaigns, campaignId);
    if (!campaign) return;
    this.state.currentCampaign = campaignId;
    this.state.currentLevelIndex = 0;
    this.playStory(campaign.story, () => {
      this.startLevel(campaign.levels[0]);
    });
  },

  // 播放剧情
  playStory(storyArray, callback) {
    this.storyQueue = storyArray.map(s => ({ ...s }));
    this.storyCallback = callback;
    UI.showScreen('screen-story');
    this.storyNext();
  },

  storyNext() {
    const panel = document.getElementById('story-text');
    const img = document.getElementById('story-image');
    if (this.storyQueue.length === 0) {
      if (this.storyCallback) this.storyCallback();
      return;
    }
    const scene = this.storyQueue.shift();
    panel.textContent = scene.text || '';
    img.textContent = scene.image ? `[${scene.image}]` : '[剧情画面]';
    if (this.storyQueue.length === 0) {
      document.getElementById('story-next').textContent = '进入战斗';
    } else {
      document.getElementById('story-next').textContent = '继续';
    }
  },

  skipStory() {
    this.storyQueue = [];
    if (this.storyCallback) this.storyCallback();
  },

  // 开始关卡
  startLevel(levelId) {
    const level = findById(this.state.levels, levelId);
    if (!level) return;
    if (level.storyBefore && level.storyBefore.length) {
      this.playStory(level.storyBefore, () => Battle.start(level));
    } else {
      Battle.start(level);
    }
  },

  // 关卡完成后继续
  onLevelComplete(result) {
    const level = findById(this.state.levels, result.levelId);
    if (result.victory) {
      if (!this.state.player.completedLevels.includes(level.id)) {
        this.state.player.completedLevels.push(level.id);
      }
      this.state.player.money += level.rewards.money;
      this.state.player.parts += level.rewards.parts;
      // 经验值分配给驾驶员
      const expEach = Math.floor(level.rewards.exp / Math.max(1, this.state.units.length));
      this.state.units.forEach(u => this.gainPilotExp(u.pilot, expEach));
      UI.toast(`胜利！获得资金 ${level.rewards.money}、零件 ${level.rewards.parts}、经验 ${level.rewards.exp}`);
      this.saveGame();
      // 继续下一关
      const campaign = findById(this.state.campaigns, this.state.currentCampaign);
      if (campaign) {
        const idx = campaign.levels.indexOf(level.id);
        if (idx >= 0 && idx < campaign.levels.length - 1) {
          this.state.currentLevelIndex = idx + 1;
          setTimeout(() => this.startLevel(campaign.levels[idx + 1]), 1200);
          return;
        }
      }
      setTimeout(() => this.showCampaign(), 1200);
    } else {
      UI.toast('任务失败……');
      setTimeout(() => this.showTitle(), 1500);
    }
  },

  // 保存/读取
  saveGame() {
    if (Save.save(this.state)) {
      UI.toast('存档已保存');
    } else {
      UI.toast('存档失败');
    }
    this.updateResourceBar();
  },

  loadGame() {
    const saved = Save.load();
    if (saved) {
      this.state = saved;
      this.migrateState();
      UI.toast('存档已读取');
      this.updateResourceBar();
    } else {
      UI.toast('没有存档，已新建游戏');
      this.state = Save.createInitialState();
      this.updateResourceBar();
    }
  },

  // 导出/导入
  exportData() {
    Save.exportToFile(this.state);
    UI.toast('数据已导出');
  },

  importDataPrompt() {
    const body = `
      <div class="form-group">
        <label>选择 JSON 文件（会覆盖当前游戏数据）</label>
        <input type="file" id="import-file" accept="application/json,.json">
      </div>
      <p class="help-text">可以使用文本编辑器修改导出的 JSON 后再导入。</p>
    `;
    const footer = `
      <button class="btn" onclick="UI.closeModal()">取消</button>
      <button class="btn btn-primary" id="modal-import">导入</button>`;
    UI.openModal('导入游戏数据', body, footer);
    document.getElementById('modal-import').onclick = () => {
      const file = document.getElementById('import-file').files[0];
      if (!file) return UI.toast('请选择文件');
      Save.importFromFile(file, (err, state) => {
        UI.closeModal();
        if (err) return UI.toast('导入失败：文件格式错误');
        Game.state = state;
        Game.migrateState();
        Game.saveGame();
        UI.toast('数据已导入并保存');
      });
    };
  },

  // 驾驶员获得经验
  gainPilotExp(pilot, exp) {
    pilot.exp += exp;
    let leveled = false;
    while (pilot.exp >= (pilot.nextExp || pilot.level * 100)) {
      pilot.exp -= (pilot.nextExp || pilot.level * 100);
      pilot.level++;
      leveled = true;
      // 提升属性
      for (const k of Object.keys(pilot.growth || {})) {
        if (pilot.stats[k] !== undefined) pilot.stats[k] += pilot.growth[k];
      }
      pilot.nextExp = pilot.level * 100;
    }
    if (leveled) UI.toast(`${pilot.name} 升级至 Lv.${pilot.level}！`);
  },

  // 获取模板引用（玩家存档中的版本）
  getMechaTemplate(id) { return findById(this.state.mechaTemplates, id); },
  getPilotTemplate(id) { return findById(this.state.pilotTemplates, id); },
  getWeapon(id) { return findById(this.state.weapons, id); },
  getSpirit(id) { return findById(this.state.spirits, id); },
  getLevel(id) { return findById(this.state.levels, id); },
  getCampaign(id) { return findById(this.state.campaigns, id); }
};

// 启动
document.addEventListener('DOMContentLoaded', () => {
  Game.init();
  window.addEventListener('resize', () => {
    if (Battle.running && Battle.canvas) Battle.resizeCanvas();
  });
});
