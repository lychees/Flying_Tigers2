/**
 * 编辑器系统：机体、驾驶员、关卡、战役
 */

const Editors = {
  currentTab: 'mecha',
  selectedMechaId: null,
  selectedPilotId: null,
  selectedLevelId: null,
  selectedCampaignId: null,
  levelEditor: {
    brush: 'plain',
    placeTeam: 'enemy',
    placeMecha: 'm_ki27',
    placePilot: 'p_en_rookie',
    placeAi: 'aggressive',
    canvas: null,
    ctx: null,
    tileSize: 32,
    dragging: false
  },

  init() {
    this.currentTab = 'mecha';
    this.selectedMechaId = Game.state.mechaTemplates[0]?.id || null;
    this.selectedPilotId = Game.state.pilotTemplates[0]?.id || null;
    this.selectedLevelId = Game.state.levels[0]?.id || null;
    this.selectedCampaignId = Game.state.campaigns[0]?.id || null;
    UI.setActiveTab('.editor-tabs', 0);
    this.render();
  },

  switchTab(tab) {
    this.currentTab = tab;
    const idx = { mecha: 0, pilot: 1, level: 2, campaign: 3 }[tab];
    UI.setActiveTab('.editor-tabs', idx);
    this.render();
  },

  render() {
    const container = document.getElementById('editor-content');
    if (this.currentTab === 'mecha') this.renderMechaEditor(container);
    else if (this.currentTab === 'pilot') this.renderPilotEditor(container);
    else if (this.currentTab === 'level') this.renderLevelEditor(container);
    else if (this.currentTab === 'campaign') this.renderCampaignEditor(container);
  },

  // 通用：保存表单数据到对象
  bindForm(formId, obj, converters) {
    const form = document.getElementById(formId);
    if (!form) return;
    const data = new FormData(form);
    for (const key of data.keys()) {
      let v;
      if (converters && converters[key] === 'array') {
        v = data.getAll(key).map(s => s.trim()).filter(Boolean);
      } else {
        v = data.get(key);
      }
      if (converters && converters[key] === 'number') v = parseFloat(v) || 0;
      else if (converters && converters[key] === 'int') v = parseInt(v) || 0;
      obj[key] = v;
    }
  },

  // ========== 机体编辑器 ==========
  renderMechaEditor(container) {
    const items = Game.state.mechaTemplates.map(t => ({ id: t.id, name: t.name, sub: UI.typeName(t.type) }));
    const selected = Game.getMechaTemplate(this.selectedMechaId) || Game.state.mechaTemplates[0];
    this.selectedMechaId = selected?.id || null;

    const weaponOptions = Game.state.weapons.map(w => `<option value="${w.id}" ${selected?.weapons.includes(w.id) ? 'selected' : ''}>${w.name}</option>`).join('');
    const allWeaponIds = Game.state.weapons.map(w => w.id);

    let detail = '';
    if (selected) {
      detail = `
        <form id="mecha-form" onchange="Editors.saveMecha()">
          <input type="hidden" name="id" value="${selected.id}">
          <div class="form-row">
            <div class="form-group"><label>名称</label><input type="text" name="name" value="${selected.name}"></div>
            <div class="form-group"><label>全名</label><input type="text" name="fullName" value="${selected.fullName || ''}"></div>
          </div>
          <div class="form-row">
            <div class="form-group"><label>类型</label>
              <select name="type">
                <option value="air" ${selected.type === 'air' ? 'selected' : ''}>空战</option>
                <option value="land" ${selected.type === 'land' ? 'selected' : ''}>陆战</option>
                <option value="sea" ${selected.type === 'sea' ? 'selected' : ''}>水战</option>
              </select>
            </div>
            <div class="form-group"><label>颜色</label><input type="color" name="color" value="${selected.color}"></div>
          </div>
          <div class="form-row">
            <div class="form-group"><label>HP</label><input type="number" name="hp" value="${selected.hp}"></div>
            <div class="form-group"><label>EN</label><input type="number" name="en" value="${selected.en}"></div>
            <div class="form-group"><label>装甲</label><input type="number" name="armor" value="${selected.armor}"></div>
            <div class="form-group"><label>运动性</label><input type="number" name="mobility" value="${selected.mobility}"></div>
            <div class="form-group"><label>移动力</label><input type="number" name="move" value="${selected.move}"></div>
            <div class="form-group"><label>成本</label><input type="number" name="cost" value="${selected.cost}"></div>
          </div>
          <div class="form-group">
            <label>武器（多选，Ctrl/Command 点击）</label>
            <select name="weapons" multiple size="6">${weaponOptions}</select>
          </div>
          <div class="form-group"><label>描述</label><textarea name="desc" rows="3">${selected.desc || ''}</textarea></div>
        </form>
        <div style="margin-top:1rem;display:flex;gap:0.5rem;">
          <button class="btn btn-success" onclick="Editors.addMecha()">新建机体</button>
          <button class="btn btn-danger" onclick="Editors.deleteMecha('${selected.id}')">删除</button>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="two-column">
        <div class="list-panel">${UI.selectList(items, "Editors.selectMecha", this.selectedMechaId)}</div>
        <div class="detail-panel">${detail || '没有机体模板'}</div>
      </div>
    `;
  },

  selectMecha(id) {
    this.selectedMechaId = id;
    this.renderMechaEditor(document.getElementById('editor-content'));
  },

  saveMecha() {
    const t = Game.getMechaTemplate(this.selectedMechaId);
    if (!t) return;
    this.bindForm('mecha-form', t, {
      hp: 'int', en: 'int', armor: 'int', mobility: 'int', move: 'int', cost: 'int', weapons: 'array'
    });
    this.renderMechaEditor(document.getElementById('editor-content'));
  },

  addMecha() {
    UI.prompt('新建机体', '输入机体 ID（唯一英文标识）', 'm_new', (id) => {
      if (!id) return;
      if (Game.getMechaTemplate(id)) return UI.toast('ID 已存在');
      const t = JSON.parse(JSON.stringify(Game.state.mechaTemplates[0]));
      t.id = id;
      t.name = '新机体';
      t.weapons = [];
      Game.state.mechaTemplates.push(t);
      this.selectedMechaId = id;
      this.renderMechaEditor(document.getElementById('editor-content'));
      Game.saveGame();
    });
  },

  deleteMecha(id) {
    UI.confirm('删除机体', '确定删除此机体模板吗？游戏中已拥有的实例不受影响。', () => {
      Game.state.mechaTemplates = Game.state.mechaTemplates.filter(t => t.id !== id);
      this.selectedMechaId = Game.state.mechaTemplates[0]?.id || null;
      this.renderMechaEditor(document.getElementById('editor-content'));
      Game.saveGame();
    });
  },

  // ========== 驾驶员编辑器 ==========
  renderPilotEditor(container) {
    const items = Game.state.pilotTemplates.map(p => ({ id: p.id, name: p.name, sub: `Lv.${p.level}` }));
    const selected = Game.getPilotTemplate(this.selectedPilotId) || Game.state.pilotTemplates[0];
    this.selectedPilotId = selected?.id || null;

    const spiritOptions = Game.state.spirits.map(s => `<option value="${s.id}" ${selected?.spirits.includes(s.id) ? 'selected' : ''}>${s.name}</option>`).join('');
    const skillIds = Object.keys(Game.state.skills);
    const skillOptions = skillIds.map(sk => `<option value="${sk}" ${selected?.skills.includes(sk) ? 'selected' : ''}>${Game.state.skills[sk].name}</option>`).join('');

    let detail = '';
    if (selected) {
      detail = `
        <form id="pilot-form" onchange="Editors.savePilot()">
          <input type="hidden" name="id" value="${selected.id}">
          <div class="form-row">
            <div class="form-group"><label>姓名</label><input type="text" name="name" value="${selected.name}"></div>
            <div class="form-group"><label>代号</label><input type="text" name="callsign" value="${selected.callsign}"></div>
            <div class="form-group"><label>等级</label><input type="number" name="level" value="${selected.level}"></div>
          </div>
          <div class="form-row">
            ${['shoot','melee','react','defense','hit','evade','sp'].map(k => `
              <div class="form-group"><label>${this.statLabel(k)}</label><input type="number" name="stats.${k}" value="${selected.stats[k]}"></div>
            `).join('')}
          </div>
          <div class="form-row">
            ${['shoot','melee','react','defense','hit','evade','sp'].map(k => `
              <div class="form-group"><label>${this.statLabel(k)}成长</label><input type="number" name="growth.${k}" value="${selected.growth[k]}"></div>
            `).join('')}
          </div>
          <div class="form-group">
            <label>精神指令</label>
            <select name="spirits" multiple size="6">${spiritOptions}</select>
          </div>
          <div class="form-group">
            <label>技能</label>
            <select name="skills" multiple size="4">${skillOptions}</select>
          </div>
          <div class="form-group"><label>描述</label><textarea name="desc" rows="3">${selected.desc || ''}</textarea></div>
        </form>
        <div style="margin-top:1rem;display:flex;gap:0.5rem;">
          <button class="btn btn-success" onclick="Editors.addPilot()">新建驾驶员</button>
          <button class="btn btn-danger" onclick="Editors.deletePilot('${selected.id}')">删除</button>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="two-column">
        <div class="list-panel">${UI.selectList(items, "Editors.selectPilot", this.selectedPilotId)}</div>
        <div class="detail-panel">${detail || '没有驾驶员模板'}</div>
      </div>
    `;
  },

  statLabel(k) {
    return { shoot: '射击', melee: '格斗', react: '反应', defense: '防御', hit: '命中', evade: '回避', sp: 'SP' }[k];
  },

  selectPilot(id) {
    this.selectedPilotId = id;
    this.renderPilotEditor(document.getElementById('editor-content'));
  },

  savePilot() {
    const p = Game.getPilotTemplate(this.selectedPilotId);
    if (!p) return;
    const form = document.getElementById('pilot-form');
    const data = new FormData(form);
    p.name = data.get('name');
    p.callsign = data.get('callsign');
    p.level = parseInt(data.get('level')) || 1;
    p.desc = data.get('desc');
    p.spirits = data.getAll('spirits');
    p.skills = data.getAll('skills');
    for (const k of ['shoot','melee','react','defense','hit','evade','sp']) {
      p.stats[k] = parseInt(data.get('stats.' + k)) || 0;
      p.growth[k] = parseInt(data.get('growth.' + k)) || 0;
    }
  },

  addPilot() {
    UI.prompt('新建驾驶员', '输入驾驶员 ID（唯一英文标识）', 'p_new', (id) => {
      if (!id) return;
      if (Game.getPilotTemplate(id)) return UI.toast('ID 已存在');
      const p = JSON.parse(JSON.stringify(Game.state.pilotTemplates[0]));
      p.id = id;
      p.name = '新驾驶员';
      p.spirits = [];
      p.skills = [];
      Game.state.pilotTemplates.push(p);
      this.selectedPilotId = id;
      this.renderPilotEditor(document.getElementById('editor-content'));
      Game.saveGame();
    });
  },

  deletePilot(id) {
    UI.confirm('删除驾驶员', '确定删除此驾驶员模板吗？', () => {
      Game.state.pilotTemplates = Game.state.pilotTemplates.filter(p => p.id !== id);
      this.selectedPilotId = Game.state.pilotTemplates[0]?.id || null;
      this.renderPilotEditor(document.getElementById('editor-content'));
      Game.saveGame();
    });
  },

  // ========== 关卡编辑器 ==========
  renderLevelEditor(container) {
    const items = Game.state.levels.map(l => ({ id: l.id, name: l.name, sub: `${l.width}x${l.height}` }));
    const selected = Game.getLevel(this.selectedLevelId) || Game.state.levels[0];
    this.selectedLevelId = selected?.id || null;

    const mechaOptions = Game.state.mechaTemplates.map(m => `<option value="${m.id}" ${m.id === this.levelEditor.placeMecha ? 'selected' : ''}>${m.name}</option>`).join('');
    const pilotOptions = Game.state.pilotTemplates.map(p => `<option value="${p.id}" ${p.id === this.levelEditor.placePilot ? 'selected' : ''}>${p.name}</option>`).join('');
    const terrOptions = Object.entries(DEFAULT_DATA.terrains).map(([id, t]) =>
      `<button class="tool-btn ${this.levelEditor.brush === id ? 'active' : ''}" onclick="Editors.setBrush('${id}')">${t.name}</button>`
    ).join('');

    let detail = '';
    if (selected) {
      detail = `
        <div class="form-row" style="margin-bottom:1rem;">
          <div class="form-group"><label>关卡名</label><input type="text" id="le-name" value="${selected.name}" onchange="Editors.saveLevel()"></div>
          <div class="form-group"><label>宽度</label><input type="number" id="le-w" value="${selected.width}" onchange="Editors.resizeLevel()" min="4" max="32"></div>
          <div class="form-group"><label>高度</label><input type="number" id="le-h" value="${selected.height}" onchange="Editors.resizeLevel()" min="4" max="32"></div>
        </div>
        <div class="editor-map-wrap">
          <div class="editor-toolbar">
            <span>地形：</span>
            ${terrOptions}
            <span style="margin-left:1rem;">放置：</span>
            <button class="tool-btn ${this.levelEditor.brush === 'ally' ? 'active' : ''}" onclick="Editors.setBrush('ally')">友军</button>
            <button class="tool-btn ${this.levelEditor.brush === 'enemy' ? 'active' : ''}" onclick="Editors.setBrush('enemy')">敌军</button>
            <button class="tool-btn ${this.levelEditor.brush === 'erase' ? 'active' : ''}" onclick="Editors.setBrush('erase')">擦除</button>
            <select onchange="Editors.levelEditor.placeMecha=this.value" style="margin-left:0.5rem;">${mechaOptions}</select>
            <select onchange="Editors.levelEditor.placePilot=this.value">${pilotOptions}</select>
            <select onchange="Editors.levelEditor.placeAi=this.value">
              <option value="aggressive">积极</option>
              <option value="cautious">谨慎</option>
            </select>
            <span style="margin-left:1rem;">胜利：</span>
            <select id="le-victory" onchange="Editors.saveLevel()">
              <option value="annihilate" ${selected.objectives.victory === 'annihilate' ? 'selected' : ''}>全灭敌军</option>
              <option value="destroy_bosses" ${selected.objectives.victory === 'destroy_bosses' ? 'selected' : ''}>击破 BOSS</option>
            </select>
          </div>
          <canvas id="level-editor-canvas" class="editor-canvas" width="${selected.width * this.levelEditor.tileSize}" height="${selected.height * this.levelEditor.tileSize}"></canvas>
          <p class="help-text">左键绘制地形或放置单位，右键删除单位。</p>
        </div>
        <div style="margin-top:1rem;display:flex;gap:0.5rem;">
          <button class="btn btn-success" onclick="Editors.addLevel()">新建关卡</button>
          <button class="btn btn-danger" onclick="Editors.deleteLevel('${selected.id}')">删除关卡</button>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="two-column">
        <div class="list-panel">${UI.selectList(items, "Editors.selectLevel", this.selectedLevelId)}</div>
        <div class="detail-panel">${detail || '没有关卡'}</div>
      </div>
    `;

    if (selected) {
      this.initLevelEditorCanvas(selected);
    }
  },

  selectLevel(id) {
    this.selectedLevelId = id;
    this.renderLevelEditor(document.getElementById('editor-content'));
  },

  setBrush(brush) {
    this.levelEditor.brush = brush;
    this.renderLevelEditor(document.getElementById('editor-content'));
  },

  initLevelEditorCanvas(level) {
    const c = document.getElementById('level-editor-canvas');
    if (!c) return;
    this.levelEditor.canvas = c;
    this.levelEditor.ctx = c.getContext('2d');
    this.drawLevelEditor(level);

    c.onmousedown = (e) => {
      this.levelEditor.dragging = true;
      this.handleLevelEditorClick(e);
    };
    c.onmousemove = (e) => {
      if (this.levelEditor.dragging) this.handleLevelEditorClick(e);
    };
    c.onmouseup = () => { this.levelEditor.dragging = false; };
    c.onmouseleave = () => { this.levelEditor.dragging = false; };
    c.oncontextmenu = (e) => {
      e.preventDefault();
      this.handleLevelEditorErase(e);
    };
  },

  getLevelEditorCell(e) {
    const c = this.levelEditor.canvas;
    const rect = c.getBoundingClientRect();
    const x = Math.floor((e.clientX - rect.left) / this.levelEditor.tileSize);
    const y = Math.floor((e.clientY - rect.top) / this.levelEditor.tileSize);
    const level = Game.getLevel(this.selectedLevelId);
    if (x < 0 || y < 0 || x >= level.width || y >= level.height) return null;
    return { x, y };
  },

  handleLevelEditorClick(e) {
    const cell = this.getLevelEditorCell(e);
    if (!cell) return;
    const level = Game.getLevel(this.selectedLevelId);
    const grid = Campaign.parseTerrain(level.terrainLayout);
    const brush = this.levelEditor.brush;

    if (DEFAULT_DATA.terrains[brush]) {
      grid[cell.y][cell.x] = brush;
      level.terrainLayout = Campaign.stringifyTerrain(grid);
    } else if (brush === 'ally' || brush === 'enemy') {
      // 不能放在水域上
      if (grid[cell.y][cell.x] === 'water') return;
      // 移除同位置单位
      level.allies = level.allies.filter(u => !(u.x === cell.x && u.y === cell.y));
      level.enemies = level.enemies.filter(u => !(u.x === cell.x && u.y === cell.y));
      const unit = {
        mechaId: this.levelEditor.placeMecha,
        pilotId: this.levelEditor.placePilot,
        x: cell.x,
        y: cell.y,
        ai: this.levelEditor.placeAi
      };
      if (brush === 'ally') level.allies.push(unit);
      else level.enemies.push(unit);
    }
    this.drawLevelEditor(level);
  },

  handleLevelEditorErase(e) {
    const cell = this.getLevelEditorCell(e);
    if (!cell) return;
    const level = Game.getLevel(this.selectedLevelId);
    level.allies = level.allies.filter(u => !(u.x === cell.x && u.y === cell.y));
    level.enemies = level.enemies.filter(u => !(u.x === cell.x && u.y === cell.y));
    this.drawLevelEditor(level);
  },

  drawLevelEditor(level) {
    const ctx = this.levelEditor.ctx;
    const ts = this.levelEditor.tileSize;
    const grid = Campaign.parseTerrain(level.terrainLayout);

    ctx.clearRect(0, 0, this.levelEditor.canvas.width, this.levelEditor.canvas.height);
    for (let y = 0; y < level.height; y++) {
      for (let x = 0; x < level.width; x++) {
        const terr = DEFAULT_DATA.terrains[grid[y][x]];
        ctx.fillStyle = terr.color;
        ctx.fillRect(x * ts, y * ts, ts, ts);
        ctx.strokeStyle = 'rgba(0,0,0,0.3)';
        ctx.strokeRect(x * ts, y * ts, ts, ts);
      }
    }

    const drawUnits = (list, color) => {
      list.forEach(u => {
        ctx.fillStyle = color;
        ctx.fillRect(u.x * ts + 4, u.y * ts + 4, ts - 8, ts - 8);
        ctx.fillStyle = '#fff';
        ctx.font = '10px sans-serif';
        ctx.textAlign = 'center';
        const p = Game.getPilotTemplate(u.pilotId);
        ctx.fillText(p ? p.name.slice(0, 2) : '?', u.x * ts + ts/2, u.y * ts + ts/2 + 4);
      });
    };
    drawUnits(level.allies, 'rgba(74, 144, 226, 0.8)');
    drawUnits(level.enemies, 'rgba(196, 92, 72, 0.8)');
  },

  saveLevel() {
    const level = Game.getLevel(this.selectedLevelId);
    if (!level) return;
    level.name = document.getElementById('le-name').value;
    level.objectives.victory = document.getElementById('le-victory').value;
  },

  resizeLevel() {
    const level = Game.getLevel(this.selectedLevelId);
    if (!level) return;
    const w = parseInt(document.getElementById('le-w').value) || 16;
    const h = parseInt(document.getElementById('le-h').value) || 12;
    level.width = w;
    level.height = h;
    const oldGrid = Campaign.parseTerrain(level.terrainLayout);
    const newGrid = [];
    for (let y = 0; y < h; y++) {
      const row = [];
      for (let x = 0; x < w; x++) {
        row.push(oldGrid[y] && oldGrid[y][x] ? oldGrid[y][x] : 'plain');
      }
      newGrid.push(row);
    }
    level.terrainLayout = Campaign.stringifyTerrain(newGrid);
    level.allies = level.allies.filter(u => u.x < w && u.y < h);
    level.enemies = level.enemies.filter(u => u.x < w && u.y < h);
    this.renderLevelEditor(document.getElementById('editor-content'));
  },

  addLevel() {
    UI.prompt('新建关卡', '输入关卡 ID（唯一英文标识）', 'l_new', (id) => {
      if (!id) return;
      if (Game.getLevel(id)) return UI.toast('ID 已存在');
      const l = Campaign.createEmptyLevel(id, '新关卡');
      Game.state.levels.push(l);
      this.selectedLevelId = id;
      this.renderLevelEditor(document.getElementById('editor-content'));
      Game.saveGame();
    });
  },

  deleteLevel(id) {
    UI.confirm('删除关卡', '确定删除此关卡吗？', () => {
      Game.state.levels = Game.state.levels.filter(l => l.id !== id);
      this.selectedLevelId = Game.state.levels[0]?.id || null;
      this.renderLevelEditor(document.getElementById('editor-content'));
      Game.saveGame();
    });
  },

  // ========== 战役编辑器 ==========
  renderCampaignEditor(container) {
    const items = Game.state.campaigns.map(c => ({ id: c.id, name: c.name, sub: `${c.levels.length}关` }));
    const selected = Game.getCampaign(this.selectedCampaignId) || Game.state.campaigns[0];
    this.selectedCampaignId = selected?.id || null;

    const levelOptions = Game.state.levels.map(l => `<option value="${l.id}" ${selected?.levels.includes(l.id) ? 'selected' : ''}>${l.name}</option>`).join('');

    let detail = '';
    if (selected) {
      detail = `
        <form id="campaign-form" onchange="Editors.saveCampaign()">
          <input type="hidden" name="id" value="${selected.id}">
          <div class="form-row">
            <div class="form-group"><label>战役名</label><input type="text" name="name" value="${selected.name}"></div>
          </div>
          <div class="form-group"><label>描述</label><textarea name="desc" rows="3">${selected.desc}</textarea></div>
          <div class="form-group">
            <label>包含关卡（按顺序，多选）</label>
            <select name="levels" multiple size="8">${levelOptions}</select>
          </div>
          <div class="form-group"><label>开场剧情（每行一段）</label><textarea name="story" rows="6" placeholder="格式：画面|文本&#10;例如：sky|1941年...">${this.serializeStory(selected.story)}</textarea></div>
        </form>
        <div style="margin-top:1rem;display:flex;gap:0.5rem;">
          <button class="btn btn-success" onclick="Editors.addCampaign()">新建战役</button>
          <button class="btn btn-danger" onclick="Editors.deleteCampaign('${selected.id}')">删除</button>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="two-column">
        <div class="list-panel">${UI.selectList(items, "Editors.selectCampaign", this.selectedCampaignId)}</div>
        <div class="detail-panel">${detail || '没有战役'}</div>
      </div>
    `;
  },

  serializeStory(story) {
    return story.map(s => `${s.image || ''}|${s.text || ''}`).join('\n');
  },

  parseStory(text) {
    return text.split('\n').filter(line => line.trim()).map(line => {
      const idx = line.indexOf('|');
      if (idx === -1) return { image: '', text: line.trim() };
      return { image: line.slice(0, idx).trim(), text: line.slice(idx + 1).trim() };
    });
  },

  selectCampaign(id) {
    this.selectedCampaignId = id;
    this.renderCampaignEditor(document.getElementById('editor-content'));
  },

  saveCampaign() {
    const c = Game.getCampaign(this.selectedCampaignId);
    if (!c) return;
    const form = document.getElementById('campaign-form');
    const data = new FormData(form);
    c.name = data.get('name');
    c.desc = data.get('desc');
    c.levels = data.getAll('levels');
    c.story = this.parseStory(data.get('story'));
  },

  addCampaign() {
    UI.prompt('新建战役', '输入战役 ID（唯一英文标识）', 'c_new', (id) => {
      if (!id) return;
      if (Game.getCampaign(id)) return UI.toast('ID 已存在');
      const c = Campaign.createEmptyCampaign(id, '新战役');
      Game.state.campaigns.push(c);
      this.selectedCampaignId = id;
      this.renderCampaignEditor(document.getElementById('editor-content'));
      Game.saveGame();
    });
  },

  deleteCampaign(id) {
    UI.confirm('删除战役', '确定删除此战役吗？关卡不会被删除。', () => {
      Game.state.campaigns = Game.state.campaigns.filter(c => c.id !== id);
      this.selectedCampaignId = Game.state.campaigns[0]?.id || null;
      this.renderCampaignEditor(document.getElementById('editor-content'));
      Game.saveGame();
    });
  }
};
