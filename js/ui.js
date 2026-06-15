/**
 * 通用 UI 组件：弹窗、提示、列表、属性条等
 */

const UI = {
  // 切换显示屏幕
  showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
  },

  // 显示提示
  toast(msg, duration = 2000) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    setTimeout(() => el.classList.remove('show'), duration);
  },

  // 打开弹窗
  openModal(title, bodyHTML, footerHTML = '') {
    const overlay = document.getElementById('modal-overlay');
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = bodyHTML;
    document.getElementById('modal-footer').innerHTML = footerHTML;
    overlay.classList.remove('hidden');
  },

  // 关闭弹窗
  closeModal(e) {
    if (e && e.target !== e.currentTarget) return;
    document.getElementById('modal-overlay').classList.add('hidden');
  },

  // 创建属性条
  statBar(label, current, max, colorClass = '') {
    const pct = Math.max(0, Math.min(100, (current / max) * 100));
    return `
      <div class="stat-row">
        <span class="stat-name">${label}</span>
        <span class="stat-value">${current} / ${max}</span>
        <div class="stat-bar"><div class="stat-bar-fill ${colorClass}" style="width:${pct}%"></div></div>
      </div>`;
  },

  // 创建普通属性行
  statRow(label, value) {
    return `
      <div class="stat-row">
        <span class="stat-name">${label}</span>
        <span class="stat-value">${value}</span>
      </div>`;
  },

  // 创建升级属性行（带按钮）
  upgradeRow(label, value, cost, onClick, canAfford) {
    return `
      <div class="stat-row">
        <span class="stat-name">${label}</span>
        <span class="stat-value">${value}</span>
        <div class="upgrade-control">
          <span class="upgrade-cost">${cost > 0 ? cost + ' 零件' : '—'}</span>
          <button class="btn btn-primary" onclick="${onClick}" ${!canAfford ? 'disabled' : ''}>+</button>
        </div>
      </div>`;
  },

  // 创建标签
  tag(text, typeClass = '') {
    return `<span class="tag ${typeClass}">${text}</span>`;
  },

  // 创建卡片
  card(title, content, tags = '', onClick = '') {
    return `
      <div class="card" ${onClick ? `onclick="${onClick}"` : ''}>
        <h3>${title}</h3>
        ${content}
        ${tags ? `<div class="tags">${tags}</div>` : ''}
      </div>`;
  },

  // 确认弹窗
  confirm(title, message, onConfirm, confirmText = '确认', cancelText = '取消') {
    const body = `<p>${message}</p>`;
    const footer = `
      <button class="btn" onclick="UI.closeModal()">${cancelText}</button>
      <button class="btn btn-danger" id="modal-confirm">${confirmText}</button>`;
    this.openModal(title, body, footer);
    document.getElementById('modal-confirm').onclick = () => {
      UI.closeModal();
      onConfirm();
    };
  },

  // 输入弹窗
  prompt(title, message, defaultValue = '', onOk) {
    const body = `
      <div class="form-group">
        <label>${message}</label>
        <input type="text" id="modal-input" value="${defaultValue.replace(/"/g, '&quot;')}">
      </div>`;
    const footer = `
      <button class="btn" onclick="UI.closeModal()">取消</button>
      <button class="btn btn-primary" id="modal-ok">确认</button>`;
    this.openModal(title, body, footer);
    const input = document.getElementById('modal-input');
    input.focus();
    input.onkeydown = (e) => { if (e.key === 'Enter') document.getElementById('modal-ok').click(); };
    document.getElementById('modal-ok').onclick = () => {
      const val = input.value.trim();
      UI.closeModal();
      onOk(val);
    };
  },

  // 文本域输入弹窗
  promptTextarea(title, message, defaultValue = '', onOk) {
    const body = `
      <div class="form-group">
        <label>${message}</label>
        <textarea id="modal-input" rows="8">${defaultValue.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</textarea>
      </div>`;
    const footer = `
      <button class="btn" onclick="UI.closeModal()">取消</button>
      <button class="btn btn-primary" id="modal-ok">确认</button>`;
    this.openModal(title, body, footer);
    document.getElementById('modal-ok').onclick = () => {
      const val = document.getElementById('modal-input').value;
      UI.closeModal();
      onOk(val);
    };
  },

  // 创建选择列表
  selectList(items, onSelect, selectedId = null) {
    if (!items.length) return '<p class="help-text">暂无项目</p>';
    return items.map(item => `
      <div class="list-item ${item.id === selectedId ? 'active' : ''}" onclick="${onSelect}('${item.id}')">
        <span>${item.name}</span>
        ${item.sub ? `<span class="tag">${item.sub}</span>` : ''}
      </div>
    `).join('');
  },

  // 高亮当前标签页
  setActiveTab(containerSelector, index) {
    const buttons = document.querySelectorAll(containerSelector + ' .tab-btn');
    buttons.forEach((b, i) => b.classList.toggle('active', i === index));
  },

  // 生成机体类型中文
  typeName(type) {
    const map = { air: '空战', land: '陆战', sea: '水战' };
    return map[type] || type;
  },

  // 生成地形适应文字
  terrainAdaptText(adapt) {
    const ranks = [];
    for (const [k, v] of Object.entries(adapt)) {
      const tName = DEFAULT_DATA.terrains[k] ? DEFAULT_DATA.terrains[k].name : k;
      ranks.push(`${tName}:${v}`);
    }
    return ranks.join(' ');
  }
};
