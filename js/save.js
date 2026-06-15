/**
 * 存档、读档、JSON 导入导出
 */

const SAVE_KEY = 'flyingtiger2_save';

const Save = {
  // 保存到 LocalStorage
  save(state) {
    try {
      const data = JSON.stringify(state);
      localStorage.setItem(SAVE_KEY, data);
      return true;
    } catch (e) {
      console.error('Save failed:', e);
      return false;
    }
  },

  // 从 LocalStorage 读取
  load() {
    try {
      const data = localStorage.getItem(SAVE_KEY);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.error('Load failed:', e);
      return null;
    }
  },

  // 导出为 JSON 文件
  exportToFile(state, filename = 'flyingtiger2_data.json') {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  },

  // 从文件导入 JSON
  importFromFile(file, callback) {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const state = JSON.parse(e.target.result);
        callback(null, state);
      } catch (err) {
        callback(err, null);
      }
    };
    reader.onerror = (e) => callback(e, null);
    reader.readAsText(file);
  },

  // 创建初始存档
  createInitialState() {
    const state = {
      version: 1,
      player: { ...DEFAULT_DATA.initialPlayer },
      units: DEFAULT_DATA.initialUnits.map(u => ({
        instanceId: this.generateId(),
        mecha: createMechaInstance(u.mechaId),
        pilot: createPilotInstance(u.pilotId),
        deployed: true
      })),
      // 玩家可解锁/购买的额外机体模板与驾驶员模板（初始与默认一致）
      mechaTemplates: DEFAULT_DATA.mechaTemplates.map(t => this.cloneTemplate(t)),
      pilotTemplates: DEFAULT_DATA.pilotTemplates.map(t => this.cloneTemplate(t)),
      weapons: DEFAULT_DATA.weapons.map(w => this.cloneTemplate(w)),
      spirits: DEFAULT_DATA.spirits.map(s => this.cloneTemplate(s)),
      skills: { ...DEFAULT_DATA.skills },
      levels: DEFAULT_DATA.levels.map(l => this.cloneLevel(l)),
      campaigns: DEFAULT_DATA.campaigns.map(c => this.cloneCampaign(c)),
      currentCampaign: null,
      currentLevelIndex: 0,
      battleState: null
    };
    return state;
  },

  // 克隆相关函数
  cloneTemplate(t) { return JSON.parse(JSON.stringify(t)); },
  cloneLevel(l) {
    return {
      ...this.cloneTemplate(l),
      allies: l.allies.map(a => ({ ...a })),
      enemies: l.enemies.map(e => ({ ...e })),
      objectives: { ...l.objectives },
      rewards: { ...l.rewards },
      storyBefore: l.storyBefore ? l.storyBefore.map(s => ({ ...s })) : []
    };
  },
  cloneCampaign(c) {
    return {
      ...this.cloneTemplate(c),
      levels: [...c.levels],
      story: c.story ? c.story.map(s => ({ ...s })) : []
    };
  },

  // 生成唯一 ID
  generateId() {
    return 'id_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
  }
};
