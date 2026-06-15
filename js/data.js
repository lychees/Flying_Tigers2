/**
 * 飞虎高达队：华空战记 - 默认游戏数据
 * 所有数据可在游戏中通过编辑器修改，并保存为 JSON。
 */

const DEFAULT_DATA = {
  // 地形定义
  terrains: {
    plain: {
      id: "plain",
      name: "平原",
      moveCost: 1,
      defBonus: 0,
      evaBonus: 0,
      color: "#4a5d3f",
      desc: "开阔的平原，无特殊加成。"
    },
    forest: {
      id: "forest",
      name: "森林",
      moveCost: 2,
      defBonus: 10,
      evaBonus: 10,
      color: "#2d4a2a",
      desc: "隐蔽性佳，防御与回避小幅提升。"
    },
    city: {
      id: "city",
      name: "城市",
      moveCost: 1,
      defBonus: 15,
      evaBonus: 5,
      color: "#5a5a5a",
      desc: "建筑物提供掩护，防御提升。"
    },
    mountain: {
      id: "mountain",
      name: "山地",
      moveCost: 3,
      defBonus: 20,
      evaBonus: 15,
      color: "#6b6b55",
      desc: "易守难攻，但移动消耗大。"
    },
    water: {
      id: "water",
      name: "水域",
      moveCost: 99,
      defBonus: 0,
      evaBonus: 0,
      color: "#1e3a4c",
      desc: "陆战/空战机体难以进入。"
    },
    road: {
      id: "road",
      name: "道路",
      moveCost: 1,
      defBonus: 0,
      evaBonus: 0,
      color: "#6d6d50",
      desc: "移动便利，但无防御加成。"
    },
    base: {
      id: "base",
      name: "据点",
      moveCost: 1,
      defBonus: 25,
      evaBonus: 10,
      color: "#8b6914",
      desc: "重要据点，提供强大防御。"
    }
  },

  // 武器定义
  weapons: [
    {
      id: "w_machinegun",
      name: "12.7mm 航空机枪",
      type: "ranged",
      power: 800,
      range: [1, 3],
      hit: 25,
      crit: 10,
      enCost: 0,
      ammo: 12,
      terrain: { air: "A", land: "A", sea: "B" },
      desc: "飞虎队标志性的低空扫射武器。"
    },
    {
      id: "w_cannon",
      name: "37mm 机首炮",
      type: "ranged",
      power: 1500,
      range: [1, 4],
      hit: 15,
      crit: 15,
      enCost: 0,
      ammo: 6,
      terrain: { air: "A", land: "B", sea: "C" },
      desc: "大口径机炮，对空性能优秀。"
    },
    {
      id: "w_claw",
      name: "虎爪格斗刃",
      type: "melee",
      power: 1200,
      range: [1, 1],
      hit: 30,
      crit: 20,
      enCost: 0,
      ammo: -1,
      terrain: { air: "-", land: "A", sea: "B" },
      desc: "近身格斗用刃，暴击率高。"
    },
    {
      id: "w_rocket",
      name: "火箭弹巢",
      type: "ranged",
      power: 2000,
      range: [2, 5],
      hit: 5,
      crit: 10,
      enCost: 10,
      ammo: 4,
      terrain: { air: "B", land: "A", sea: "A" },
      desc: "范围打击武器，对地面目标效果显著。"
    },
    {
      id: "w_beam",
      name: "试作光束步枪",
      type: "ranged",
      power: 2500,
      range: [2, 6],
      hit: 20,
      crit: 10,
      enCost: 20,
      ammo: -1,
      terrain: { air: "A", land: "A", sea: "A" },
      desc: "新型光束兵器，消耗 EN 较大。"
    },
    {
      id: "w_saber",
      name: "光束军刀",
      type: "melee",
      power: 2400,
      range: [1, 1],
      hit: 25,
      crit: 15,
      enCost: 15,
      ammo: -1,
      terrain: { air: "-", land: "A", sea: "B" },
      desc: "高热能近战武器。"
    },
    {
      id: "w_ho_hei",
      name: "九七式机炮",
      type: "ranged",
      power: 900,
      range: [1, 3],
      hit: 20,
      crit: 8,
      enCost: 0,
      ammo: 12,
      terrain: { air: "A", land: "A", sea: "B" },
      desc: "日军标准航空机炮。"
    },
    {
      id: "w_ki_sword",
      name: "陆军刀",
      type: "melee",
      power: 1100,
      range: [1, 1],
      hit: 25,
      crit: 15,
      enCost: 0,
      ammo: -1,
      terrain: { air: "-", land: "A", sea: "B" },
      desc: "日军机动兵器配备的近战刀。"
    },
    {
      id: "w_ki_cannon",
      name: "二十厘机动炮",
      type: "ranged",
      power: 1700,
      range: [1, 4],
      hit: 10,
      crit: 12,
      enCost: 0,
      ammo: 5,
      terrain: { air: "B", land: "A", sea: "C" },
      desc: "日军机动兵器大口径炮。"
    },
    {
      id: "w_heavy_bomb",
      name: "重磅炸弹",
      type: "ranged",
      power: 2800,
      range: [1, 2],
      hit: 0,
      crit: 5,
      enCost: 0,
      ammo: 2,
      terrain: { air: "-", land: "S", sea: "S" },
      desc: "轰炸机携带的对地重武器，无法对空。"
    }
  ],

  // 机体模板
  mechaTemplates: [
    {
      id: "m_p40",
      name: "P-40 战虎",
      fullName: "Curtiss P-40 Warhawk Mobile Suit",
      cost: 0,
      type: "air",
      hp: 3400,
      en: 160,
      armor: 800,
      mobility: 100,
      move: 7,
      weapons: ["w_machinegun", "w_cannon", "w_claw"],
      desc: "飞虎队主力机体，速度快、火力均衡，擅长空中格斗。",
      color: "#4a90e2",
      upgrade: { hp: 0, en: 0, armor: 0, mobility: 0, weapon: 0 }
    },
    {
      id: "m_p43",
      name: "P-43 枪骑兵",
      fullName: "Republic P-43 Lancer Mobile Suit",
      cost: 12000,
      type: "air",
      hp: 3600,
      en: 180,
      armor: 850,
      mobility: 110,
      move: 7,
      weapons: ["w_machinegun", "w_cannon", "w_rocket"],
      desc: "高空高速机动兵器，配备火箭弹巢。",
      color: "#5ab7a8",
      upgrade: { hp: 0, en: 0, armor: 0, mobility: 0, weapon: 0 }
    },
    {
      id: "m_tms1",
      name: "虎式 TMS-1",
      fullName: "Tiger Mobile Suit Type-1",
      cost: 18000,
      type: "land",
      hp: 4200,
      en: 200,
      armor: 1100,
      mobility: 80,
      move: 5,
      weapons: ["w_machinegun", "w_rocket", "w_saber"],
      desc: "中国本土研发的第一代陆战机动兵器，装甲厚重。",
      color: "#6b8f5e",
      upgrade: { hp: 0, en: 0, armor: 0, mobility: 0, weapon: 0 }
    },
    {
      id: "m_ki27",
      name: "九七式战",
      fullName: "Nakajima Ki-27 Mobile Suit",
      cost: 0,
      type: "air",
      hp: 2800,
      en: 140,
      armor: 650,
      mobility: 105,
      move: 7,
      weapons: ["w_ho_hei", "w_ki_sword"],
      desc: "日军轻型机动兵器，机动性高但装甲薄弱。",
      color: "#c45c48",
      upgrade: { hp: 0, en: 0, armor: 0, mobility: 0, weapon: 0 }
    },
    {
      id: "m_ki43",
      name: "一式战“隼”",
      fullName: "Nakajima Ki-43 Hayabusa Mobile Suit",
      cost: 0,
      type: "air",
      hp: 3200,
      en: 160,
      armor: 750,
      mobility: 115,
      move: 7,
      weapons: ["w_ho_hei", "w_ki_cannon", "w_ki_sword"],
      desc: "日军新锐机动兵器，综合性能优秀。",
      color: "#d66a54",
      upgrade: { hp: 0, en: 0, armor: 0, mobility: 0, weapon: 0 }
    },
    {
      id: "m_ki21",
      name: "九七式重爆",
      fullName: "Mitsubishi Ki-21 Heavy Bomber Mobile Suit",
      cost: 0,
      type: "air",
      hp: 4500,
      en: 140,
      armor: 900,
      mobility: 55,
      move: 5,
      weapons: ["w_machinegun", "w_heavy_bomb"],
      desc: "日军重型轰炸机，对地威胁极大。",
      color: "#a64b3c",
      upgrade: { hp: 0, en: 0, armor: 0, mobility: 0, weapon: 0 }
    },
    {
      id: "m_hago",
      name: "九五式机炮战车",
      fullName: "Type 95 Ha-Go Mobile Suit",
      cost: 0,
      type: "land",
      hp: 3000,
      en: 100,
      armor: 850,
      mobility: 60,
      move: 4,
      weapons: ["w_ki_cannon", "w_machinegun"],
      desc: "日军陆战机动兵器，防御力尚可但机动不足。",
      color: "#8c5a4a",
      upgrade: { hp: 0, en: 0, armor: 0, mobility: 0, weapon: 0 }
    }
  ],

  // 驾驶员模板
  pilotTemplates: [
    {
      id: "p_chennault",
      name: "克莱尔·陈纳德",
      callsign: "老头子",
      level: 12,
      exp: 0,
      stats: { shoot: 22, melee: 14, react: 18, defense: 16, hit: 24, evade: 20, sp: 130 },
      growth: { shoot: 5, melee: 2, react: 3, defense: 3, hit: 5, evade: 3, sp: 3 },
      spirits: ["focus", "strike", "valor", "guts"],
      skills: ["ace"],
      desc: "飞虎队指挥官，战术大师。"
    },
    {
      id: "p_newkirk",
      name: "杰克·纽柯克",
      callsign: "神枪手",
      level: 10,
      exp: 0,
      stats: { shoot: 24, melee: 12, react: 16, defense: 13, hit: 26, evade: 18, sp: 110 },
      growth: { shoot: 6, melee: 1, react: 3, defense: 2, hit: 5, evade: 2, sp: 2 },
      spirits: ["focus", "strike", "snipe"],
      skills: ["sharp"],
      desc: "王牌射手，擅长远距离精确打击。"
    },
    {
      id: "p_boyington",
      name: "格雷戈里·博因顿",
      callsign: "波普艾",
      level: 10,
      exp: 0,
      stats: { shoot: 18, melee: 22, react: 17, defense: 15, hit: 18, evade: 20, sp: 120 },
      growth: { shoot: 3, melee: 5, react: 3, defense: 3, hit: 3, evade: 4, sp: 3 },
      spirits: ["focus", "valor", "guts", "spirit"],
      skills: ["berserk"],
      desc: "格斗狂，崇尚近身战。"
    },
    {
      id: "p_lee",
      name: "李云龙",
      callsign: "老李",
      level: 8,
      exp: 0,
      stats: { shoot: 16, melee: 20, react: 15, defense: 18, hit: 16, evade: 14, sp: 100 },
      growth: { shoot: 2, melee: 4, react: 3, defense: 4, hit: 3, evade: 2, sp: 2 },
      spirits: ["focus", "valor", "guts"],
      skills: ["gutsy"],
      desc: "中国飞行员代表，陆战经验丰富。"
    },
    {
      id: "p_en_ace",
      name: "日军王牌",
      callsign: "红太阳",
      level: 9,
      exp: 0,
      stats: { shoot: 18, melee: 16, react: 16, defense: 14, hit: 18, evade: 18, sp: 100 },
      growth: { shoot: 3, melee: 3, react: 3, defense: 3, hit: 3, evade: 3, sp: 2 },
      spirits: ["focus", "strike"],
      skills: [],
      desc: "日军经验丰富的飞行员。"
    },
    {
      id: "p_en_rookie",
      name: "日军新兵",
      callsign: "白菊",
      level: 4,
      exp: 0,
      stats: { shoot: 10, melee: 8, react: 10, defense: 8, hit: 10, evade: 10, sp: 70 },
      growth: { shoot: 3, melee: 2, react: 2, defense: 2, hit: 2, evade: 2, sp: 2 },
      spirits: ["focus"],
      skills: [],
      desc: "刚完成训练的日军飞行员。"
    }
  ],

  // 精神指令
  spirits: [
    {
      id: "focus",
      name: "集中",
      cost: 15,
      desc: "本回合内，命中与回避+30%。",
      effects: [{ type: "buff", stat: "hit", value: 30, turns: 1 }, { type: "buff", stat: "evade", value: 30, turns: 1 }]
    },
    {
      id: "strike",
      name: "必中",
      cost: 20,
      desc: "本回合内，所有攻击命中率变为 100%（仍可能被防护技能影响）。",
      effects: [{ type: "buff", stat: "sureHit", value: 1, turns: 1 }]
    },
    {
      id: "alert",
      name: "闪身",
      cost: 15,
      desc: "本回合内，完全回避下一次受到的攻击。",
      effects: [{ type: "buff", stat: "dodgeNext", value: 1, turns: 1 }]
    },
    {
      id: "valor",
      name: "热血",
      cost: 35,
      desc: "下一次攻击伤害×2。",
      effects: [{ type: "buff", stat: "damageMul", value: 2, turns: 1, consumeOnAttack: true }]
    },
    {
      id: "spirit",
      name: "魂",
      cost: 55,
      desc: "下一次攻击伤害×2.5。",
      effects: [{ type: "buff", stat: "damageMul", value: 2.5, turns: 1, consumeOnAttack: true }]
    },
    {
      id: "guts",
      name: "根性",
      cost: 30,
      desc: "恢复自身 30% 最大 HP。",
      effects: [{ type: "heal", value: 0.3, target: "self" }]
    },
    {
      id: "trust",
      name: "信赖",
      cost: 30,
      desc: "恢复指定友军 30% 最大 HP。",
      effects: [{ type: "heal", value: 0.3, target: "ally" }]
    },
    {
      id: "snipe",
      name: "狙击",
      cost: 20,
      desc: "本回合内，射击武器射程+2。",
      effects: [{ type: "buff", stat: "rangeBonus", value: 2, turns: 1 }]
    },
    {
      id: "charge",
      name: "斗志",
      cost: 25,
      desc: "本回合内，EN 消耗减半。",
      effects: [{ type: "buff", stat: "enCostMul", value: 0.5, turns: 1 }]
    },
    {
      id: "ironwall",
      name: "铁壁",
      cost: 25,
      desc: "本回合内，受到伤害-50%。",
      effects: [{ type: "buff", stat: "damageReduce", value: 0.5, turns: 1 }]
    }
  ],

  // 技能
  skills: {
    ace: {
      id: "ace",
      name: "王牌",
      desc: "击坠数达到 5 后，全能力+5。"
    },
    sharp: {
      id: "sharp",
      name: "神射手",
      desc: "射击武器暴击率+15%。"
    },
    berserk: {
      id: "berserk",
      name: "格斗狂",
      desc: "HP 低于 50% 时，格斗伤害+20%。"
    },
    gutsy: {
      id: "gutsy",
      name: "愣头青",
      desc: "HP 低于 30% 时，受到伤害-20%。"
    },
    support: {
      id: "support",
      name: "支援攻击",
      desc: "邻接友军攻击时，可进行一次援护射击。"
    },
    commander: {
      id: "commander",
      name: "指挥官",
      desc: "周围 3 格内友军命中/回避+10。"
    }
  },

  // 战役
  campaigns: [
    {
      id: "c_main",
      name: "飞虎初阵：昆明上空",
      desc: "1941 年秋，日本机动师团对中国西南发动大规模空袭。美国志愿航空队“飞虎队”在昆明接受首次实战考验。",
      levels: ["l_kunming_1", "l_kunming_2", "l_kunming_3"],
      story: [
        {
          text: "1941 年 12 月，昆明郊外空军基地。\n\n陈纳德站在机库前，望着一排蓝白相间的 P-40 战虎。远处的警报声刚刚响起。",
          image: "base"
        },
        {
          text: "“小伙子们，日本人以为我们只是普通的航空队。让他们见识一下，什么叫飞虎！”\n\n引擎轰鸣，战虎们滑入跑道。",
          image: "base"
        },
        {
          text: "第一战：昆明上空。目标——击退来犯的日军机动航空队，保护昆明城。",
          image: "sky"
        }
      ]
    }
  ],

  // 关卡
  levels: [
    {
      id: "l_kunming_1",
      name: "第一关：昆明上空",
      width: 16,
      height: 12,
      storyBefore: [
        { text: "雷达捕捉到 6 架日军机动兵器正接近昆明。这是飞虎队的初阵。", image: "sky" }
      ],
      terrainLayout: "PPPPPPPPPPPPPPPP\n" +
        "PPPPPPPPPPPPPPPP\n" +
        "PPPPFFFFPPPPFFFF\n" +
        "PPPPFFFFPPPPFFFF\n" +
        "PPPPPPPPRRPPPPPP\n" +
        "CCCCPPPPRRPPPPPP\n" +
        "CCCCPPPPPPPPPPPP\n" +
        "PPPPPPPPPPPPPPPP\n" +
        "PPPPPPPPPPPPPPPP\n" +
        "PPPPFFFFPPPPFFFF\n" +
        "PPPPFFFFPPPPFFFF\n" +
        "PPPPPPPPPPPPPPPP",
      allies: [
        { mechaId: "m_p40", pilotId: "p_chennault", x: 2, y: 5 },
        { mechaId: "m_p40", pilotId: "p_newkirk", x: 1, y: 6 },
        { mechaId: "m_p40", pilotId: "p_boyington", x: 3, y: 6 }
      ],
      enemies: [
        { mechaId: "m_ki27", pilotId: "p_en_rookie", x: 12, y: 3, ai: "aggressive" },
        { mechaId: "m_ki27", pilotId: "p_en_rookie", x: 14, y: 4, ai: "aggressive" },
        { mechaId: "m_ki43", pilotId: "p_en_ace", x: 13, y: 5, ai: "aggressive" },
        { mechaId: "m_ki27", pilotId: "p_en_rookie", x: 12, y: 8, ai: "aggressive" },
        { mechaId: "m_ki27", pilotId: "p_en_rookie", x: 14, y: 9, ai: "aggressive" }
      ],
      objectives: {
        victory: "annihilate",
        defeat: "all_destroyed",
        turnLimit: 0
      },
      rewards: { money: 2500, parts: 15, exp: 600 }
    },
    {
      id: "l_kunming_2",
      name: "第二关：滇缅公路",
      width: 18,
      height: 14,
      storyBefore: [
        { text: "日军地面机动部队沿着滇缅公路推进，试图切断中国的国际补给线。飞虎队必须配合地面部队阻击敌军。", image: "road" }
      ],
      terrainLayout: "PPPPPPPPPPPPPPPPPP\n" +
        "PPPPFFFFFFPPPPPPPP\n" +
        "PPPPFFFFFFPPPPPPPP\n" +
        "PPPPPPRRRRRRPPPPPP\n" +
        "PPPPPPRRRRRRPPPPPP\n" +
        "PPPPPPRRRRRRPPPPPP\n" +
        "PPPPPPRRRRRRPPPPPP\n" +
        "CCCCPPRRRRRRPPPPPP\n" +
        "CCCCPPRRRRRRPPMMMM\n" +
        "PPPPPPRRRRRRPPMMMM\n" +
        "PPPPPPPPPPPPPPMMMM\n" +
        "PPPPPPPPPPPPPPMMMM\n" +
        "PPPPFFFFFFPPPPPPPP\n" +
        "PPPPFFFFFFPPPPPPPP",
      allies: [
        { mechaId: "m_p40", pilotId: "p_chennault", x: 3, y: 3 },
        { mechaId: "m_p40", pilotId: "p_newkirk", x: 2, y: 4 },
        { mechaId: "m_tms1", pilotId: "p_lee", x: 2, y: 7 },
        { mechaId: "m_p40", pilotId: "p_boyington", x: 3, y: 5 }
      ],
      enemies: [
        { mechaId: "m_hago", pilotId: "p_en_rookie", x: 12, y: 5, ai: "aggressive" },
        { mechaId: "m_hago", pilotId: "p_en_rookie", x: 13, y: 6, ai: "aggressive" },
        { mechaId: "m_ki43", pilotId: "p_en_ace", x: 15, y: 3, ai: "aggressive" },
        { mechaId: "m_ki27", pilotId: "p_en_rookie", x: 14, y: 8, ai: "aggressive" },
        { mechaId: "m_ki21", pilotId: "p_en_ace", x: 16, y: 9, ai: "cautious" },
        { mechaId: "m_hago", pilotId: "p_en_rookie", x: 11, y: 7, ai: "aggressive" }
      ],
      objectives: {
        victory: "annihilate",
        defeat: "all_destroyed",
        turnLimit: 0
      },
      rewards: { money: 3500, parts: 20, exp: 800 }
    },
    {
      id: "l_kunming_3",
      name: "第三关：驼峰逆袭",
      width: 16,
      height: 16,
      storyBefore: [
        { text: "日军重型轰炸机群沿着喜马拉雅山脊飞来，目标是中国最后的空中走廊——驼峰航线。", image: "mountain" }
      ],
      terrainLayout: "MMMMMMMMMMMMMMMP\n" +
        "MMMMMMMMMMMMMMPP\n" +
        "PPPPMMMMMMMMMMPP\n" +
        "PPPPMMMMMMMMMPPP\n" +
        "PPPPPPMMMMMPPPPP\n" +
        "PPPPPPPMMMPPPPPP\n" +
        "PPPPPPPPPPPPPPPP\n" +
        "PPPPPPPPPPPPPPPP\n" +
        "PPPPPPPPPPPPPPPP\n" +
        "PPPPPPPMMMPPPPPP\n" +
        "PPPPPPMMMMMPPPPP\n" +
        "PPPPPMMMMMMMPPPP\n" +
        "PPPPMMMMMMMMMPPP\n" +
        "PPPPMMMMMMMMMMPP\n" +
        "PPMMMMMMMMMMMMMP\n" +
        "PMMMMMMMMMMMMMMP",
      allies: [
        { mechaId: "m_p43", pilotId: "p_chennault", x: 2, y: 7 },
        { mechaId: "m_p40", pilotId: "p_newkirk", x: 1, y: 8 },
        { mechaId: "m_tms1", pilotId: "p_lee", x: 2, y: 8 },
        { mechaId: "m_p40", pilotId: "p_boyington", x: 3, y: 7 }
      ],
      enemies: [
        { mechaId: "m_ki43", pilotId: "p_en_ace", x: 12, y: 4, ai: "aggressive" },
        { mechaId: "m_ki43", pilotId: "p_en_ace", x: 13, y: 6, ai: "aggressive" },
        { mechaId: "m_ki21", pilotId: "p_en_ace", x: 14, y: 7, ai: "cautious" },
        { mechaId: "m_ki21", pilotId: "p_en_ace", x: 14, y: 8, ai: "cautious" },
        { mechaId: "m_ki43", pilotId: "p_en_ace", x: 12, y: 11, ai: "aggressive" },
        { mechaId: "m_ki27", pilotId: "p_en_rookie", x: 13, y: 5, ai: "aggressive" },
        { mechaId: "m_ki27", pilotId: "p_en_rookie", x: 13, y: 10, ai: "aggressive" }
      ],
      objectives: {
        victory: "destroy_bosses",
        defeat: "all_destroyed",
        turnLimit: 15,
        bosses: ["m_ki21"]
      },
      rewards: { money: 5000, parts: 30, exp: 1200 }
    }
  ],

  // 玩家初始资源
  initialPlayer: {
    money: 8000,
    parts: 30,
    acePoints: 0,
    completedLevels: []
  },

  // 玩家初始拥有的机体与驾驶员（首次开始游戏时生成）
  initialUnits: [
    { mechaId: "m_p40", pilotId: "p_chennault" },
    { mechaId: "m_p40", pilotId: "p_newkirk" },
    { mechaId: "m_p40", pilotId: "p_boyington" },
    { mechaId: "m_tms1", pilotId: "p_lee" }
  ]
};

