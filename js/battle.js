/**
 * 战斗系统：回合制网格战棋
 */

const Battle = {
  running: false,
  state: null,
  canvas: null,
  ctx: null,
  tileSize: 40,
  offsetX: 0,
  offsetY: 0,
  animating: false,
  pendingVictory: false,

  // 启动战斗
  start(level) {
    this.running = true;
    this.pendingVictory = false;
    UI.showScreen('screen-battle');
    document.getElementById('battle-level-name').textContent = level.name;

    this.canvas = document.getElementById('battle-canvas');
    this.ctx = this.canvas.getContext('2d');

    // 解析地形
    const terrainRows = level.terrainLayout.trim().split('\n');
    const grid = terrainRows.map(row => row.split('').map(charToTerrain));

    // 生成单位
    const units = [];
    const createUnit = (u, team, isAlly, ownedOverride) => {
      let mecha, pilot;
      const owned = ownedOverride || Game.state.units.find(ou => ou.pilot.templateId === u.pilotId);
      if (owned && owned.deployed !== false) {
        // 使用玩家格纳库中的机体与驾驶员（含升级）
        mecha = createMechaInstance(owned.mecha.templateId);
        pilot = createPilotInstance(owned.pilot.templateId);
        mecha.upgrade = { ...owned.mecha.upgrade };
        mecha.maxHp = applyUpgrade(mecha.maxHp, mecha.upgrade.hp);
        mecha.hp = mecha.maxHp;
        mecha.maxEn = applyUpgrade(mecha.maxEn, mecha.upgrade.en);
        mecha.en = mecha.maxEn;
        mecha.armor = applyUpgrade(mecha.armor, mecha.upgrade.armor);
        mecha.mobility = applyUpgrade(mecha.mobility, mecha.upgrade.mobility);
        pilot.level = owned.pilot.level;
        pilot.stats = { ...owned.pilot.stats };
        pilot.exp = owned.pilot.exp;
      } else {
        mecha = createMechaInstance(u.mechaId);
        pilot = createPilotInstance(u.pilotId);
      }
      return {
        id: Save.generateId(),
        team,
        x: u.x,
        y: u.y,
        mecha,
        pilot,
        moved: false,
        acted: false,
        dead: false,
        aiType: u.ai || 'aggressive',
        facing: isAlly ? 1 : 3 // 1=右, 3=左
      };
    };

    // 友军优先使用玩家出击编成中的机体
    const deployed = Game.state.units.filter(u => u.deployed);
    level.allies.forEach((u, idx) => {
      const owned = deployed[idx] || null;
      units.push(createUnit(u, 'ally', true, owned));
    });
    level.enemies.forEach(u => units.push(createUnit(u, 'enemy', false, null)));

    this.state = {
      level,
      grid,
      turn: 1,
      phase: 'player',
      units,
      selectedId: null,
      hoverX: -1,
      hoverY: -1,
      mode: 'select',
      moveRange: [],
      attackRange: [],
      log: [],
      pendingSpirit: null
    };

    this.resizeCanvas();
    this.addEventListeners();
    this.log(`战斗开始：${level.name}`);
    this.updatePhaseUI();
    this.render();
  },

  stop() {
    this.running = false;
    this.canvas = null;
    this.ctx = null;
    this.state = null;
  },

  resizeCanvas() {
    if (!this.state) return;
    const w = this.state.grid[0].length * this.tileSize;
    const h = this.state.grid.length * this.tileSize;
    this.canvas.width = w;
    this.canvas.height = h;
    // 确保 CSS 显示尺寸与绘图缓冲区一致，防止鼠标坐标偏移
    this.canvas.style.width = w + 'px';
    this.canvas.style.height = h + 'px';
  },

  addEventListeners() {
    const c = this.canvas;
    c.onmousemove = (e) => {
      const rect = c.getBoundingClientRect();
      const x = Math.floor((e.clientX - rect.left) / this.tileSize);
      const y = Math.floor((e.clientY - rect.top) / this.tileSize);
      if (this.inBounds(x, y)) {
        this.state.hoverX = x;
        this.state.hoverY = y;
        this.render();
      }
    };
    c.onmouseleave = () => {
      this.state.hoverX = -1;
      this.state.hoverY = -1;
      this.render();
    };
    c.onclick = (e) => {
      if (this.animating || this.pendingVictory) return;
      const rect = c.getBoundingClientRect();
      const x = Math.floor((e.clientX - rect.left) / this.tileSize);
      const y = Math.floor((e.clientY - rect.top) / this.tileSize);
      this.handleClick(x, y);
    };
    c.oncontextmenu = (e) => {
      e.preventDefault();
      this.cancelAction();
    };
  },

  inBounds(x, y) {
    return y >= 0 && y < this.state.grid.length && x >= 0 && x < this.state.grid[0].length;
  },

  getUnitAt(x, y) {
    return this.state.units.find(u => !u.dead && u.x === x && u.y === y);
  },

  getUnit(id) {
    return this.state.units.find(u => u.id === id);
  },

  // 处理点击
  handleClick(x, y) {
    const state = this.state;
    if (state.phase !== 'player') return;

    if (state.mode === 'select') {
      const unit = this.getUnitAt(x, y);
      if (unit) {
        this.updateUnitInfo(unit);
        if (unit.team === 'ally' && !unit.dead) {
          if (!unit.moved && !unit.acted) {
            state.selectedId = unit.id;
            this.showMoveRange(unit);
            this.render();
          } else if (unit.moved && !unit.acted) {
            state.selectedId = unit.id;
            this.showActionMenu(unit);
            this.render();
          }
        }
      } else if (state.selectedId) {
        const sel = this.getUnit(state.selectedId);
        if (sel && sel.team === 'ally' && !sel.dead && !sel.moved) {
          this.tryMove(sel, x, y);
        }
      }
    } else if (state.mode === 'move') {
      const sel = this.getUnit(state.selectedId);
      if (sel && this.isInRange(x, y, state.moveRange)) {
        this.tryMove(sel, x, y);
      } else {
        // 点击其他单位则重新选择
        const unit = this.getUnitAt(x, y);
        if (unit && unit.team === 'ally' && !unit.moved && !unit.acted) {
          state.selectedId = unit.id;
          this.showMoveRange(unit);
          this.updateUnitInfo(unit);
          this.render();
        }
      }
    } else if (state.mode === 'attack') {
      const target = this.getUnitAt(x, y);
      const sel = this.getUnit(state.selectedId);
      if (target && target.team === 'enemy' && this.isInRange(x, y, state.attackRange)) {
        this.doAttack(sel, target, state.pendingWeapon);
      }
    } else if (state.mode === 'spirit') {
      // 精神指令选择目标
      if (state.pendingSpirit) {
        this.applySpiritTarget(x, y);
      }
    }
  },

  // 计算移动范围（BFS）
  calcMoveRange(unit) {
    const grid = this.state.grid;
    const w = grid[0].length, h = grid.length;
    const dist = Array(h).fill(null).map(() => Array(w).fill(-1));
    const q = [{ x: unit.x, y: unit.y, d: 0 }];
    dist[unit.y][unit.x] = 0;
    const range = [];
    while (q.length) {
      const cur = q.shift();
      if (cur.d > 0) range.push({ x: cur.x, y: cur.y });
      if (cur.d >= unit.mecha.move) continue;
      const dirs = [[0,1],[0,-1],[1,0],[-1,0]];
      for (const [dx, dy] of dirs) {
        const nx = cur.x + dx, ny = cur.y + dy;
        if (!this.inBounds(nx, ny)) continue;
        const terr = DEFAULT_DATA.terrains[grid[ny][nx]];
        // 机动力类型惩罚
        let moveCost = terr.moveCost;
        if (unit.mecha.type === 'air') moveCost = 1; // 空战无视地形
        if (moveCost > 5) continue; // 水域等不可通过
        const other = this.getUnitAt(nx, ny);
        if (other && other.team !== unit.team) continue; // 不能穿过敌军
        const nd = cur.d + moveCost;
        if (dist[ny][nx] === -1 || nd < dist[ny][nx]) {
          dist[ny][nx] = nd;
          q.push({ x: nx, y: ny, d: nd });
        }
      }
    }
    return range;
  },

  // 计算武器射程
  calcWeaponRange(unit, weaponId) {
    const weapon = Game.getWeapon(weaponId);
    if (!weapon) return [];
    const [min, max] = weapon.range;
    const w = this.state.grid[0].length, h = this.state.grid.length;
    const range = [];
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const d = Math.abs(x - unit.x) + Math.abs(y - unit.y);
        if (d >= min && d <= max) range.push({ x, y });
      }
    }
    return range;
  },

  isInRange(x, y, range) {
    return range.some(r => r.x === x && r.y === y);
  },

  showMoveRange(unit) {
    this.state.moveRange = this.calcMoveRange(unit);
    this.state.attackRange = [];
    this.state.mode = 'move';
  },

  tryMove(unit, x, y) {
    const occupant = this.getUnitAt(x, y);
    if (occupant && occupant.id !== unit.id) return;
    if (!this.isInRange(x, y, this.state.moveRange)) return;
    unit.x = x;
    unit.y = y;
    unit.moved = true;
    unit.facing = this.getFacing(unit.x, unit.y);
    this.state.mode = 'select';
    this.state.moveRange = [];
    this.state.selectedId = unit.id;
    this.showActionMenu(unit);
    this.render();
  },

  getFacing(x, y) {
    // 简单根据位置朝向中心
    const cx = this.state.grid[0].length / 2;
    return x < cx ? 1 : 3;
  },

  cancelAction() {
    if (!this.state) return;
    if (this.state.mode === 'move' || this.state.mode === 'attack' || this.state.mode === 'spirit') {
      this.state.mode = 'select';
      this.state.moveRange = [];
      this.state.attackRange = [];
      this.state.selectedId = null;
      this.state.pendingWeapon = null;
      this.state.pendingSpirit = null;
      this.render();
    }
  },

  // 行动菜单
  showActionMenu(unit) {
    if (unit.acted) return;
    const weapons = unit.mecha.weapons.map(wid => Game.getWeapon(wid)).filter(Boolean);
    let body = '<p>选择行动</p>';
    body += `<div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin:1rem 0;">`;
    weapons.forEach(w => {
      body += `<button class="btn" onclick="Battle.chooseWeapon('${unit.id}', '${w.id}')">${w.name}</button>`;
    });
    body += `</div>`;
    body += `<div style="display:flex;gap:0.5rem;flex-wrap:wrap;">`;
    body += `<button class="btn" onclick="Battle.chooseWait('${unit.id}')">待机</button>`;
    body += `<button class="btn" onclick="Battle.cancelAction()">返回</button>`;
    body += `</div>`;
    UI.openModal(`${unit.pilot.name} - ${unit.mecha.name}`, body, '');
  },

  chooseWeapon(unitId, weaponId) {
    UI.closeModal();
    const unit = this.getUnit(unitId);
    this.state.selectedId = unitId;
    this.state.pendingWeapon = weaponId;
    this.state.attackRange = this.calcWeaponRange(unit, weaponId);
    this.state.mode = 'attack';
    this.updateUnitInfo(unit);
    this.render();
  },

  chooseWait(unitId) {
    UI.closeModal();
    const unit = this.getUnit(unitId);
    unit.acted = true;
    this.state.selectedId = null;
    this.checkTurnEnd();
  },

  // 攻击结算
  doAttack(attacker, target, weaponId) {
    const weapon = Game.getWeapon(weaponId);
    if (!weapon) return;
    // EN/弹药检查
    if (weapon.enCost > 0) {
      if (attacker.mecha.en < weapon.enCost) {
        UI.toast('EN 不足');
        return;
      }
    }
    if (weapon.ammo >= 0) {
      const idx = attacker.mecha.weapons.indexOf(weaponId);
      // 简化：弹药在武器上单独追踪
      if (!attacker.mecha.ammoMap) attacker.mecha.ammoMap = {};
      if (attacker.mecha.ammoMap[weaponId] === undefined) attacker.mecha.ammoMap[weaponId] = weapon.ammo;
      if (attacker.mecha.ammoMap[weaponId] <= 0) {
        UI.toast('弹药耗尽');
        return;
      }
    }

    // 面向
    attacker.facing = target.x > attacker.x ? 1 : (target.x < attacker.x ? 3 : attacker.facing);

    // 命中率
    const hitRate = this.calcHitRate(attacker, target, weapon);
    const roll = Math.random() * 100;
    const hit = roll < hitRate;

    // 消耗
    if (weapon.enCost > 0) attacker.mecha.en -= weapon.enCost;
    if (weapon.ammo >= 0) {
      attacker.mecha.ammoMap[weaponId]--;
    }

    if (hit) {
      const damage = this.calcDamage(attacker, target, weapon);
      const isCrit = Math.random() * 100 < this.calcCritRate(attacker, target, weapon);
      const finalDamage = isCrit ? Math.floor(damage * 1.5) : damage;
      target.mecha.hp -= finalDamage;
      this.log(`${attacker.pilot.name} 使用 ${weapon.name} 攻击 ${target.pilot.name}，造成 ${finalDamage} 伤害${isCrit ? '（暴击）' : ''}`, 'hit');
      if (target.mecha.hp <= 0) {
        target.mecha.hp = 0;
        target.dead = true;
        this.log(`${target.pilot.name} 被击坠！`, 'crit');
        attacker.pilot.kills = (attacker.pilot.kills || 0) + 1;
      }
    } else {
      this.log(`${attacker.pilot.name} 使用 ${weapon.name} 攻击 ${target.pilot.name}，未命中`, 'system');
      // 闪身消耗
      if (this.hasBuff(target, 'dodgeNext')) {
        const b = target.pilot.buffs.find(b => b.stat === 'dodgeNext');
        if (b) b.turns = 0;
      }
    }

    // 清除一次性精神
    this.consumeAttackBuffs(attacker);

    attacker.acted = true;
    this.state.mode = 'select';
    this.state.attackRange = [];
    this.state.selectedId = null;
    this.state.pendingWeapon = null;
    this.render();
    this.updateUnitInfo();
    this.checkBattleEnd();
    this.checkTurnEnd();
  },

  calcHitRate(attacker, target, weapon) {
    const terrain = DEFAULT_DATA.terrains[this.state.grid[target.y][target.x]];
    const tAdapt = weapon.terrain[terrain.id] || 'A';
    let hit = weapon.hit + attacker.pilot.stats.hit - target.pilot.stats.evade;
    hit += (attacker.pilot.stats.react - target.pilot.stats.react) * 0.5;
    hit += (attacker.mecha.mobility - target.mecha.mobility) * 0.3;
    hit += terrain.evaBonus * 0.5;
    // 地形适应修正
    const adaptMod = { S: 30, A: 10, B: -10, C: -30, '-': -100 };
    hit += adaptMod[tAdapt] || 0;
    // 方向加成
    const dir = this.attackDirection(attacker, target);
    if (dir === 'back') hit += 25;
    else if (dir === 'side') hit += 10;
    // 精神指令
    if (this.hasBuff(attacker, 'sureHit')) return 100;
    if (this.hasBuff(attacker, 'hit')) hit += this.getBuffValue(attacker, 'hit');
    if (this.hasBuff(target, 'dodgeNext')) hit = 0;
    if (this.hasBuff(target, 'evade')) hit -= this.getBuffValue(target, 'evade');
    return Math.max(0, Math.min(100, Math.floor(hit)));
  },

  calcDamage(attacker, target, weapon) {
    let dmg = weapon.power;
    dmg += attacker.pilot.stats.shoot * (weapon.type === 'ranged' ? 15 : 10);
    dmg += attacker.pilot.stats.melee * (weapon.type === 'melee' ? 15 : 5);
    dmg -= target.mecha.armor;
    dmg -= DEFAULT_DATA.terrains[this.state.grid[target.y][target.x]].defBonus * 5;
    // 方向
    const dir = this.attackDirection(attacker, target);
    if (dir === 'back') dmg = Math.floor(dmg * 1.5);
    else if (dir === 'side') dmg = Math.floor(dmg * 1.2);
    // 技能/精神
    if (this.hasBuff(attacker, 'damageMul')) {
      dmg = Math.floor(dmg * this.getBuffValue(attacker, 'damageMul'));
    }
    if (this.hasBuff(target, 'damageReduce')) {
      dmg = Math.floor(dmg * (1 - this.getBuffValue(target, 'damageReduce')));
    }
    return Math.max(10, Math.floor(dmg));
  },

  calcCritRate(attacker, target, weapon) {
    let crit = weapon.crit + attacker.pilot.stats.react * 0.3 - target.pilot.stats.defense * 0.2;
    const skills = Game.state.skills;
    if (attacker.pilot.skills.includes('sharp') && weapon.type === 'ranged') crit += 15;
    return Math.max(0, Math.min(50, Math.floor(crit)));
  },

  attackDirection(attacker, target) {
    // 根据 target.facing 判断侧背
    let dx = attacker.x - target.x;
    let dy = attacker.y - target.y;
    let dir = 0; // 0=前, 1=右, 2=后, 3=左
    if (Math.abs(dx) >= Math.abs(dy)) {
      dir = dx > 0 ? 1 : 3;
    } else {
      dir = dy > 0 ? 0 : 2;
    }
    const facing = target.facing || 1;
    const diff = (dir - facing + 4) % 4;
    if (diff === 0) return 'front';
    if (diff === 2) return 'back';
    return 'side';
  },

  // Buff 系统
  hasBuff(unit, stat) {
    return unit.pilot.buffs && unit.pilot.buffs.some(b => b.stat === stat && b.turns > 0);
  },
  getBuffValue(unit, stat) {
    const b = unit.pilot.buffs.find(b => b.stat === stat && b.turns > 0);
    return b ? b.value : 0;
  },
  addBuff(unit, stat, value, turns, consumeOnAttack) {
    if (!unit.pilot.buffs) unit.pilot.buffs = [];
    // 同类型覆盖
    unit.pilot.buffs = unit.pilot.buffs.filter(b => b.stat !== stat);
    unit.pilot.buffs.push({ stat, value, turns, consumeOnAttack });
  },
  consumeAttackBuffs(unit) {
    if (!unit.pilot.buffs) return;
    unit.pilot.buffs.forEach(b => {
      if (b.consumeOnAttack) b.turns = 0;
    });
  },
  tickBuffs(unit) {
    if (!unit.pilot.buffs) return;
    unit.pilot.buffs.forEach(b => b.turns--);
    unit.pilot.buffs = unit.pilot.buffs.filter(b => b.turns > 0);
  },

  // 回合结束
  checkTurnEnd() {
    if (this.pendingVictory) return;
    const team = this.state.phase === 'player' ? 'ally' : 'enemy';
    const alive = this.state.units.filter(u => u.team === team && !u.dead);
    const done = alive.every(u => u.moved && u.acted);
    if (done) {
      if (this.state.phase === 'player') {
        this.startEnemyTurn();
      } else {
        this.nextTurn();
      }
    }
  },

  endPlayerTurn() {
    this.state.units.filter(u => u.team === 'ally' && !u.dead).forEach(u => {
      u.moved = true;
      u.acted = true;
    });
    this.startEnemyTurn();
  },

  skipLevel() {
    if (!this.running || this.pendingVictory) return;
    UI.confirm('跳关', '确定跳过本关并按胜利结算吗？', () => {
      this.pendingVictory = true;
      Game.onLevelComplete({ levelId: this.state.level.id, victory: true });
    });
  },

  startEnemyTurn() {
    this.state.phase = 'enemy';
    this.state.mode = 'select';
    this.state.selectedId = null;
    this.state.moveRange = [];
    this.state.attackRange = [];
    this.updatePhaseUI();
    this.log('敌方回合开始', 'system');
    this.render();
    setTimeout(() => this.runAI(), 600);
  },

  nextTurn() {
    this.state.turn++;
    this.state.phase = 'player';
    this.state.units.forEach(u => {
      if (!u.dead) {
        u.moved = false;
        u.acted = false;
        this.tickBuffs(u);
        // EN 少量回复
        u.mecha.en = Math.min(u.mecha.maxEn, u.mecha.en + 5);
      }
    });
    this.updatePhaseUI();
    this.log(`第 ${this.state.turn} 回合开始`, 'system');
    this.render();
  },

  updatePhaseUI() {
    document.getElementById('battle-turn').textContent = `回合 ${this.state.turn}`;
    document.getElementById('battle-phase').textContent = this.state.phase === 'player' ? '我方回合' : '敌方回合';
    const spiritBtn = document.getElementById('btn-spirit');
    const endBtn = document.getElementById('btn-end-turn');
    const skipBtn = document.getElementById('btn-skip');
    spiritBtn.disabled = this.state.phase !== 'player';
    endBtn.disabled = this.state.phase !== 'player';
    if (skipBtn) skipBtn.disabled = this.state.phase !== 'player';
  },

  // AI
  async runAI() {
    this.animating = true;
    const enemies = this.state.units.filter(u => u.team === 'enemy' && !u.dead);
    for (const unit of enemies) {
      if (unit.dead) continue;
      await this.aiAction(unit);
      if (this.pendingVictory) break;
    }
    this.animating = false;
    if (!this.pendingVictory) this.nextTurn();
  },

  aiAction(unit) {
    return new Promise(resolve => {
      setTimeout(() => {
        // 1. 尝试攻击范围内 HP 最低的敌军
        const weapons = unit.mecha.weapons.map(wid => Game.getWeapon(wid)).filter(Boolean);
        let bestAttack = null;
        let bestScore = -Infinity;
        for (const w of weapons) {
          const range = this.calcWeaponRange(unit, w.id);
          for (const cell of range) {
            const target = this.getUnitAt(cell.x, cell.y);
            if (!target || target.team !== 'ally' || target.dead) continue;
            const hit = this.calcHitRate(unit, target, w);
            const dmg = this.calcDamage(unit, target, w);
            const score = dmg * (hit / 100) - target.mecha.hp * 0.2;
            if (score > bestScore) {
              bestScore = score;
              bestAttack = { weapon: w, target };
            }
          }
        }

        if (bestAttack && bestScore > 0) {
          this.doAttack(unit, bestAttack.target, bestAttack.weapon.id);
          unit.moved = true;
          unit.acted = true;
          resolve();
          return;
        }

        // 2. 移动并再次尝试
        const moveRange = this.calcMoveRange(unit);
        let bestMove = null;
        bestScore = -Infinity;
        for (const cell of moveRange) {
          if (this.getUnitAt(cell.x, cell.y)) continue;
          // 临时移动
          const oldX = unit.x, oldY = unit.y;
          unit.x = cell.x; unit.y = cell.y;
          let cellScore = 0;
          for (const w of weapons) {
            const range = this.calcWeaponRange(unit, w.id);
            for (const r of range) {
              const target = this.getUnitAt(r.x, r.y);
              if (!target || target.team !== 'ally' || target.dead) continue;
              const hit = this.calcHitRate(unit, target, w);
              const dmg = this.calcDamage(unit, target, w);
              cellScore += dmg * (hit / 100);
            }
          }
          // 稍微偏好靠近
          const nearestAlly = this.state.units.filter(u => u.team === 'ally' && !u.dead)
            .sort((a, b) => this.dist(cell, a) - this.dist(cell, b))[0];
          if (nearestAlly) cellScore += Math.max(0, 20 - this.dist(cell, nearestAlly));
          unit.x = oldX; unit.y = oldY;
          if (cellScore > bestScore) {
            bestScore = cellScore;
            bestMove = cell;
          }
        }

        if (bestMove) {
          unit.x = bestMove.x;
          unit.y = bestMove.y;
          unit.moved = true;
          // 移动后再尝试攻击
          for (const w of weapons) {
            const range = this.calcWeaponRange(unit, w.id);
            for (const cell of range) {
              const target = this.getUnitAt(cell.x, cell.y);
              if (!target || target.team !== 'ally' || target.dead) continue;
              this.doAttack(unit, target, w.id);
              break;
            }
          }
        }
        unit.acted = true;
        resolve();
      }, 300);
    });
  },

  dist(a, b) {
    return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
  },

  // 胜负判定
  checkBattleEnd() {
    const aliveAllies = this.state.units.filter(u => u.team === 'ally' && !u.dead).length;
    const aliveEnemies = this.state.units.filter(u => u.team === 'enemy' && !u.dead).length;
    const obj = this.state.level.objectives;

    if (aliveAllies === 0) {
      this.pendingVictory = true;
      setTimeout(() => {
        Game.onLevelComplete({ levelId: this.state.level.id, victory: false });
      }, 800);
      return;
    }

    if (obj.victory === 'annihilate' && aliveEnemies === 0) {
      this.pendingVictory = true;
      setTimeout(() => {
        Game.onLevelComplete({ levelId: this.state.level.id, victory: true });
      }, 800);
      return;
    }

    if (obj.victory === 'destroy_bosses') {
      const bossIds = obj.bosses || [];
      const totalBosses = this.state.units.filter(u => u.team === 'enemy' && bossIds.includes(u.mecha.templateId)).length;
      const aliveBosses = this.state.units.filter(u => u.team === 'enemy' && !u.dead && bossIds.includes(u.mecha.templateId)).length;
      if (totalBosses > 0 && aliveBosses === 0) {
        this.pendingVictory = true;
        setTimeout(() => {
          Game.onLevelComplete({ levelId: this.state.level.id, victory: true });
        }, 800);
      }
    }

    if (obj.turnLimit > 0 && this.state.turn >= obj.turnLimit && this.state.phase === 'player') {
      // 超过回合限制
      this.pendingVictory = true;
      setTimeout(() => {
        Game.onLevelComplete({ levelId: this.state.level.id, victory: false });
      }, 800);
    }
  },

  // 渲染
  render() {
    if (!this.ctx || !this.state) return;
    const ctx = this.ctx;
    const ts = this.tileSize;
    const grid = this.state.grid;
    const h = grid.length, w = grid[0].length;

    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // 地形
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const terr = DEFAULT_DATA.terrains[grid[y][x]];
        ctx.fillStyle = terr.color;
        ctx.fillRect(x * ts, y * ts, ts, ts);
        ctx.strokeStyle = 'rgba(0,0,0,0.3)';
        ctx.strokeRect(x * ts, y * ts, ts, ts);
        // 地形图标
        ctx.fillStyle = 'rgba(255,255,255,0.15)';
        ctx.font = '10px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(terrainToChar(grid[y][x]), x * ts + ts/2, y * ts + ts/2 + 3);
      }
    }

    // 范围高亮
    ctx.fillStyle = 'rgba(88, 166, 255, 0.3)';
    this.state.moveRange.forEach(r => ctx.fillRect(r.x * ts, r.y * ts, ts, ts));
    ctx.fillStyle = 'rgba(248, 81, 73, 0.3)';
    this.state.attackRange.forEach(r => ctx.fillRect(r.x * ts, r.y * ts, ts, ts));

    // 悬停高亮
    if (this.inBounds(this.state.hoverX, this.state.hoverY)) {
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.strokeRect(this.state.hoverX * ts, this.state.hoverY * ts, ts, ts);
      ctx.lineWidth = 1;
    }

    // 单位
    this.state.units.filter(u => !u.dead).forEach(u => {
      this.drawUnit(u);
    });

    // 选择框
    if (this.state.selectedId) {
      const u = this.getUnit(this.state.selectedId);
      if (u) {
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.strokeRect(u.x * ts + 2, u.y * ts + 2, ts - 4, ts - 4);
        ctx.lineWidth = 1;
      }
    }
  },

  drawUnit(unit) {
    const ctx = this.ctx;
    const ts = this.tileSize;
    const x = unit.x * ts;
    const y = unit.y * ts;
    const cx = x + ts / 2;
    const cy = y + ts / 2;

    // 阵营底色
    ctx.fillStyle = unit.team === 'ally' ? 'rgba(74, 144, 226, 0.2)' : 'rgba(196, 92, 72, 0.2)';
    ctx.fillRect(x + 2, y + 2, ts - 4, ts - 4);

    // 机体主体
    ctx.fillStyle = unit.mecha.color || '#888';
    ctx.beginPath();
    if (unit.mecha.type === 'air') {
      // 飞机形
      ctx.moveTo(cx, y + 6);
      ctx.lineTo(x + ts - 6, cy + 4);
      ctx.lineTo(cx, y + ts - 8);
      ctx.lineTo(x + 6, cy + 4);
    } else if (unit.mecha.type === 'land') {
      // 人形
      ctx.fillRect(cx - 6, y + 8, 12, 14);
      ctx.fillRect(cx - 10, y + 12, 8, 6);
      ctx.fillRect(cx + 2, y + 12, 8, 6);
      ctx.fillRect(cx - 4, y + 22, 8, 8);
    } else {
      ctx.arc(cx, cy, 10, 0, Math.PI * 2);
    }
    ctx.fill();

    // 名称
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 10px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(unit.pilot.name, cx, y + ts - 2);

    // HP 条
    const hpPct = Math.max(0, unit.mecha.hp / unit.mecha.maxHp);
    ctx.fillStyle = '#333';
    ctx.fillRect(x + 4, y + 4, ts - 8, 4);
    ctx.fillStyle = hpPct > 0.5 ? '#3fb950' : (hpPct > 0.25 ? '#f0883e' : '#f85149');
    ctx.fillRect(x + 4, y + 4, (ts - 8) * hpPct, 4);

    // 行动完毕标记
    if (unit.moved && unit.acted) {
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.beginPath();
      ctx.arc(x + ts - 6, y + 6, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  },

  // 侧边栏单位信息
  updateUnitInfo(unit) {
    const panel = document.getElementById('unit-info');
    if (!unit) {
      panel.innerHTML = '选择单位查看信息';
      return;
    }
    const weaponList = unit.mecha.weapons.map(wid => {
      const w = Game.getWeapon(wid);
      let ammo = '';
      if (w.ammo >= 0) {
        const cur = unit.mecha.ammoMap && unit.mecha.ammoMap[wid] !== undefined ? unit.mecha.ammoMap[wid] : w.ammo;
        ammo = ` [${cur}/${w.ammo}]`;
      }
      return `<div>${w.name} 威力${w.power} 射程${w.range.join('-')} 命中${w.hit}${ammo}</div>`;
    }).join('');

    const buffs = unit.pilot.buffs && unit.pilot.buffs.length
      ? unit.pilot.buffs.filter(b => b.turns > 0).map(b => `${b.stat}(${b.turns}T)`).join(', ')
      : '无';

    panel.innerHTML = `
      <h3>${unit.mecha.name}</h3>
      <p>驾驶员：${unit.pilot.name} Lv.${unit.pilot.level}（${unit.pilot.callsign}）</p>
      ${UI.statBar('HP', unit.mecha.hp, unit.mecha.maxHp)}
      ${UI.statBar('EN', unit.mecha.en, unit.mecha.maxEn)}
      ${UI.statRow('装甲', unit.mecha.armor)}
      ${UI.statRow('运动性', unit.mecha.mobility)}
      ${UI.statRow('移动力', unit.mecha.move)}
      ${UI.statRow('SP', unit.pilot.stats.sp)}
      <hr style="border-color:var(--border);margin:0.6rem 0;">
      <p style="color:var(--text-dim);font-size:0.85rem;">武器</p>
      ${weaponList}
      <p style="color:var(--text-dim);font-size:0.85rem;margin-top:0.5rem;">状态：${buffs}</p>
    `;
  },

  // 战斗日志
  log(msg, cls = '') {
    const logEl = document.getElementById('battle-log');
    const entry = document.createElement('div');
    entry.className = 'log-entry ' + cls;
    entry.textContent = msg;
    logEl.appendChild(entry);
    logEl.scrollTop = logEl.scrollHeight;
    this.state.log.push({ msg, cls });
  }
};

// 精神指令菜单
const BattleUI = {
  openSpiritMenu() {
    if (Battle.state.phase !== 'player') return;
    const alive = Battle.state.units.filter(u => u.team === 'ally' && !u.dead);
    let body = '<p>选择驾驶员使用精神指令</p><div style="display:flex;flex-direction:column;gap:0.5rem;">';
    alive.forEach(u => {
      body += `<div style="border:1px solid var(--border);padding:0.5rem;border-radius:4px;">`;
      body += `<b>${u.pilot.name}</b> SP ${u.pilot.stats.sp}`;
      body += `<div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-top:0.4rem;">`;
      u.pilot.spirits.forEach(sid => {
        const s = Game.getSpirit(sid);
        const disabled = u.pilot.stats.sp < s.cost || u.acted;
        body += `<button class="btn" ${disabled ? 'disabled' : ''} onclick="BattleUI.useSpirit('${u.id}', '${s.id}')">${s.name}(${s.cost})</button>`;
      });
      body += `</div></div>`;
    });
    body += '</div>';
    UI.openModal('精神指令', body, '');
  },

  useSpirit(unitId, spiritId) {
    UI.closeModal();
    const unit = Battle.getUnit(unitId);
    const spirit = Game.getSpirit(spiritId);
    if (!unit || !spirit) return;
    if (unit.pilot.stats.sp < spirit.cost) {
      UI.toast('SP 不足');
      return;
    }
    unit.pilot.stats.sp -= spirit.cost;
    Battle.state.pendingSpirit = { unitId, spiritId };

    // 判断是否需要选择目标
    const needsTarget = spirit.effects.some(e => e.target === 'ally' || e.target === 'enemy');
    if (needsTarget) {
      Battle.state.mode = 'spirit';
      Battle.state.selectedId = unitId;
      UI.toast('请选择目标');
    } else {
      Battle.applySpiritSelf(unit, spirit);
      unit.acted = true;
      Battle.checkTurnEnd();
    }
  }
};

// 在 Battle 上扩展精神指令应用
Battle.applySpiritSelf = function(unit, spirit) {
  spirit.effects.forEach(eff => {
    if (eff.type === 'buff') {
      this.addBuff(unit, eff.stat, eff.value, eff.turns, eff.consumeOnAttack);
    } else if (eff.type === 'heal' && eff.target === 'self') {
      const heal = Math.floor(unit.mecha.maxHp * eff.value);
      unit.mecha.hp = Math.min(unit.mecha.maxHp, unit.mecha.hp + heal);
      this.log(`${unit.pilot.name} 使用 ${spirit.name} 恢复 ${heal} HP`, 'heal');
    }
  });
  if (spirit.effects.some(e => e.type !== 'heal')) {
    this.log(`${unit.pilot.name} 使用 ${spirit.name}`, 'system');
  }
  this.state.pendingSpirit = null;
  this.render();
  this.updateUnitInfo(unit);
};

Battle.applySpiritTarget = function(x, y) {
  const target = this.getUnitAt(x, y);
  const pending = this.state.pendingSpirit;
  if (!pending || !target) return;
  const unit = this.getUnit(pending.unitId);
  const spirit = Game.getSpirit(pending.spiritId);
  let valid = false;
  spirit.effects.forEach(eff => {
    if (eff.target === 'ally' && target.team === 'ally') {
      const heal = Math.floor(target.mecha.maxHp * eff.value);
      target.mecha.hp = Math.min(target.mecha.maxHp, target.mecha.hp + heal);
      this.log(`${unit.pilot.name} 对 ${target.pilot.name} 使用 ${spirit.name}，恢复 ${heal} HP`, 'heal');
      valid = true;
    }
  });
  if (valid) {
    unit.acted = true;
    this.state.pendingSpirit = null;
    this.state.mode = 'select';
    this.state.selectedId = null;
    this.render();
    this.updateUnitInfo(target);
    this.checkTurnEnd();
  } else {
    UI.toast('无效目标');
  }
};
