/**
 * 格纳库：机体升级、驾驶员训练、出击编成、武器开发
 */

const Hangar = {
  currentTab: 'units',
  selectedUnitId: null,
  selectedPilotId: null,

  init() {
    this.currentTab = 'units';
    this.selectedUnitId = Game.state.units[0]?.instanceId || null;
    this.selectedPilotId = Game.state.units[0]?.pilot.templateId || null;
    UI.setActiveTab('.hangar-tabs', 0);
    Game.updateResourceBar();
    this.render();
  },

  switchTab(tab) {
    this.currentTab = tab;
    const idx = { units: 0, pilots: 1, squad: 2, weapons: 3 }[tab];
    UI.setActiveTab('.hangar-tabs', idx);
    this.render();
  },

  render() {
    const container = document.getElementById('hangar-content');
    if (this.currentTab === 'units') this.renderUnits(container);
    else if (this.currentTab === 'pilots') this.renderPilots(container);
    else if (this.currentTab === 'squad') this.renderSquad(container);
    else if (this.currentTab === 'weapons') this.renderWeapons(container);
  },

  // 机体整备
  renderUnits(container) {
    const units = Game.state.units;
    const selected = units.find(u => u.instanceId === this.selectedUnitId) || units[0];
    this.selectedUnitId = selected?.instanceId || null;

    const listItems = units.map(u => ({
      id: u.instanceId,
      name: u.mecha.name,
      sub: u.pilot.name
    }));

    let detail = '';
    if (selected) {
      const m = selected.mecha;
      const t = Game.getMechaTemplate(m.templateId);
      detail = `
        <h3>${m.name}</h3>
        <p>驾驶员：${selected.pilot.name}</p>
        <p>${t.desc}</p>
        <div style="margin:1rem 0;">
          ${UI.statBar('HP', m.hp, m.maxHp)}
          ${UI.statBar('EN', m.en, m.maxEn)}
          ${this.upgradeRow('装甲', m.armor, 'armor', selected.instanceId)}
          ${this.upgradeRow('运动性', m.mobility, 'mobility', selected.instanceId)}
          ${this.upgradeRow('EN', m.maxEn, 'en', selected.instanceId)}
          ${this.upgradeRow('HP', m.maxHp, 'hp', selected.instanceId)}
          ${this.upgradeRow('武器出力', m.upgrade.weapon, 'weapon', selected.instanceId, true)}
        </div>
        <p class="help-text">机体升级消耗零件。武器出力提升会增加所有武器伤害。</p>
        <div style="margin-top:1rem;">
          <h4>已装备武器</h4>
          ${m.weapons.map(wid => {
            const w = Game.getWeapon(wid);
            return `<div class="stat-row"><span>${w.name}</span><span>威力${w.power}</span></div>`;
          }).join('')}
        </div>
      `;
    }

    container.innerHTML = `
      <div class="two-column">
        <div class="list-panel">${UI.selectList(listItems, "Hangar.selectUnit", this.selectedUnitId)}</div>
        <div class="detail-panel">${detail || '没有机体'}</div>
      </div>
    `;
  },

  upgradeRow(label, value, key, unitId, isLevel = false) {
    const unit = Game.state.units.find(u => u.instanceId === unitId);
    const level = isLevel ? unit.mecha.upgrade[key] : unit.mecha.upgrade[key];
    const cost = upgradeCost(level);
    const canAfford = Game.state.player.parts >= cost;
    return `
      <div class="stat-row">
        <span class="stat-name">${label}</span>
        <span class="stat-value">${value} (Lv.${level})</span>
        <div class="upgrade-control">
          <span class="upgrade-cost">-${cost} 零件</span>
          <button class="btn btn-primary" onclick="Hangar.upgradeMecha('${unitId}', '${key}')" ${!canAfford ? 'disabled' : ''}>强化</button>
        </div>
      </div>`;
  },

  selectUnit(id) {
    this.selectedUnitId = id;
    this.renderUnits(document.getElementById('hangar-content'));
  },

  upgradeMecha(unitId, key) {
    const unit = Game.state.units.find(u => u.instanceId === unitId);
    if (!unit) return;
    const level = unit.mecha.upgrade[key];
    const cost = upgradeCost(level);
    if (Game.state.player.parts < cost) return UI.toast('零件不足');
    Game.state.player.parts -= cost;
    unit.mecha.upgrade[key]++;
    // 重新应用升级
    const t = Game.getMechaTemplate(unit.mecha.templateId);
    unit.mecha.maxHp = applyUpgrade(t.hp, unit.mecha.upgrade.hp);
    unit.mecha.maxEn = applyUpgrade(t.en, unit.mecha.upgrade.en);
    unit.mecha.armor = applyUpgrade(t.armor, unit.mecha.upgrade.armor);
    unit.mecha.mobility = applyUpgrade(t.mobility, unit.mecha.upgrade.mobility);
    unit.mecha.hp = Math.min(unit.mecha.maxHp, unit.mecha.hp + Math.floor(t.hp * 0.1));
    Game.updateResourceBar();
    this.render();
    UI.toast(`${unit.mecha.name} 的 ${key} 已强化`);
  },

  // 驾驶员训练
  renderPilots(container) {
    const pilots = Game.state.units.map(u => u.pilot);
    const selected = pilots.find(p => p.templateId === this.selectedPilotId) || pilots[0];
    this.selectedPilotId = selected?.templateId || null;

    const listItems = pilots.map(p => ({ id: p.templateId, name: p.name, sub: `Lv.${p.level}` }));

    let detail = '';
    if (selected) {
      const cost = this.pilotUpgradeCost(selected.level);
      const canAfford = Game.state.player.money >= cost;
      detail = `
        <h3>${selected.name} <span style="font-size:0.9rem;color:var(--text-dim);">${selected.callsign}</span></h3>
        <p>Lv.${selected.level} EXP ${selected.exp}/${selected.nextExp || (selected.level * 100)}</p>
        <div style="margin:1rem 0;">
          ${UI.statRow('射击', selected.stats.shoot)}
          ${UI.statRow('格斗', selected.stats.melee)}
          ${UI.statRow('反应', selected.stats.react)}
          ${UI.statRow('防御', selected.stats.defense)}
          ${UI.statRow('命中', selected.stats.hit)}
          ${UI.statRow('回避', selected.stats.evade)}
          ${UI.statRow('SP', selected.stats.sp)}
        </div>
        <div class="stat-row">
          <span class="stat-name">提升等级</span>
          <div class="upgrade-control">
            <span class="upgrade-cost">-${cost} 资金</span>
            <button class="btn btn-primary" onclick="Hangar.upgradePilot('${selected.templateId}')" ${!canAfford ? 'disabled' : ''}>训练</button>
          </div>
        </div>
        <p class="help-text">训练会提升驾驶员所有属性。</p>
        <div style="margin-top:1rem;">
          <h4>精神指令</h4>
          ${selected.spirits.map(sid => {
            const s = Game.getSpirit(sid);
            return `<span class="tag">${s.name}(${s.cost})</span>`;
          }).join(' ')}
        </div>
        <div style="margin-top:0.5rem;">
          <h4>技能</h4>
          ${selected.skills.length ? selected.skills.map(sk => {
            const s = Game.state.skills[sk];
            return `<span class="tag">${s?.name || sk}</span>`;
          }).join(' ') : '无'}
        </div>
      `;
    }

    container.innerHTML = `
      <div class="two-column">
        <div class="list-panel">${UI.selectList(listItems, "Hangar.selectPilot", this.selectedPilotId)}</div>
        <div class="detail-panel">${detail || '没有驾驶员'}</div>
      </div>
    `;
  },

  pilotUpgradeCost(level) {
    return level * 300;
  },

  selectPilot(id) {
    this.selectedPilotId = id;
    this.renderPilots(document.getElementById('hangar-content'));
  },

  upgradePilot(templateId) {
    const unit = Game.state.units.find(u => u.pilot.templateId === templateId);
    if (!unit) return;
    const p = unit.pilot;
    const cost = this.pilotUpgradeCost(p.level);
    if (Game.state.player.money < cost) return UI.toast('资金不足');
    Game.state.player.money -= cost;
    p.level++;
    // 提升属性
    for (const k of Object.keys(p.growth)) {
      if (p.stats[k] !== undefined) p.stats[k] += p.growth[k];
    }
    p.nextExp = p.level * 100;
    Game.updateResourceBar();
    this.render();
    UI.toast(`${p.name} 提升至 Lv.${p.level}`);
  },

  // 出击编成
  renderSquad(container) {
    const units = Game.state.units;
    container.innerHTML = `
      <h3>出击编成</h3>
      <p class="help-text">勾选参加下一次战役的机体。</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:1rem;margin-top:1rem;">
        ${units.map(u => `
          <div class="card" style="${u.deployed ? 'border-color:var(--success)' : ''}">
            <h3>${u.mecha.name}</h3>
            <p>驾驶员：${u.pilot.name} Lv.${u.pilot.level}</p>
            <label style="display:flex;align-items:center;gap:0.5rem;cursor:pointer;">
              <input type="checkbox" ${u.deployed ? 'checked' : ''} onchange="Hangar.toggleDeploy('${u.instanceId}', this.checked)">
              出击
            </label>
          </div>
        `).join('')}
      </div>
    `;
  },

  toggleDeploy(id, checked) {
    const u = Game.state.units.find(x => x.instanceId === id);
    if (u) u.deployed = checked;
  },

  // 武器开发
  renderWeapons(container) {
    const weapons = Game.state.weapons;
    container.innerHTML = `
      <h3>武器开发</h3>
      <p class="help-text">当前可用武器一览。</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:1rem;margin-top:1rem;">
        ${weapons.map(w => `
          <div class="card">
            <h3>${w.name}</h3>
            <p>${w.desc}</p>
            <div class="tags">
              ${UI.tag(w.type === 'ranged' ? '射击' : '格斗')}
              ${UI.tag('威力' + w.power)}
              ${UI.tag('射程' + w.range.join('-'))}
              ${UI.tag('命中' + w.hit)}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }
};