// 工具函数：地形字符转 ID
function charToTerrain(ch) {
  const map = {
    P: "plain", F: "forest", C: "city", M: "mountain",
    W: "water", R: "road", B: "base"
  };
  return map[ch] || "plain";
}

function terrainToChar(id) {
  const map = {
    plain: "P", forest: "F", city: "C", mountain: "M",
    water: "W", road: "R", base: "B"
  };
  return map[id] || "P";
}

// 通过 ID 查找数据
function findById(arr, id) {
  return arr.find(item => item.id === id);
}

// 创建机体实例
function createMechaInstance(templateId, upgrade) {
  const t = findById(DEFAULT_DATA.mechaTemplates, templateId);
  if (!t) return null;
  return {
    templateId: t.id,
    name: t.name,
    type: t.type,
    color: t.color,
    maxHp: t.hp,
    hp: t.hp,
    maxEn: t.en,
    en: t.en,
    armor: t.armor,
    mobility: t.mobility,
    move: t.move,
    weapons: [...t.weapons],
    upgrade: upgrade || { hp: 0, en: 0, armor: 0, mobility: 0, weapon: 0 }
  };
}

// 创建驾驶员实例
function createPilotInstance(templateId) {
  const t = findById(DEFAULT_DATA.pilotTemplates, templateId);
  if (!t) return null;
  return {
    templateId: t.id,
    name: t.name,
    callsign: t.callsign,
    level: t.level,
    exp: 0,
    nextExp: t.level * 100,
    stats: { ...t.stats },
    growth: { ...t.growth },
    spirits: [...t.spirits],
    skills: [...t.skills],
    kills: 0,
    buffs: []
  };
}

// 升级花费公式
function upgradeCost(level) {
  return Math.floor(500 * Math.pow(1.25, level));
}

// 升级效果
function applyUpgrade(base, upgrade) {
  const mul = 1 + upgrade * 0.1;
  return Math.floor(base * mul);
}

// 支持 Node 端测试
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    DEFAULT_DATA,
    charToTerrain,
    terrainToChar,
    findById,
    createMechaInstance,
    createPilotInstance,
    upgradeCost,
    applyUpgrade
  };
}
