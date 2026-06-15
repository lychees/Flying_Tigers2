/**
 * 战役管理：关卡解锁、战役编辑器辅助函数
 */

const Campaign = {
  // 检查关卡是否已解锁（按顺序解锁）
  isLevelUnlocked(campaign, levelId) {
    const idx = campaign.levels.indexOf(levelId);
    if (idx <= 0) return true;
    const prevId = campaign.levels[idx - 1];
    return Game.state.player.completedLevels.includes(prevId);
  },

  // 获取战役完成状态
  completion(campaign) {
    const completed = campaign.levels.filter(lid => Game.state.player.completedLevels.includes(lid)).length;
    return { completed, total: campaign.levels.length };
  },

  // 将地形布局字符串转换为数组
  parseTerrain(layout) {
    return layout.trim().split('\n').map(row => row.split('').map(charToTerrain));
  },

  // 将地形数组转换为字符串
  stringifyTerrain(grid) {
    return grid.map(row => row.map(terrainToChar).join('')).join('\n');
  },

  // 创建空白关卡
  createEmptyLevel(id, name, width = 16, height = 12) {
    const row = 'P'.repeat(width);
    const layout = Array(height).fill(row).join('\n');
    return {
      id,
      name,
      width,
      height,
      storyBefore: [],
      terrainLayout: layout,
      allies: [],
      enemies: [],
      objectives: { victory: 'annihilate', defeat: 'all_destroyed', turnLimit: 0 },
      rewards: { money: 1000, parts: 5, exp: 300 }
    };
  },

  // 创建空白战役
  createEmptyCampaign(id, name) {
    return {
      id,
      name,
      desc: '',
      levels: [],
      story: []
    };
  }
};
