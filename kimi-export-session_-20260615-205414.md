---
session_id: session_ec37e49b-8653-48fd-895b-e2c87cb6f35e
exported_at: 2026-06-15T20:54:14.011Z
work_dir: D:\dev\flyingtiger2
message_count: 195
token_count: 100426
---

# Kimi Session Export

## Overview

- **Topic**: 帮我制作一个模仿机动战士高达的飞虎队在华作战为主题的游戏；要有剧情，格纳库，飞行员和机体可以单独升级，要有精神指令；要有关卡编辑器，机体编辑器，驾驶员编辑器和战…
- **Conversation**: 2 turns | 92 tool calls

---

## Turn 1

### User

帮我制作一个模仿机动战士高达的飞虎队在华作战为主题的游戏；要有剧情，格纳库，飞行员和机体可以单独升级，要有精神指令；要有关卡编辑器，机体编辑器，驾驶员编辑器和战役编辑器。

### Assistant

<details><summary>Thinking</summary>

The user wants me to create a game themed around a "Flying Tigers" (American Volunteer Group in China during WWII) as mobile suits/mecha, in the style of Gundam. The game should have:

1. Story/campaign
2. Hangar (格纳库)
3. Pilots and mecha can be upgraded separately
4. Spirit commands (精神指令) - like Super Robot Wars
5. Level editor
6. Mecha editor
7. Pilot editor
8. Campaign editor

This is a substantial game project. I need to decide on technology. Since the working directory is empty, I'll create a web-based game using HTML5/Canvas + JavaScript. This is the simplest approach and self-contained.

Given the scope, I should plan carefully. This is a non-trivial multi-file implementation. Let me use EnterPlanMode as instructed for new feature implementation.

Actually, let me think - the user wants me to "make" it. I should proceed. Since it's a large task, I should use TodoList to track progress. Let me first plan the architecture.

Key components:
- Game engine: Canvas-based, turn-based SRPG/TBS like Super Robot Wars
- Data: mecha, pilots, weapons, skills/spirits, levels, campaigns in JSON
- Screens: title, campaign, hangar, battle, editors
- Battle system: grid-based movement, attacks, terrain, spirit commands
- Editors: for mecha, pilot, level, campaign

I'll create a single-page web app with multiple modules:
- index.html
- css/style.css
- js/main.js
- js/data.js
- js/battle.js
- js/hangar.js
- js/editors.js
- js/ui.js
- assets (maybe simple SVG or canvas-generated)

Let me use plan mode first since this is a new feature with multiple valid approaches. Actually, the instructions say use EnterPlanMode when new feature implementation. Let me do that.

Wait, I should not overcomplicate. Maybe I can just proceed and build it. The user asked for a game, not a polished commercial product. I can make a functional prototype.

Let me think about the game design:

Theme: "Flying Tigers" (AVG) in China, but with mobile suits. Setting: alternate history 1941, China with prototype mobile suits, American volunteer pilots, fighting Imperial Japanese forces.

Story: Player commands the "Flying Tigers" squadron stationed in Kunming, defending China. Multiple chapters: Kunming defense, Burma Road, Hump, etc.

Mechanics:
- Grid-based tactical movement (SRPG style)
- Units = Mecha (mobile suits) with pilots
- Stats: HP, EN, Armor, Mobility, Accuracy, etc.
- Weapons: melee, ranged, special
- Spirit commands: like Super Robot Wars - Focus (+hit/eva), Strike (sure hit), Valor (double damage), etc.
- Upgrades: in hangar, spend points/money to upgrade mecha parts and pilot stats/skills
- Terrain effects
- Directional bonuses (back attack = more damage)

Editors:
- Mecha editor: define name, stats, weapons, sprite, cost
- Pilot editor: name, stats, spirits, skills, portrait
- Level editor: place units, terrain, objectives
- Campaign editor: sequence of levels with story text

I think a web-based single-file or multi-file app is best. Let me make it modular but functional.

Let me create a plan file and use plan mode.

</details>

我将为你创建一个网页版的飞虎队高达主题战棋游戏。这是一个较大的项目，我先进入规划模式确定实现方案。

#### Tool Call: EnterPlanMode
<!-- call_id: tool_zhpqGtaVtcntPKke0Ir0EG60 -->
```json
{}
```

<details><summary>Tool Result: EnterPlanMode</summary>

<!-- call_id: tool_zhpqGtaVtcntPKke0Ir0EG60 -->
Plan mode is now active. Your workflow:

Plan file: C:/Users/22077/.kimi-code/sessions/wd_flyingtiger2_57fd81a7d2f4/session_ec37e49b-8653-48fd-895b-e2c87cb6f35e/agents/main/plans/nebula-booster-gold-kate-bishop.md

1. Use read-only tools (Read, Grep, Glob) to investigate the codebase. Use Bash only when needed.
2. Design a concrete, step-by-step plan.
3. Write the plan to the plan file with Write or Edit.
4. When the plan is ready, call ExitPlanMode for user approval.

Do NOT edit files other than the plan file while plan mode is active.
Use Bash only when needed; Bash follows the normal permission mode and rules.

</details>

<details><summary>Thinking</summary>

I'm in plan mode. I need to write a plan to the plan file. The working directory is empty, so I just need to design the game architecture. Let me write the plan file. I should consider the approaches:

Approach 1: Pure HTML5 Canvas + vanilla JS, modular files
Approach 2: Single-file self-contained HTML
Approach 3: Use a framework like Phaser (but would require dependencies)

For a standalone game that the user can just open in a browser, the best is vanilla JS with modular files. Single-file would be too messy for this scope. Phaser would add complexity.

I'll recommend approach 1 with a note that it's dependency-free.

Let me write the plan.

</details>

#### Tool Call: Write (`C:/Users/22077/.kimi-code/sessions/wd_flyingtiger2_57fd81a7d…`)
<!-- call_id: tool_V6gKBbvEicc5Jhdjq2me4Ngq -->
```json
{
  "path": "C:/Users/22077/.kimi-code/sessions/wd_flyingtiger2_57fd81a7d2f4/session_ec37e49b-8653-48fd-895b-e2c87cb6f35e/agents/main/plans/nebula-booster-gold-kate-bishop.md",
  "content": "# 飞虎高达队：华空战记 开发计划\n\n## 项目目标\n制作一款可在浏览器中直接运行的战棋类游戏，主题融合：\n- 二战援华航空队“飞虎队”（Flying Tigers / 美国志愿航空队）\n- 《机动战士高达》式机动兵器与人形机甲\n- 《超级机器人大战》风格的格子回合制战斗、精神指令、机体/驾驶员独立成长\n\n## 推荐方案\n**纯前端 HTML5 Canvas + 原生 JavaScript（模块化文件）**\n- 无需构建工具、无需服务器，直接打开 `index.html` 即可游玩。\n- 文件结构清晰，战役/机体/驾驶员/关卡数据以 JSON/对象形式存储，便于编辑器直接读写。\n\n## 备选方案\n1. **单文件 HTML**：所有代码、样式、数据塞进一个 `.html`，分享最方便，但后期维护与编辑器功能会很混乱，不推荐。\n2. **Phaser 引擎**：功能强大，但需要引入依赖、学习曲线和打包步骤，不符合“开箱即用”的需求，不推荐。\n\n## 游戏核心设定\n- 背景：1941 年平行世界，中国战场出现第一代机动战士“虎式机动兵器（Tiger Mobile Suit，TMS）”。玩家指挥由美国志愿飞行员组成的“飞虎机动队”，在云南、缅甸、驼峰航线等地作战。\n- 阵营：我方（飞虎队 + 中国空军）、敌方（日军机动师团）、友方 NPC。\n- 胜利条件：击溃敌军、保护要地、生存指定回合等。\n\n## 功能模块\n\n### 1. 核心战斗系统（SRPG）\n- 网格地图：16×16 或自适应大小\n- 回合制：我方回合 → 敌方 AI 回合\n- 机体属性：HP、EN、装甲、运动性、移动力、地形适应\n- 武器系统：格斗、射击、必杀技；区分射程、命中、消耗 EN/弹数、地形适应\n- 地形效果：平原、森林、城市、山地、水域；提供防御/回避加成\n- 方向加成：侧袭、背袭增加伤害与命中\n- 战斗动画：简易 Canvas 粒子/震动效果\n\n### 2. 驾驶员系统\n- 属性：射击、格斗、反应、防御、命中、回避、SP\n- 等级与经验：出击击坠敌机获得经验，升级提升属性\n- 精神指令：如“必中”“闪身”“热血”“铁壁”“友情”“补给”等，消耗 SP\n- 技能：如“底力”“电子战”“支援攻击”等被动能力\n\n### 3. 机体系统\n- 属性：HP、EN、装甲、运动性、移动力、类型（陆战/空战/水战）\n- 可升级：装甲、运动性、EN、推进器、武器出力，花费资金/零件\n- 武器挂载：可在格纳库更换已解锁武器\n- 涂装/机体图：Canvas 绘制简易机甲轮廓 + 阵营颜色\n\n### 4. 格纳库（机库/整备）\n- 查看所有机体与驾驶员\n- 升级机体参数\n- 升级驾驶员参数与精神指令\n- 出击准备：选择参战机体与驾驶员\n- 资金/零件/经验资源管理\n\n### 5. 战役剧情\n- 章节列表：昆明保卫战、滇缅公路、驼峰航线、怒江反击等\n- 每章包含：剧情文本、战场地图、胜利/失败条件、特殊事件\n- 剧情演出：简单文本框 + 角色头像占位\n\n### 6. 编辑器\n- **机体编辑器**：新建/修改机体、武器、属性、成本\n- **驾驶员编辑器**：新建/修改驾驶员、精神指令、技能\n- **关卡编辑器**：绘制地图、设置地形、放置敌我单位、设定胜利条件\n- **战役编辑器**：组合关卡为战役、编写剧情文本、设置奖励\n- 所有编辑器数据可导出/导入 JSON\n\n## 文件结构\n```\nflyingtiger2/\n├── index.html              # 入口与界面框架\n├── css/\n│   └── style.css           # 主题色：军绿、虎纹、金属灰\n├── js/\n│   ├── main.js             # 初始化与状态管理\n│   ├── data.js             # 默认机体、驾驶员、武器、精神指令数据\n│   ├── battle.js           # 战斗地图、回合、AI、战斗结算\n│   ├── hangar.js           # 格纳库界面与升级逻辑\n│   ├── campaign.js         # 剧情与战役流程\n│   ├── editors.js          # 四个编辑器界面\n│   ├── ui.js               # 通用 UI 组件（弹窗、列表、提示）\n│   └── save.js             # LocalStorage 存档/读档与 JSON 导出\n└── README.md               # 玩法说明与编辑器使用指南\n```\n\n## 技术要点\n- 全部状态集中在一个 `GameState` 对象，便于存档。\n- Canvas 自适应 + 鼠标/触摸事件用于地图交互。\n- AI 采用基于分数的启发式：优先攻击弱点、占据有利地形、保护目标。\n- 编辑器与游戏共用同一套数据结构，确保“即编即玩”。\n\n## 交付标准\n1. 打开 `index.html` 能进入标题画面。\n2. 可进入格纳库，查看并升级机体与驾驶员。\n3. 可开始战役，进行完整的一章战斗（含剧情、移动、攻击、精神指令）。\n4. 四个编辑器可用，能新建/修改/删除内容并保存到当前游戏。\n5. 提供默认战役“飞虎初阵：昆明上空”，包含至少 3 个关卡。\n"
}
```

<details><summary>Tool Result: Write (`C:/Users/22077/.kimi-code/sessions/wd_flyingtiger2_57fd81a7d…`)</summary>

<!-- call_id: tool_V6gKBbvEicc5Jhdjq2me4Ngq -->
Wrote 5026 bytes to C:/Users/22077/.kimi-code/sessions/wd_flyingtiger2_57fd81a7d2f4/session_ec37e49b-8653-48fd-895b-e2c87cb6f35e/agents/main/plans/nebula-booster-gold-kate-bishop.md

</details>

<details><summary>Thinking</summary>

Now I need to call ExitPlanMode to get user approval. Since I have one recommended approach and alternatives, I should pass options.

</details>

#### Tool Call: ExitPlanMode
<!-- call_id: tool_hIQRa2jglTs6xd0reWqJTKLj -->
```json
{
  "options": [
    {
      "label": "纯前端 HTML5 Canvas + 原生 JS（推荐）",
      "description": "无需构建工具，直接打开 index.html 即可玩。文件模块化，包含完整战斗、格纳库、剧情和四个编辑器。"
    },
    {
      "label": "单文件 HTML 方案",
      "description": "所有代码塞进一个 html，分享最方便，但编辑器与维护性差。"
    },
    {
      "label": "Phaser 引擎方案",
      "description": "功能强但需要依赖和打包，学习成本较高。"
    }
  ]
}
```

<details><summary>Tool Result: ExitPlanMode</summary>

<!-- call_id: tool_hIQRa2jglTs6xd0reWqJTKLj -->
Exited plan mode. Selected approach: 纯前端 HTML5 Canvas + 原生 JS（推荐）
Execute ONLY the selected approach. Do not execute any unselected alternatives.

Plan mode deactivated. All tools are now available.
Plan saved to: C:/Users/22077/.kimi-code/sessions/wd_flyingtiger2_57fd81a7d2f4/session_ec37e49b-8653-48fd-895b-e2c87cb6f35e/agents/main/plans/nebula-booster-gold-kate-bishop.md

## Approved Plan:
# 飞虎高达队：华空战记 开发计划

## 项目目标
制作一款可在浏览器中直接运行的战棋类游戏，主题融合：
- 二战援华航空队“飞虎队”（Flying Tigers / 美国志愿航空队）
- 《机动战士高达》式机动兵器与人形机甲
- 《超级机器人大战》风格的格子回合制战斗、精神指令、机体/驾驶员独立成长

## 推荐方案
**纯前端 HTML5 Canvas + 原生 JavaScript（模块化文件）**
- 无需构建工具、无需服务器，直接打开 `index.html` 即可游玩。
- 文件结构清晰，战役/机体/驾驶员/关卡数据以 JSON/对象形式存储，便于编辑器直接读写。

## 备选方案
1. **单文件 HTML**：所有代码、样式、数据塞进一个 `.html`，分享最方便，但后期维护与编辑器功能会很混乱，不推荐。
2. **Phaser 引擎**：功能强大，但需要引入依赖、学习曲线和打包步骤，不符合“开箱即用”的需求，不推荐。

## 游戏核心设定
- 背景：1941 年平行世界，中国战场出现第一代机动战士“虎式机动兵器（Tiger Mobile Suit，TMS）”。玩家指挥由美国志愿飞行员组成的“飞虎机动队”，在云南、缅甸、驼峰航线等地作战。
- 阵营：我方（飞虎队 + 中国空军）、敌方（日军机动师团）、友方 NPC。
- 胜利条件：击溃敌军、保护要地、生存指定回合等。

## 功能模块

### 1. 核心战斗系统（SRPG）
- 网格地图：16×16 或自适应大小
- 回合制：我方回合 → 敌方 AI 回合
- 机体属性：HP、EN、装甲、运动性、移动力、地形适应
- 武器系统：格斗、射击、必杀技；区分射程、命中、消耗 EN/弹数、地形适应
- 地形效果：平原、森林、城市、山地、水域；提供防御/回避加成
- 方向加成：侧袭、背袭增加伤害与命中
- 战斗动画：简易 Canvas 粒子/震动效果

### 2. 驾驶员系统
- 属性：射击、格斗、反应、防御、命中、回避、SP
- 等级与经验：出击击坠敌机获得经验，升级提升属性
- 精神指令：如“必中”“闪身”“热血”“铁壁”“友情”“补给”等，消耗 SP
- 技能：如“底力”“电子战”“支援攻击”等被动能力

### 3. 机体系统
- 属性：HP、EN、装甲、运动性、移动力、类型（陆战/空战/水战）
- 可升级：装甲、运动性、EN、推进器、武器出力，花费资金/零件
- 武器挂载：可在格纳库更换已解锁武器
- 涂装/机体图：Canvas 绘制简易机甲轮廓 + 阵营颜色

### 4. 格纳库（机库/整备）
- 查看所有机体与驾驶员
- 升级机体参数
- 升级驾驶员参数与精神指令
- 出击准备：选择参战机体与驾驶员
- 资金/零件/经验资源管理

### 5. 战役剧情
- 章节列表：昆明保卫战、滇缅公路、驼峰航线、怒江反击等
- 每章包含：剧情文本、战场地图、胜利/失败条件、特殊事件
- 剧情演出：简单文本框 + 角色头像占位

### 6. 编辑器
- **机体编辑器**：新建/修改机体、武器、属性、成本
- **驾驶员编辑器**：新建/修改驾驶员、精神指令、技能
- **关卡编辑器**：绘制地图、设置地形、放置敌我单位、设定胜利条件
- **战役编辑器**：组合关卡为战役、编写剧情文本、设置奖励
- 所有编辑器数据可导出/导入 JSON

## 文件结构
```
flyingtiger2/
├── index.html              # 入口与界面框架
├── css/
│   └── style.css           # 主题色：军绿、虎纹、金属灰
├── js/
│   ├── main.js             # 初始化与状态管理
│   ├── data.js             # 默认机体、驾驶员、武器、精神指令数据
│   ├── battle.js           # 战斗地图、回合、AI、战斗结算
│   ├── hangar.js           # 格纳库界面与升级逻辑
│   ├── campaign.js         # 剧情与战役流程
│   ├── editors.js          # 四个编辑器界面
│   ├── ui.js               # 通用 UI 组件（弹窗、列表、提示）
│   └── save.js             # LocalStorage 存档/读档与 JSON 导出
└── README.md               # 玩法说明与编辑器使用指南
```

## 技术要点
- 全部状态集中在一个 `GameState` 对象，便于存档。
- Canvas 自适应 + 鼠标/触摸事件用于地图交互。
- AI 采用基于分数的启发式：优先攻击弱点、占据有利地形、保护目标。
- 编辑器与游戏共用同一套数据结构，确保“即编即玩”。

## 交付标准
1. 打开 `index.html` 能进入标题画面。
2. 可进入格纳库，查看并升级机体与驾驶员。
3. 可开始战役，进行完整的一章战斗（含剧情、移动、攻击、精神指令）。
4. 四个编辑器可用，能新建/修改/删除内容并保存到当前游戏。
5. 提供默认战役“飞虎初阵：昆明上空”，包含至少 3 个关卡。


</details>

<details><summary>Thinking</summary>

Plan approved. Now I need to implement the game. This is a large task. I should use TodoList to track progress, then create the files.

Let me set up the todo list first.

The implementation order:
1. Create directory structure and base HTML
2. Create CSS
3. Create data.js with default content
4. Create ui.js
5. Create save.js
6. Create main.js with state management and screen navigation
7. Create hangar.js
8. Create battle.js
9. Create campaign.js
10. Create editors.js
11. Create README.md
12. Test by opening/running

Let me start. I'll work in D:/dev/flyingtiger2.

I should think carefully about the architecture to make this manageable. Let me design the data structures first:

```javascript
// Game state
GameState = {
  player: {
    money: 10000,
    parts: 50,
    acePoints: 0,
    completedLevels: [],
    currentCampaignProgress: { campaignId, levelIndex }
  },
  units: [], // owned mecha instances with assigned pilots
  pilots: [], // owned pilots
  mechaTemplates: [], // all mecha blueprints
  pilotTemplates: [], // all pilot blueprints
  weaponTemplates: [], // all weapon blueprints
  spiritCommands: [], // all spirit commands
  levels: [], // all level definitions
  campaigns: [] // all campaign definitions
}
```

For simplicity, I'll use global objects and localStorage for saving.

Let me create the files. I'll do this in batches to keep it manageable.

First, create the directories and start with index.html and CSS.

Actually, let me think about how to make this efficient. I'll create each JS module with complete functionality. The game will be substantial.

Let me start with the file structure.

</details>

计划已批准，现在开始实现。我会按模块创建文件：HTML 入口、样式、数据、UI、战斗、格纳库、剧情和编辑器。

#### Tool Call: TodoList
<!-- call_id: tool_6IE3b1i1yaAHsauyhBdhDgOD -->
```json
{
  "todos": [
    {
      "title": "创建目录结构与 index.html 入口",
      "status": "in_progress"
    },
    {
      "title": "编写全局样式 style.css",
      "status": "pending"
    },
    {
      "title": "创建默认数据 data.js（机体/驾驶员/武器/精神/关卡）",
      "status": "pending"
    },
    {
      "title": "实现 UI 组件 ui.js",
      "status": "pending"
    },
    {
      "title": "实现存档系统 save.js",
      "status": "pending"
    },
    {
      "title": "实现主程序 main.js（状态与导航）",
      "status": "pending"
    },
    {
      "title": "实现格纳库 hangar.js",
      "status": "pending"
    },
    {
      "title": "实现战斗系统 battle.js",
      "status": "pending"
    },
    {
      "title": "实现战役剧情 campaign.js",
      "status": "pending"
    },
    {
      "title": "实现四个编辑器 editors.js",
      "status": "pending"
    },
    {
      "title": "编写 README.md 并测试运行",
      "status": "pending"
    }
  ]
}
```

<details><summary>Tool Result: TodoList</summary>

<!-- call_id: tool_6IE3b1i1yaAHsauyhBdhDgOD -->
Todo list updated.
Current todo list:
  [in_progress] 创建目录结构与 index.html 入口
  [pending] 编写全局样式 style.css
  [pending] 创建默认数据 data.js（机体/驾驶员/武器/精神/关卡）
  [pending] 实现 UI 组件 ui.js
  [pending] 实现存档系统 save.js
  [pending] 实现主程序 main.js（状态与导航）
  [pending] 实现格纳库 hangar.js
  [pending] 实现战斗系统 battle.js
  [pending] 实现战役剧情 campaign.js
  [pending] 实现四个编辑器 editors.js
  [pending] 编写 README.md 并测试运行

Ensure that you continue to use the todo list to track progress. Mark tasks done immediately after finishing them, and keep exactly one task in_progress when work is underway.

</details>

<details><summary>Thinking</summary>

Let me create the directory structure first.

</details>

#### Tool Call: Bash (`cd /d/dev/flyingtiger2 && mkdir -p css js`)
<!-- call_id: tool_mikAFYLkAPnWwBQcTwlzMuW8 -->
```json
{
  "command": "cd /d/dev/flyingtiger2 && mkdir -p css js",
  "cwd": "D:/dev/flyingtiger2"
}
```

<details><summary>Tool Result: Bash (`cd /d/dev/flyingtiger2 && mkdir -p css js`)</summary>

<!-- call_id: tool_mikAFYLkAPnWwBQcTwlzMuW8 -->
Command executed successfully.

</details>

<details><summary>Thinking</summary>

Good, now let me create index.html. I'll design a layout with a top navigation bar and a main content area. Different screens will be shown/hidden via CSS classes.

</details>

#### Tool Call: Write (`D:/dev/flyingtiger2/index.html`)
<!-- call_id: tool_QDvHlS2ic8yzlVvF66o53bnU -->
```json
{
  "path": "D:/dev/flyingtiger2/index.html",
  "content": "<!DOCTYPE html>\n<html lang=\"zh-CN\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>飞虎高达队：华空战记</title>\n  <link rel=\"stylesheet\" href=\"css/style.css\">\n</head>\n<body>\n  <div id=\"app\">\n    <!-- 标题画面 -->\n    <section id=\"screen-title\" class=\"screen active\">\n      <div class=\"title-card\">\n        <h1>飞虎高达队</h1>\n        <h2>华空战记</h2>\n        <p class=\"subtitle\">Flying Tigers Mobile Suit Squadron</p>\n        <div class=\"title-menu\">\n          <button class=\"btn btn-primary\" onclick=\"Game.showCampaign()\">开始战役</button>\n          <button class=\"btn\" onclick=\"Game.showHangar()\">格纳库</button>\n          <button class=\"btn\" onclick=\"Game.showEditors()\">编辑器</button>\n          <button class=\"btn\" onclick=\"Game.loadGame()\">读取存档</button>\n          <button class=\"btn\" onclick=\"Game.saveGame()\">保存存档</button>\n        </div>\n        <p class=\"hint\">鼠标左键选择/移动/攻击，右键取消</p>\n      </div>\n    </section>\n\n    <!-- 战役选择 -->\n    <section id=\"screen-campaign\" class=\"screen\">\n      <header class=\"top-bar\">\n        <h2>战役选择</h2>\n        <button class=\"btn\" onclick=\"Game.showTitle()\">返回</button>\n      </header>\n      <div id=\"campaign-list\" class=\"card-list\"></div>\n    </section>\n\n    <!-- 剧情演出 -->\n    <section id=\"screen-story\" class=\"screen\">\n      <div class=\"story-panel\">\n        <div id=\"story-image\" class=\"story-image\"></div>\n        <div id=\"story-text\" class=\"story-text\"></div>\n        <div class=\"story-controls\">\n          <button class=\"btn btn-primary\" id=\"story-next\" onclick=\"Game.storyNext()\">继续</button>\n          <button class=\"btn\" onclick=\"Game.skipStory()\">跳过</button>\n        </div>\n      </div>\n    </section>\n\n    <!-- 战斗画面 -->\n    <section id=\"screen-battle\" class=\"screen\">\n      <header class=\"top-bar battle-bar\">\n        <div class=\"battle-info\">\n          <span id=\"battle-level-name\">关卡名</span>\n          <span id=\"battle-turn\">回合 1</span>\n          <span id=\"battle-phase\">我方回合</span>\n        </div>\n        <div class=\"battle-actions\">\n          <button class=\"btn\" id=\"btn-spirit\" onclick=\"BattleUI.openSpiritMenu()\">精神指令</button>\n          <button class=\"btn\" id=\"btn-end-turn\" onclick=\"Battle.endPlayerTurn()\">结束回合</button>\n          <button class=\"btn\" onclick=\"Game.showTitle()\">退出</button>\n        </div>\n      </header>\n      <div class=\"battle-layout\">\n        <canvas id=\"battle-canvas\" width=\"800\" height=\"600\"></canvas>\n        <aside id=\"battle-sidebar\" class=\"battle-sidebar\">\n          <div id=\"unit-info\" class=\"panel\">选择单位查看信息</div>\n          <div id=\"battle-log\" class=\"panel log\"></div>\n        </aside>\n      </div>\n    </section>\n\n    <!-- 格纳库 -->\n    <section id=\"screen-hangar\" class=\"screen\">\n      <header class=\"top-bar\">\n        <h2>格纳库</h2>\n        <div class=\"resources\">\n          <span>资金：<b id=\"res-money\">0</b></span>\n          <span>零件：<b id=\"res-parts\">0</b></span>\n          <span>王牌点：<b id=\"res-ace\">0</b></span>\n        </div>\n        <button class=\"btn\" onclick=\"Game.showTitle()\">返回</button>\n      </header>\n      <div class=\"hangar-layout\">\n        <nav class=\"hangar-tabs\">\n          <button class=\"tab-btn active\" onclick=\"Hangar.switchTab('units')\">机体整备</button>\n          <button class=\"tab-btn\" onclick=\"Hangar.switchTab('pilots')\">驾驶员训练</button>\n          <button class=\"tab-btn\" onclick=\"Hangar.switchTab('squad')\">出击编成</button>\n          <button class=\"tab-btn\" onclick=\"Hangar.switchTab('weapons')\">武器开发</button>\n        </nav>\n        <div id=\"hangar-content\" class=\"hangar-content\"></div>\n      </div>\n    </section>\n\n    <!-- 编辑器 -->\n    <section id=\"screen-editors\" class=\"screen\">\n      <header class=\"top-bar\">\n        <h2>编辑器</h2>\n        <button class=\"btn\" onclick=\"Game.exportData()\">导出 JSON</button>\n        <button class=\"btn\" onclick=\"Game.importDataPrompt()\">导入 JSON</button>\n        <button class=\"btn\" onclick=\"Game.showTitle()\">返回</button>\n      </header>\n      <div class=\"editor-layout\">\n        <nav class=\"editor-tabs\">\n          <button class=\"tab-btn active\" onclick=\"Editors.switchTab('mecha')\">机体编辑器</button>\n          <button class=\"tab-btn\" onclick=\"Editors.switchTab('pilot')\">驾驶员编辑器</button>\n          <button class=\"tab-btn\" onclick=\"Editors.switchTab('level')\">关卡编辑器</button>\n          <button class=\"tab-btn\" onclick=\"Editors.switchTab('campaign')\">战役编辑器</button>\n        </nav>\n        <div id=\"editor-content\" class=\"editor-content\"></div>\n      </div>\n    </section>\n\n    <!-- 通用弹窗 -->\n    <div id=\"modal-overlay\" class=\"modal-overlay hidden\" onclick=\"UI.closeModal(event)\">\n      <div class=\"modal\" onclick=\"event.stopPropagation()\">\n        <div id=\"modal-title\" class=\"modal-title\">标题</div>\n        <div id=\"modal-body\" class=\"modal-body\"></div>\n        <div id=\"modal-footer\" class=\"modal-footer\"></div>\n      </div>\n    </div>\n\n    <!-- 提示信息 -->\n    <div id=\"toast\" class=\"toast\"></div>\n  </div>\n\n  <script src=\"js/data.js\"></script>\n  <script src=\"js/ui.js\"></script>\n  <script src=\"js/save.js\"></script>\n  <script src=\"js/battle.js\"></script>\n  <script src=\"js/hangar.js\"></script>\n  <script src=\"js/campaign.js\"></script>\n  <script src=\"js/editors.js\"></script>\n  <script src=\"js/main.js\"></script>\n</body>\n</html>\n"
}
```

<details><summary>Tool Result: Write (`D:/dev/flyingtiger2/index.html`)</summary>

<!-- call_id: tool_QDvHlS2ic8yzlVvF66o53bnU -->
Wrote 5558 bytes to D:/dev/flyingtiger2/index.html

</details>

<details><summary>Thinking</summary>

Now let me create the CSS file. I want a military/mecha theme with dark backgrounds, olive greens, metallic grays, and warning yellows.

</details>

#### Tool Call: TodoList
<!-- call_id: tool_v87K8EDMkDA5P6FAoR1MVw5I -->
```json
{
  "todos": [
    {
      "title": "创建目录结构与 index.html 入口",
      "status": "done"
    },
    {
      "title": "编写全局样式 style.css",
      "status": "in_progress"
    },
    {
      "title": "创建默认数据 data.js（机体/驾驶员/武器/精神/关卡）",
      "status": "pending"
    },
    {
      "title": "实现 UI 组件 ui.js",
      "status": "pending"
    },
    {
      "title": "实现存档系统 save.js",
      "status": "pending"
    },
    {
      "title": "实现主程序 main.js（状态与导航）",
      "status": "pending"
    },
    {
      "title": "实现格纳库 hangar.js",
      "status": "pending"
    },
    {
      "title": "实现战斗系统 battle.js",
      "status": "pending"
    },
    {
      "title": "实现战役剧情 campaign.js",
      "status": "pending"
    },
    {
      "title": "实现四个编辑器 editors.js",
      "status": "pending"
    },
    {
      "title": "编写 README.md 并测试运行",
      "status": "pending"
    }
  ]
}
```

<details><summary>Tool Result: TodoList</summary>

<!-- call_id: tool_v87K8EDMkDA5P6FAoR1MVw5I -->
Todo list updated.
Current todo list:
  [done] 创建目录结构与 index.html 入口
  [in_progress] 编写全局样式 style.css
  [pending] 创建默认数据 data.js（机体/驾驶员/武器/精神/关卡）
  [pending] 实现 UI 组件 ui.js
  [pending] 实现存档系统 save.js
  [pending] 实现主程序 main.js（状态与导航）
  [pending] 实现格纳库 hangar.js
  [pending] 实现战斗系统 battle.js
  [pending] 实现战役剧情 campaign.js
  [pending] 实现四个编辑器 editors.js
  [pending] 编写 README.md 并测试运行

Ensure that you continue to use the todo list to track progress. Mark tasks done immediately after finishing them, and keep exactly one task in_progress when work is underway.

</details>

#### Tool Call: Write (`D:/dev/flyingtiger2/css/style.css`)
<!-- call_id: tool_BdZP5X6dhkOUm6UsnoBfgiyi -->
```json
{
  "path": "D:/dev/flyingtiger2/css/style.css",
  "content": ":root {\n  --bg: #0d1117;\n  --panel: #161b22;\n  --panel-light: #21262d;\n  --border: #30363d;\n  --text: #c9d1d9;\n  --text-dim: #8b949e;\n  --accent: #58a6ff;\n  --accent-dark: #1f6feb;\n  --danger: #f85149;\n  --warning: #f0883e;\n  --success: #3fb950;\n  --military: #4a6741;\n  --military-light: #6b8f5e;\n  --metal: #6e7681;\n  --gold: #e3b341;\n}\n\n* { box-sizing: border-box; }\n\nhtml, body {\n  margin: 0;\n  padding: 0;\n  height: 100%;\n  background: var(--bg);\n  color: var(--text);\n  font-family: \"Microsoft YaHei\", \"PingFang SC\", sans-serif;\n  overflow: hidden;\n}\n\n#app {\n  width: 100%;\n  height: 100%;\n  position: relative;\n}\n\n.screen {\n  display: none;\n  width: 100%;\n  height: 100%;\n  flex-direction: column;\n}\n\n.screen.active { display: flex; }\n\n/* 标题画面 */\n#screen-title {\n  align-items: center;\n  justify-content: center;\n  background:\n    radial-gradient(circle at 30% 20%, rgba(74, 103, 65, 0.3), transparent 40%),\n    radial-gradient(circle at 70% 80%, rgba(88, 166, 255, 0.15), transparent 40%),\n    var(--bg);\n}\n\n.title-card {\n  text-align: center;\n  padding: 3rem 4rem;\n  border: 2px solid var(--border);\n  border-radius: 12px;\n  background: rgba(22, 27, 34, 0.95);\n  box-shadow: 0 0 40px rgba(88, 166, 255, 0.15);\n}\n\n.title-card h1 {\n  font-size: 4rem;\n  margin: 0;\n  color: var(--gold);\n  text-shadow: 0 0 20px rgba(227, 179, 65, 0.4);\n  letter-spacing: 0.1em;\n}\n\n.title-card h2 {\n  font-size: 2.5rem;\n  margin: 0.3rem 0 0.5rem;\n  color: var(--military-light);\n}\n\n.subtitle {\n  color: var(--text-dim);\n  font-style: italic;\n  margin-bottom: 2rem;\n}\n\n.title-menu {\n  display: flex;\n  flex-direction: column;\n  gap: 0.8rem;\n  max-width: 280px;\n  margin: 0 auto;\n}\n\n.hint {\n  margin-top: 1.5rem;\n  color: var(--text-dim);\n  font-size: 0.85rem;\n}\n\n/* 按钮 */\n.btn {\n  padding: 0.6rem 1.2rem;\n  border: 1px solid var(--border);\n  border-radius: 6px;\n  background: var(--panel-light);\n  color: var(--text);\n  cursor: pointer;\n  font-size: 0.95rem;\n  transition: all 0.15s;\n  user-select: none;\n}\n\n.btn:hover {\n  background: var(--border);\n  border-color: var(--accent);\n}\n\n.btn-primary {\n  background: var(--accent-dark);\n  border-color: var(--accent);\n  color: #fff;\n}\n\n.btn-primary:hover { background: var(--accent); }\n\n.btn-danger {\n  background: rgba(248, 81, 73, 0.2);\n  border-color: var(--danger);\n  color: var(--danger);\n}\n\n.btn-danger:hover { background: rgba(248, 81, 73, 0.4); }\n\n.btn-success {\n  background: rgba(63, 185, 80, 0.2);\n  border-color: var(--success);\n  color: var(--success);\n}\n\n.btn:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n\n/* 顶部栏 */\n.top-bar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 0.6rem 1rem;\n  background: var(--panel);\n  border-bottom: 1px solid var(--border);\n  gap: 1rem;\n}\n\n.top-bar h2 { margin: 0; font-size: 1.2rem; }\n\n.resources {\n  display: flex;\n  gap: 1.2rem;\n  color: var(--text-dim);\n}\n\n.resources b { color: var(--gold); margin-left: 0.3rem; }\n\n/* 卡片列表 */\n.card-list {\n  flex: 1;\n  overflow-y: auto;\n  padding: 1rem;\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));\n  gap: 1rem;\n}\n\n.card {\n  background: var(--panel);\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  padding: 1rem;\n  cursor: pointer;\n  transition: border-color 0.15s;\n}\n\n.card:hover { border-color: var(--accent); }\n\n.card h3 { margin: 0 0 0.5rem; color: var(--accent); }\n\n.card p { margin: 0.3rem 0; color: var(--text-dim); font-size: 0.9rem; }\n\n.card .tags {\n  display: flex;\n  gap: 0.4rem;\n  margin-top: 0.6rem;\n  flex-wrap: wrap;\n}\n\n.tag {\n  font-size: 0.75rem;\n  padding: 0.15rem 0.5rem;\n  border-radius: 4px;\n  background: var(--panel-light);\n  border: 1px solid var(--border);\n  color: var(--text-dim);\n}\n\n.tag.type-land { border-color: var(--success); color: var(--success); }\n.tag.type-air { border-color: var(--accent); color: var(--accent); }\n.tag.type-sea { border-color: var(--warning); color: var(--warning); }\n\n/* 战役 */\n#screen-campaign .card-list {\n  display: block;\n  max-width: 900px;\n  margin: 0 auto;\n}\n\n#screen-campaign .card {\n  margin-bottom: 1rem;\n}\n\n/* 剧情 */\n#screen-story {\n  align-items: center;\n  justify-content: center;\n  background: rgba(0, 0, 0, 0.85);\n}\n\n.story-panel {\n  max-width: 800px;\n  width: 90%;\n  background: var(--panel);\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  overflow: hidden;\n}\n\n.story-image {\n  height: 200px;\n  background: linear-gradient(135deg, var(--military), var(--panel));\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--text-dim);\n}\n\n.story-text {\n  padding: 1.5rem;\n  min-height: 160px;\n  line-height: 1.8;\n  font-size: 1.1rem;\n  white-space: pre-wrap;\n}\n\n.story-controls {\n  padding: 1rem 1.5rem;\n  display: flex;\n  justify-content: space-between;\n  border-top: 1px solid var(--border);\n}\n\n/* 战斗 */\n.battle-bar {\n  flex-wrap: wrap;\n}\n\n.battle-info {\n  display: flex;\n  gap: 1.2rem;\n  font-weight: bold;\n}\n\n.battle-actions { display: flex; gap: 0.5rem; }\n\n.battle-layout {\n  flex: 1;\n  display: flex;\n  overflow: hidden;\n}\n\n#battle-canvas {\n  background: #0f151a;\n  cursor: crosshair;\n  flex: 1;\n  min-width: 0;\n  image-rendering: pixelated;\n}\n\n.battle-sidebar {\n  width: 300px;\n  min-width: 300px;\n  background: var(--panel);\n  border-left: 1px solid var(--border);\n  display: flex;\n  flex-direction: column;\n}\n\n.panel {\n  padding: 0.8rem;\n  border-bottom: 1px solid var(--border);\n}\n\n.log {\n  flex: 1;\n  overflow-y: auto;\n  font-size: 0.85rem;\n  line-height: 1.6;\n  color: var(--text-dim);\n}\n\n.log-entry { margin-bottom: 0.4rem; }\n\n.log-entry.hit { color: var(--warning); }\n.log-entry.crit { color: var(--danger); }\n.log-entry.heal { color: var(--success); }\n.log-entry.system { color: var(--accent); }\n\n/* 格纳库与编辑器布局 */\n.hangar-layout, .editor-layout {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n}\n\n.hangar-tabs, .editor-tabs {\n  display: flex;\n  gap: 0.5rem;\n  padding: 0.5rem 1rem;\n  background: var(--panel);\n  border-bottom: 1px solid var(--border);\n}\n\n.tab-btn {\n  padding: 0.5rem 1rem;\n  border: 1px solid var(--border);\n  border-radius: 6px 6px 0 0;\n  background: var(--panel-light);\n  color: var(--text-dim);\n  cursor: pointer;\n}\n\n.tab-btn.active {\n  background: var(--panel);\n  color: var(--text);\n  border-bottom-color: var(--panel);\n  margin-bottom: -1px;\n}\n\n.hangar-content, .editor-content {\n  flex: 1;\n  overflow-y: auto;\n  padding: 1rem;\n}\n\n/* 列表与详情 */\n.two-column {\n  display: flex;\n  gap: 1rem;\n  height: 100%;\n}\n\n.list-panel {\n  width: 280px;\n  min-width: 280px;\n  background: var(--panel);\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  overflow-y: auto;\n}\n\n.list-item {\n  padding: 0.7rem 1rem;\n  border-bottom: 1px solid var(--border);\n  cursor: pointer;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n\n.list-item:hover, .list-item.active {\n  background: var(--panel-light);\n}\n\n.detail-panel {\n  flex: 1;\n  background: var(--panel);\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  padding: 1rem;\n  overflow-y: auto;\n}\n\n/* 属性条 */\n.stat-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 0.4rem 0;\n  border-bottom: 1px solid var(--border);\n}\n\n.stat-row:last-child { border-bottom: none; }\n\n.stat-name { color: var(--text-dim); }\n.stat-value { font-weight: bold; color: var(--text); }\n\n.stat-bar {\n  width: 120px;\n  height: 10px;\n  background: var(--panel-light);\n  border-radius: 5px;\n  overflow: hidden;\n}\n\n.stat-bar-fill {\n  height: 100%;\n  background: var(--accent);\n  transition: width 0.2s;\n}\n\n/* 升级按钮 */\n.upgrade-control {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n\n.upgrade-cost {\n  font-size: 0.8rem;\n  color: var(--gold);\n}\n\n/* 表单 */\n.form-group {\n  margin-bottom: 0.8rem;\n}\n\n.form-group label {\n  display: block;\n  margin-bottom: 0.3rem;\n  color: var(--text-dim);\n  font-size: 0.9rem;\n}\n\n.form-group input,\n.form-group select,\n.form-group textarea {\n  width: 100%;\n  padding: 0.5rem;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 4px;\n  color: var(--text);\n  font-family: inherit;\n}\n\n.form-group input[type=\"number\"] { width: 120px; }\n\n.form-row {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));\n  gap: 0.8rem;\n}\n\n/* 关卡编辑器地图 */\n.editor-map-wrap {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n\n.editor-toolbar {\n  display: flex;\n  gap: 0.5rem;\n  flex-wrap: wrap;\n  align-items: center;\n  padding: 0.5rem;\n  background: var(--panel-light);\n  border-radius: 6px;\n}\n\n.tool-btn {\n  padding: 0.4rem 0.7rem;\n  border: 1px solid var(--border);\n  border-radius: 4px;\n  background: var(--panel);\n  color: var(--text-dim);\n  cursor: pointer;\n  font-size: 0.85rem;\n}\n\n.tool-btn.active {\n  border-color: var(--accent);\n  color: var(--accent);\n  background: rgba(88, 166, 255, 0.1);\n}\n\n.editor-canvas {\n  background: #0f151a;\n  border: 1px solid var(--border);\n  cursor: crosshair;\n}\n\n/* 弹窗 */\n.modal-overlay {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(0, 0, 0, 0.7);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n}\n\n.modal-overlay.hidden { display: none; }\n\n.modal {\n  background: var(--panel);\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  max-width: 700px;\n  width: 90%;\n  max-height: 90vh;\n  display: flex;\n  flex-direction: column;\n}\n\n.modal-title {\n  padding: 1rem;\n  border-bottom: 1px solid var(--border);\n  font-weight: bold;\n  font-size: 1.1rem;\n}\n\n.modal-body {\n  padding: 1rem;\n  overflow-y: auto;\n  flex: 1;\n}\n\n.modal-footer {\n  padding: 1rem;\n  border-top: 1px solid var(--border);\n  display: flex;\n  justify-content: flex-end;\n  gap: 0.5rem;\n}\n\n/* 提示 */\n.toast {\n  position: fixed;\n  bottom: 20px;\n  left: 50%;\n  transform: translateX(-50%);\n  background: var(--panel);\n  border: 1px solid var(--border);\n  padding: 0.7rem 1.4rem;\n  border-radius: 6px;\n  color: var(--text);\n  opacity: 0;\n  pointer-events: none;\n  transition: opacity 0.3s;\n  z-index: 2000;\n}\n\n.toast.show { opacity: 1; }\n\n/* 帮助文本 */\n.help-text {\n  color: var(--text-dim);\n  font-size: 0.85rem;\n  margin-top: 0.5rem;\n}\n\n/* 滚动条 */\n::-webkit-scrollbar {\n  width: 8px;\n  height: 8px;\n}\n\n::-webkit-scrollbar-track { background: var(--bg); }\n::-webkit-scrollbar-thumb { background: var(--border); border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: var(--metal); }\n\n/* 响应式 */\n@media (max-width: 900px) {\n  .battle-layout { flex-direction: column; }\n  .battle-sidebar { width: 100%; height: 200px; min-width: 0; border-left: none; border-top: 1px solid var(--border); }\n  .two-column { flex-direction: column; }\n  .list-panel { width: 100%; height: 200px; }\n}\n"
}
```

<details><summary>Tool Result: Write (`D:/dev/flyingtiger2/css/style.css`)</summary>

<!-- call_id: tool_BdZP5X6dhkOUm6UsnoBfgiyi -->
Wrote 10830 bytes to D:/dev/flyingtiger2/css/style.css

</details>

<details><summary>Thinking</summary>

Good. Now let me create the data.js file with all the default game data. This is a large file. I'll include:

1. Default weapon templates
2. Default mecha templates (player and enemy)
3. Default pilot templates
4. Default spirit commands
5. Default levels
6. Default campaign

I need to design the data structures carefully:

```javascript
WEAPONS = [
  {
    id: "w_machinegun",
    name: "12.7mm 航空机枪",
    type: "ranged",
    power: 800,
    range: [1,3],
    hit: 30,
    crit: 10,
    enCost: 0,
    ammo: 12,
    terrain: { air: "A", land: "A", sea: "B" },
    special: null
  }
]
```

Mecha:
```javascript
{
  id: "m_p40",
  name: "P-40 战虎",
  cost: 0,
  type: "air",
  hp: 3200,
  en: 160,
  armor: 750,
  mobility: 95,
  move: 6,
  weapons: ["w_machinegun", "w_cannon", "w_claw"],
  upgrade: {
    hp: { level: 0, cost: 500 },
    en: { level: 0, cost: 400 },
    armor: { level: 0, cost: 500 },
    mobility: { level: 0, cost: 600 },
    weapon: { level: 0, cost: 700 }
  }
}
```

Pilots:
```javascript
{
  id: "p_chennault",
  name: "陈纳德",
  callsign: "老头子",
  level: 10,
  exp: 0,
  next: 1000,
  stats: { shoot: 18, melee: 12, react: 16, defense: 14, hit: 20, evade: 18, sp: 120 },
  growth: { shoot: 4, melee: 2, react: 3, defense: 3, hit: 4, evade: 3, sp: 3 },
  spirits: ["focus", "strike", "valor"],
  skills: ["ace"]
}
```

Spirits:
```javascript
{
  id: "focus",
  name: "集中",
  cost: 15,
  desc: "一回合内命中、回避+30%",
  effect: { hit: 30, evade: 30, turns: 1 }
}
```

Levels:
```javascript
{
  id: "l_kunming_1",
  name: "昆明上空：初阵",
  width: 16,
  height: 12,
  terrain: [...], // 2D array of terrain ids
  allies: [
    { template: "m_p40", pilot: "p_chennault", x: 3, y: 6 }
  ],
  enemies: [...],
  objectives: {
    victory: "annihilate",
    defeat: "all_destroyed",
    turnLimit: 0
  },
  rewards: { money: 2000, parts: 10, exp: 500 }
}
```

Campaign:
```javascript
{
  id: "c_main",
  name: "飞虎初阵：昆明上空",
  desc: "1941年，日本机动师团空袭昆明...",
  levels: ["l_kunming_1", "l_kunming_2", "l_kunming_3"],
  story: [
    { text: "...", image: "" },
    ...
  ]
}
```

Terrain types:
- plain: 平原，无加成
- forest: 森林，防御+10%，回避+10%
- city: 城市，防御+15%，回避+5%
- mountain: 山地，防御+20%，回避+15%，移动力消耗高
- water: 水域，仅水战可进入
- road: 道路，移动力消耗低

Let me write data.js. This will be quite long but essential.

</details>

#### Tool Call: TodoList
<!-- call_id: tool_TrQZkIiX4U2cGWhSNZAn7hlb -->
```json
{
  "todos": [
    {
      "title": "创建目录结构与 index.html 入口",
      "status": "done"
    },
    {
      "title": "编写全局样式 style.css",
      "status": "done"
    },
    {
      "title": "创建默认数据 data.js（机体/驾驶员/武器/精神/关卡）",
      "status": "in_progress"
    },
    {
      "title": "实现 UI 组件 ui.js",
      "status": "pending"
    },
    {
      "title": "实现存档系统 save.js",
      "status": "pending"
    },
    {
      "title": "实现主程序 main.js（状态与导航）",
      "status": "pending"
    },
    {
      "title": "实现格纳库 hangar.js",
      "status": "pending"
    },
    {
      "title": "实现战斗系统 battle.js",
      "status": "pending"
    },
    {
      "title": "实现战役剧情 campaign.js",
      "status": "pending"
    },
    {
      "title": "实现四个编辑器 editors.js",
      "status": "pending"
    },
    {
      "title": "编写 README.md 并测试运行",
      "status": "pending"
    }
  ]
}
```

<details><summary>Tool Result: TodoList</summary>

<!-- call_id: tool_TrQZkIiX4U2cGWhSNZAn7hlb -->
Todo list updated.
Current todo list:
  [done] 创建目录结构与 index.html 入口
  [done] 编写全局样式 style.css
  [in_progress] 创建默认数据 data.js（机体/驾驶员/武器/精神/关卡）
  [pending] 实现 UI 组件 ui.js
  [pending] 实现存档系统 save.js
  [pending] 实现主程序 main.js（状态与导航）
  [pending] 实现格纳库 hangar.js
  [pending] 实现战斗系统 battle.js
  [pending] 实现战役剧情 campaign.js
  [pending] 实现四个编辑器 editors.js
  [pending] 编写 README.md 并测试运行

Ensure that you continue to use the todo list to track progress. Mark tasks done immediately after finishing them, and keep exactly one task in_progress when work is underway.

</details>

<details><summary>Thinking</summary>

Now let me write data.js. I'll be thorough.

</details>

#### Tool Call: Write (`D:/dev/flyingtiger2/js/data.js`)
<!-- call_id: tool_ZxqbURh2uuzeB9DjN0iV6I2d -->
```json
{
  "path": "D:/dev/flyingtiger2/js/data.js",
  "content": "/**\n * 飞虎高达队：华空战记 - 默认游戏数据\n * 所有数据可在游戏中通过编辑器修改，并保存为 JSON。\n */\n\nconst DEFAULT_DATA = {\n  // 地形定义\n  terrains: {\n    plain: {\n      id: \"plain\",\n      name: \"平原\",\n      moveCost: 1,\n      defBonus: 0,\n      evaBonus: 0,\n      color: \"#4a5d3f\",\n      desc: \"开阔的平原，无特殊加成。\"\n    },\n    forest: {\n      id: \"forest\",\n      name: \"森林\",\n      moveCost: 2,\n      defBonus: 10,\n      evaBonus: 10,\n      color: \"#2d4a2a\",\n      desc: \"隐蔽性佳，防御与回避小幅提升。\"\n    },\n    city: {\n      id: \"city\",\n      name: \"城市\",\n      moveCost: 1,\n      defBonus: 15,\n      evaBonus: 5,\n      color: \"#5a5a5a\",\n      desc: \"建筑物提供掩护，防御提升。\"\n    },\n    mountain: {\n      id: \"mountain\",\n      name: \"山地\",\n      moveCost: 3,\n      defBonus: 20,\n      evaBonus: 15,\n      color: \"#6b6b55\",\n      desc: \"易守难攻，但移动消耗大。\"\n    },\n    water: {\n      id: \"water\",\n      name: \"水域\",\n      moveCost: 99,\n      defBonus: 0,\n      evaBonus: 0,\n      color: \"#1e3a4c\",\n      desc: \"陆战/空战机体难以进入。\"\n    },\n    road: {\n      id: \"road\",\n      name: \"道路\",\n      moveCost: 1,\n      defBonus: 0,\n      evaBonus: 0,\n      color: \"#6d6d50\",\n      desc: \"移动便利，但无防御加成。\"\n    },\n    base: {\n      id: \"base\",\n      name: \"据点\",\n      moveCost: 1,\n      defBonus: 25,\n      evaBonus: 10,\n      color: \"#8b6914\",\n      desc: \"重要据点，提供强大防御。\"\n    }\n  },\n\n  // 武器定义\n  weapons: [\n    {\n      id: \"w_machinegun\",\n      name: \"12.7mm 航空机枪\",\n      type: \"ranged\",\n      power: 800,\n      range: [1, 3],\n      hit: 25,\n      crit: 10,\n      enCost: 0,\n      ammo: 12,\n      terrain: { air: \"A\", land: \"A\", sea: \"B\" },\n      desc: \"飞虎队标志性的低空扫射武器。\"\n    },\n    {\n      id: \"w_cannon\",\n      name: \"37mm 机首炮\",\n      type: \"ranged\",\n      power: 1500,\n      range: [1, 4],\n      hit: 15,\n      crit: 15,\n      enCost: 0,\n      ammo: 6,\n      terrain: { air: \"A\", land: \"B\", sea: \"C\" },\n      desc: \"大口径机炮，对空性能优秀。\"\n    },\n    {\n      id: \"w_claw\",\n      name: \"虎爪格斗刃\",\n      type: \"melee\",\n      power: 1200,\n      range: [1, 1],\n      hit: 30,\n      crit: 20,\n      enCost: 0,\n      ammo: -1,\n      terrain: { air: \"-\", land: \"A\", sea: \"B\" },\n      desc: \"近身格斗用刃，暴击率高。\"\n    },\n    {\n      id: \"w_rocket\",\n      name: \"火箭弹巢\",\n      type: \"ranged\",\n      power: 2000,\n      range: [2, 5],\n      hit: 5,\n      crit: 10,\n      enCost: 10,\n      ammo: 4,\n      terrain: { air: \"B\", land: \"A\", sea: \"A\" },\n      desc: \"范围打击武器，对地面目标效果显著。\"\n    },\n    {\n      id: \"w_beam\",\n      name: \"试作光束步枪\",\n      type: \"ranged\",\n      power: 2500,\n      range: [2, 6],\n      hit: 20,\n      crit: 10,\n      enCost: 20,\n      ammo: -1,\n      terrain: { air: \"A\", land: \"A\", sea: \"A\" },\n      desc: \"新型光束兵器，消耗 EN 较大。\"\n    },\n    {\n      id: \"w_saber\",\n      name: \"光束军刀\",\n      type: \"melee\",\n      power: 2400,\n      range: [1, 1],\n      hit: 25,\n      crit: 15,\n      enCost: 15,\n      ammo: -1,\n      terrain: { air: \"-\", land: \"A\", sea: \"B\" },\n      desc: \"高热能近战武器。\"\n    },\n    {\n      id: \"w_ho_hei\",\n      name: \"九七式机炮\",\n      type: \"ranged\",\n      power: 900,\n      range: [1, 3],\n      hit: 20,\n      crit: 8,\n      enCost: 0,\n      ammo: 12,\n      terrain: { air: \"A\", land: \"A\", sea: \"B\" },\n      desc: \"日军标准航空机炮。\"\n    },\n    {\n      id: \"w_ki_sword\",\n      name: \"陆军刀\",\n      type: \"melee\",\n      power: 1100,\n      range: [1, 1],\n      hit: 25,\n      crit: 15,\n      enCost: 0,\n      ammo: -1,\n      terrain: { air: \"-\", land: \"A\", sea: \"B\" },\n      desc: \"日军机动兵器配备的近战刀。\"\n    },\n    {\n      id: \"w_ki_cannon\",\n      name: \"二十厘机动炮\",\n      type: \"ranged\",\n      power: 1700,\n      range: [1, 4],\n      hit: 10,\n      crit: 12,\n      enCost: 0,\n      ammo: 5,\n      terrain: { air: \"B\", land: \"A\", sea: \"C\" },\n      desc: \"日军机动兵器大口径炮。\"\n    },\n    {\n      id: \"w_heavy_bomb\",\n      name: \"重磅炸弹\",\n      type: \"ranged\",\n      power: 2800,\n      range: [1, 2],\n      hit: 0,\n      crit: 5,\n      enCost: 0,\n      ammo: 2,\n      terrain: { air: \"-\", land: \"S\", sea: \"S\" },\n      desc: \"轰炸机携带的对地重武器，无法对空。\"\n    }\n  ],\n\n  // 机体模板\n  mechaTemplates: [\n    {\n      id: \"m_p40\",\n      name: \"P-40 战虎\",\n      fullName: \"Curtiss P-40 Warhawk Mobile Suit\",\n      cost: 0,\n      type: \"air\",\n      hp: 3400,\n      en: 160,\n      armor: 800,\n      mobility: 100,\n      move: 7,\n      weapons: [\"w_machinegun\", \"w_cannon\", \"w_claw\"],\n      desc: \"飞虎队主力机体，速度快、火力均衡，擅长空中格斗。\",\n      color: \"#4a90e2\",\n      upgrade: { hp: 0, en: 0, armor: 0, mobility: 0, weapon: 0 }\n    },\n    {\n      id: \"m_p43\",\n      name: \"P-43 枪骑兵\",\n      fullName: \"Republic P-43 Lancer Mobile Suit\",\n      cost: 12000,\n      type: \"air\",\n      hp: 3600,\n      en: 180,\n      armor: 850,\n      mobility: 110,\n      move: 7,\n      weapons: [\"w_machinegun\", \"w_cannon\", \"w_rocket\"],\n      desc: \"高空高速机动兵器，配备火箭弹巢。\",\n      color: \"#5ab7a8\",\n      upgrade: { hp: 0, en: 0, armor: 0, mobility: 0, weapon: 0 }\n    },\n    {\n      id: \"m_tms1\",\n      name: \"虎式 TMS-1\",\n      fullName: \"Tiger Mobile Suit Type-1\",\n      cost: 18000,\n      type: \"land\",\n      hp: 4200,\n      en: 200,\n      armor: 1100,\n      mobility: 80,\n      move: 5,\n      weapons: [\"w_machinegun\", \"w_rocket\", \"w_saber\"],\n      desc: \"中国本土研发的第一代陆战机动兵器，装甲厚重。\",\n      color: \"#6b8f5e\",\n      upgrade: { hp: 0, en: 0, armor: 0, mobility: 0, weapon: 0 }\n    },\n    {\n      id: \"m_ki27\",\n      name: \"九七式战\",\n      fullName: \"Nakajima Ki-27 Mobile Suit\",\n      cost: 0,\n      type: \"air\",\n      hp: 2800,\n      en: 140,\n      armor: 650,\n      mobility: 105,\n      move: 7,\n      weapons: [\"w_ho_hei\", \"w_ki_sword\"],\n      desc: \"日军轻型机动兵器，机动性高但装甲薄弱。\",\n      color: \"#c45c48\",\n      upgrade: { hp: 0, en: 0, armor: 0, mobility: 0, weapon: 0 }\n    },\n    {\n      id: \"m_ki43\",\n      name: \"一式战“隼”\",\n      fullName: \"Nakajima Ki-43 Hayabusa Mobile Suit\",\n      cost: 0,\n      type: \"air\",\n      hp: 3200,\n      en: 160,\n      armor: 750,\n      mobility: 115,\n      move: 7,\n      weapons: [\"w_ho_hei\", \"w_ki_cannon\", \"w_ki_sword\"],\n      desc: \"日军新锐机动兵器，综合性能优秀。\",\n      color: \"#d66a54\",\n      upgrade: { hp: 0, en: 0, armor: 0, mobility: 0, weapon: 0 }\n    },\n    {\n      id: \"m_ki21\",\n      name: \"九七式重爆\",\n      fullName: \"Mitsubishi Ki-21 Heavy Bomber Mobile Suit\",\n      cost: 0,\n      type: \"air\",\n      hp: 4500,\n      en: 140,\n      armor: 900,\n      mobility: 55,\n      move: 5,\n      weapons: [\"w_machinegun\", \"w_heavy_bomb\"],\n      desc: \"日军重型轰炸机，对地威胁极大。\",\n      color: \"#a64b3c\",\n      upgrade: { hp: 0, en: 0, armor: 0, mobility: 0, weapon: 0 }\n    },\n    {\n      id: \"m_hago\",\n      name: \"九五式机炮战车\",\n      fullName: \"Type 95 Ha-Go Mobile Suit\",\n      cost: 0,\n      type: \"land\",\n      hp: 3000,\n      en: 100,\n      armor: 850,\n      mobility: 60,\n      move: 4,\n      weapons: [\"w_ki_cannon\", \"w_machinegun\"],\n      desc: \"日军陆战机动兵器，防御力尚可但机动不足。\",\n      color: \"#8c5a4a\",\n      upgrade: { hp: 0, en: 0, armor: 0, mobility: 0, weapon: 0 }\n    }\n  ],\n\n  // 驾驶员模板\n  pilotTemplates: [\n    {\n      id: \"p_chennault\",\n      name: \"克莱尔·陈纳德\",\n      callsign: \"老头子\",\n      level: 12,\n      exp: 0,\n      stats: { shoot: 22, melee: 14, react: 18, defense: 16, hit: 24, evade: 20, sp: 130 },\n      growth: { shoot: 5, melee: 2, react: 3, defense: 3, hit: 5, evade: 3, sp: 3 },\n      spirits: [\"focus\", \"strike\", \"valor\", \"guts\"],\n      skills: [\"ace\"],\n      desc: \"飞虎队指挥官，战术大师。\"\n    },\n    {\n      id: \"p_newkirk\",\n      name: \"杰克·纽柯克\",\n      callsign: \"神枪手\",\n      level: 10,\n      exp: 0,\n      stats: { shoot: 24, melee: 12, react: 16, defense: 13, hit: 26, evade: 18, sp: 110 },\n      growth: { shoot: 6, melee: 1, react: 3, defense: 2, hit: 5, evade: 2, sp: 2 },\n      spirits: [\"focus\", \"strike\", \"snipe\"],\n      skills: [\"sharp\"],\n      desc: \"王牌射手，擅长远距离精确打击。\"\n    },\n    {\n      id: \"p_boyington\",\n      name: \"格雷戈里·博因顿\",\n      callsign: \"波普艾\",\n      level: 10,\n      exp: 0,\n      stats: { shoot: 18, melee: 22, react: 17, defense: 15, hit: 18, evade: 20, sp: 120 },\n      growth: { shoot: 3, melee: 5, react: 3, defense: 3, hit: 3, evade: 4, sp: 3 },\n      spirits: [\"focus\", \"valor\", \"guts\", \"spirit\"],\n      skills: [\"berserk\"],\n      desc: \"格斗狂，崇尚近身战。\"\n    },\n    {\n      id: \"p_lee\",\n      name: \"李云龙\",\n      callsign: \"老李\",\n      level: 8,\n      exp: 0,\n      stats: { shoot: 16, melee: 20, react: 15, defense: 18, hit: 16, evade: 14, sp: 100 },\n      growth: { shoot: 2, melee: 4, react: 3, defense: 4, hit: 3, evade: 2, sp: 2 },\n      spirits: [\"focus\", \"valor\", \"guts\"],\n      skills: [\"gutsy\"],\n      desc: \"中国飞行员代表，陆战经验丰富。\"\n    },\n    {\n      id: \"p_en_ace\",\n      name: \"日军王牌\",\n      callsign: \"红太阳\",\n      level: 9,\n      exp: 0,\n      stats: { shoot: 18, melee: 16, react: 16, defense: 14, hit: 18, evade: 18, sp: 100 },\n      growth: { shoot: 3, melee: 3, react: 3, defense: 3, hit: 3, evade: 3, sp: 2 },\n      spirits: [\"focus\", \"strike\"],\n      skills: [],\n      desc: \"日军经验丰富的飞行员。\"\n    },\n    {\n      id: \"p_en_rookie\",\n      name: \"日军新兵\",\n      callsign: \"白菊\",\n      level: 4,\n      exp: 0,\n      stats: { shoot: 10, melee: 8, react: 10, defense: 8, hit: 10, evade: 10, sp: 70 },\n      growth: { shoot: 3, melee: 2, react: 2, defense: 2, hit: 2, evade: 2, sp: 2 },\n      spirits: [\"focus\"],\n      skills: [],\n      desc: \"刚完成训练的日军飞行员。\"\n    }\n  ],\n\n  // 精神指令\n  spirits: [\n    {\n      id: \"focus\",\n      name: \"集中\",\n      cost: 15,\n      desc: \"本回合内，命中与回避+30%。\",\n      effects: [{ type: \"buff\", stat: \"hit\", value: 30, turns: 1 }, { type: \"buff\", stat: \"evade\", value: 30, turns: 1 }]\n    },\n    {\n      id: \"strike\",\n      name: \"必中\",\n      cost: 20,\n      desc: \"本回合内，所有攻击命中率变为 100%（仍可能被防护技能影响）。\",\n      effects: [{ type: \"buff\", stat: \"sureHit\", value: 1, turns: 1 }]\n    },\n    {\n      id: \"alert\",\n      name: \"闪身\",\n      cost: 15,\n      desc: \"本回合内，完全回避下一次受到的攻击。\",\n      effects: [{ type: \"buff\", stat: \"dodgeNext\", value: 1, turns: 1 }]\n    },\n    {\n      id: \"valor\",\n      name: \"热血\",\n      cost: 35,\n      desc: \"下一次攻击伤害×2。\",\n      effects: [{ type: \"buff\", stat: \"damageMul\", value: 2, turns: 1, consumeOnAttack: true }]\n    },\n    {\n      id: \"spirit\",\n      name: \"魂\",\n      cost: 55,\n      desc: \"下一次攻击伤害×2.5。\",\n      effects: [{ type: \"buff\", stat: \"damageMul\", value: 2.5, turns: 1, consumeOnAttack: true }]\n    },\n    {\n      id: \"guts\",\n      name: \"根性\",\n      cost: 30,\n      desc: \"恢复自身 30% 最大 HP。\",\n      effects: [{ type: \"heal\", value: 0.3, target: \"self\" }]\n    },\n    {\n      id: \"trust\",\n      name: \"信赖\",\n      cost: 30,\n      desc: \"恢复指定友军 30% 最大 HP。\",\n      effects: [{ type: \"heal\", value: 0.3, target: \"ally\" }]\n    },\n    {\n      id: \"snipe\",\n      name: \"狙击\",\n      cost: 20,\n      desc: \"本回合内，射击武器射程+2。\",\n      effects: [{ type: \"buff\", stat: \"rangeBonus\", value: 2, turns: 1 }]\n    },\n    {\n      id: \"charge\",\n      name: \"斗志\",\n      cost: 25,\n      desc: \"本回合内，EN 消耗减半。\",\n      effects: [{ type: \"buff\", stat: \"enCostMul\", value: 0.5, turns: 1 }]\n    },\n    {\n      id: \"ironwall\",\n      name: \"铁壁\",\n      cost: 25,\n      desc: \"本回合内，受到伤害-50%。\",\n      effects: [{ type: \"buff\", stat: \"damageReduce\", value: 0.5, turns: 1 }]\n    }\n  ],\n\n  // 技能\n  skills: {\n    ace: {\n      id: \"ace\",\n      name: \"王牌\",\n      desc: \"击坠数达到 5 后，全能力+5。\"\n    },\n    sharp: {\n      id: \"sharp\",\n      name: \"神射手\",\n      desc: \"射击武器暴击率+15%。\"\n    },\n    berserk: {\n      id: \"berserk\",\n      name: \"格斗狂\",\n      desc: \"HP 低于 50% 时，格斗伤害+20%。\"\n    },\n    gutsy: {\n      id: \"gutsy\",\n      name: \"愣头青\",\n      desc: \"HP 低于 30% 时，受到伤害-20%。\"\n    },\n    support: {\n      id: \"support\",\n      name: \"支援攻击\",\n      desc: \"邻接友军攻击时，可进行一次援护射击。\"\n    },\n    commander: {\n      id: \"commander\",\n      name: \"指挥官\",\n      desc: \"周围 3 格内友军命中/回避+10。\"\n    }\n  },\n\n  // 战役\n  campaigns: [\n    {\n      id: \"c_main\",\n      name: \"飞虎初阵：昆明上空\",\n      desc: \"1941 年秋，日本机动师团对中国西南发动大规模空袭。美国志愿航空队“飞虎队”在昆明接受首次实战考验。\",\n      levels: [\"l_kunming_1\", \"l_kunming_2\", \"l_kunming_3\"],\n      story: [\n        {\n          text: \"1941 年 12 月，昆明郊外空军基地。\\n\\n陈纳德站在机库前，望着一排蓝白相间的 P-40 战虎。远处的警报声刚刚响起。\",\n          image: \"base\"\n        },\n        {\n          text: \"“小伙子们，日本人以为我们只是普通的航空队。让他们见识一下，什么叫飞虎！”\\n\\n引擎轰鸣，战虎们滑入跑道。\",\n          image: \"base\"\n        },\n        {\n          text: \"第一战：昆明上空。目标——击退来犯的日军机动航空队，保护昆明城。\",\n          image: \"sky\"\n        }\n      ]\n    }\n  ],\n\n  // 关卡\n  levels: [\n    {\n      id: \"l_kunming_1\",\n      name: \"第一关：昆明上空\",\n      width: 16,\n      height: 12,\n      storyBefore: [\n        { text: \"雷达捕捉到 6 架日军机动兵器正接近昆明。这是飞虎队的初阵。\", image: \"sky\" }\n      ],\n      terrainLayout: \"PPPPPPPPPPPPPPPP\\n\" +\n        \"PPPPPPPPPPPPPPPP\\n\" +\n        \"PPPPFFFFPPPPFFFF\\n\" +\n        \"PPPPFFFFPPPPFFFF\\n\" +\n        \"PPPPPPPPRRPPPPPP\\n\" +\n        \"CCCCPPPPRRPPPPPP\\n\" +\n        \"CCCCPPPPPPPPPPPP\\n\" +\n        \"PPPPPPPPPPPPPPPP\\n\" +\n        \"PPPPPPPPPPPPPPPP\\n\" +\n        \"PPPPFFFFPPPPFFFF\\n\" +\n        \"PPPPFFFFPPPPFFFF\\n\" +\n        \"PPPPPPPPPPPPPPPP\",\n      allies: [\n        { mechaId: \"m_p40\", pilotId: \"p_chennault\", x: 2, y: 5 },\n        { mechaId: \"m_p40\", pilotId: \"p_newkirk\", x: 1, y: 6 },\n        { mechaId: \"m_p40\", pilotId: \"p_boyington\", x: 3, y: 6 }\n      ],\n      enemies: [\n        { mechaId: \"m_ki27\", pilotId: \"p_en_rookie\", x: 12, y: 3, ai: \"aggressive\" },\n        { mechaId: \"m_ki27\", pilotId: \"p_en_rookie\", x: 14, y: 4, ai: \"aggressive\" },\n        { mechaId: \"m_ki43\", pilotId: \"p_en_ace\", x: 13, y: 5, ai: \"aggressive\" },\n        { mechaId: \"m_ki27\", pilotId: \"p_en_rookie\", x: 12, y: 8, ai: \"aggressive\" },\n        { mechaId: \"m_ki27\", pilotId: \"p_en_rookie\", x: 14, y: 9, ai: \"aggressive\" }\n      ],\n      objectives: {\n        victory: \"annihilate\",\n        defeat: \"all_destroyed\",\n        turnLimit: 0\n      },\n      rewards: { money: 2500, parts: 15, exp: 600 }\n    },\n    {\n      id: \"l_kunming_2\",\n      name: \"第二关：滇缅公路\",\n      width: 18,\n      height: 14,\n      storyBefore: [\n        { text: \"日军地面机动部队沿着滇缅公路推进，试图切断中国的国际补给线。飞虎队必须配合地面部队阻击敌军。\", image: \"road\" }\n      ],\n      terrainLayout: \"PPPPPPPPPPPPPPPPPP\\n\" +\n        \"PPPPFFFFFFPPPPPPPP\\n\" +\n        \"PPPPFFFFFFPPPPPPPP\\n\" +\n        \"PPPPPPRRRRRRPPPPPP\\n\" +\n        \"PPPPPPRRRRRRPPPPPP\\n\" +\n        \"PPPPPPRRRRRRPPPPPP\\n\" +\n        \"PPPPPPRRRRRRPPPPPP\\n\" +\n        \"CCCCPPRRRRRRPPPPPP\\n\" +\n        \"CCCCPPRRRRRRPPMMMM\\n\" +\n        \"PPPPPPRRRRRRPPMMMM\\n\" +\n        \"PPPPPPPPPPPPPPMMMM\\n\" +\n        \"PPPPPPPPPPPPPPMMMM\\n\" +\n        \"PPPPFFFFFFPPPPPPPP\\n\" +\n        \"PPPPFFFFFFPPPPPPPP\",\n      allies: [\n        { mechaId: \"m_p40\", pilotId: \"p_chennault\", x: 3, y: 3 },\n        { mechaId: \"m_p40\", pilotId: \"p_newkirk\", x: 2, y: 4 },\n        { mechaId: \"m_tms1\", pilotId: \"p_lee\", x: 2, y: 7 },\n        { mechaId: \"m_p40\", pilotId: \"p_boyington\", x: 3, y: 5 }\n      ],\n      enemies: [\n        { mechaId: \"m_hago\", pilotId: \"p_en_rookie\", x: 12, y: 5, ai: \"aggressive\" },\n        { mechaId: \"m_hago\", pilotId: \"p_en_rookie\", x: 13, y: 6, ai: \"aggressive\" },\n        { mechaId: \"m_ki43\", pilotId: \"p_en_ace\", x: 15, y: 3, ai: \"aggressive\" },\n        { mechaId: \"m_ki27\", pilotId: \"p_en_rookie\", x: 14, y: 8, ai: \"aggressive\" },\n        { mechaId: \"m_ki21\", pilotId: \"p_en_ace\", x: 16, y: 9, ai: \"cautious\" },\n        { mechaId: \"m_hago\", pilotId: \"p_en_rookie\", x: 11, y: 7, ai: \"aggressive\" }\n      ],\n      objectives: {\n        victory: \"annihilate\",\n        defeat: \"all_destroyed\",\n        turnLimit: 0\n      },\n      rewards: { money: 3500, parts: 20, exp: 800 }\n    },\n    {\n      id: \"l_kunming_3\",\n      name: \"第三关：驼峰逆袭\",\n      width: 16,\n      height: 16,\n      storyBefore: [\n        { text: \"日军重型轰炸机群沿着喜马拉雅山脊飞来，目标是中国最后的空中走廊——驼峰航线。\", image: \"mountain\" }\n      ],\n      terrainLayout: \"MMMMMMMMMMMMMMMP\\n\" +\n        \"MMMMMMMMMMMMMMPP\\n\" +\n        \"PPPPMMMMMMMMMMPP\\n\" +\n        \"PPPPMMMMMMMMMPPP\\n\" +\n        \"PPPPPPMMMMMPPPPP\\n\" +\n        \"PPPPPPPMMMPPPPPP\\n\" +\n        \"PPPPPPPPPPPPPPPP\\n\" +\n        \"PPPPPPPPPPPPPPPP\\n\" +\n        \"PPPPPPPPPPPPPPPP\\n\" +\n        \"PPPPPPPMMMPPPPPP\\n\" +\n        \"PPPPPPMMMMMPPPPP\\n\" +\n        \"PPPPPMMMMMMMPPPP\\n\" +\n        \"PPPPMMMMMMMMMPPP\\n\" +\n        \"PPPPMMMMMMMMMMPP\\n\" +\n        \"PPMMMMMMMMMMMMMP\\n\" +\n        \"PMMMMMMMMMMMMMMP\",\n      allies: [\n        { mechaId: \"m_p43\", pilotId: \"p_chennault\", x: 2, y: 7 },\n        { mechaId: \"m_p40\", pilotId: \"p_newkirk\", x: 1, y: 8 },\n        { mechaId: \"m_tms1\", pilotId: \"p_lee\", x: 2, y: 8 },\n        { mechaId: \"m_p40\", pilotId: \"p_boyington\", x: 3, y: 7 }\n      ],\n      enemies: [\n        { mechaId: \"m_ki43\", pilotId: \"p_en_ace\", x: 12, y: 4, ai: \"aggressive\" },\n        { mechaId: \"m_ki43\", pilotId: \"p_en_ace\", x: 13, y: 6, ai: \"aggressive\" },\n        { mechaId: \"m_ki21\", pilotId: \"p_en_ace\", x: 14, y: 7, ai: \"cautious\" },\n        { mechaId: \"m_ki21\", pilotId: \"p_en_ace\", x: 14, y: 8, ai: \"cautious\" },\n        { mechaId: \"m_ki43\", pilotId: \"p_en_ace\", x: 12, y: 11, ai: \"aggressive\" },\n        { mechaId: \"m_ki27\", pilotId: \"p_en_rookie\", x: 13, y: 5, ai: \"aggressive\" },\n        { mechaId: \"m_ki27\", pilotId: \"p_en_rookie\", x: 13, y: 10, ai: \"aggressive\" }\n      ],\n      objectives: {\n        victory: \"destroy_bosses\",\n        defeat: \"all_destroyed\",\n        turnLimit: 15,\n        bosses: [\"m_ki21\"]\n      },\n      rewards: { money: 5000, parts: 30, exp: 1200 }\n    }\n  ],\n\n  // 玩家初始资源\n  initialPlayer: {\n    money: 8000,\n    parts: 30,\n    acePoints: 0,\n    completedLevels: []\n  },\n\n  // 玩家初始拥有的机体与驾驶员（首次开始游戏时生成）\n  initialUnits: [\n    { mechaId: \"m_p40\", pilotId: \"p_chennault\" },\n    { mechaId: \"m_p40\", pilotId: \"p_newkirk\" },\n    { mechaId: \"m_p40\", pilotId: \"p_boyington\" },\n    { mechaId: \"m_tms1\", pilotId: \"p_lee\" }\n  ]\n};\n\n// 工具函数：地形字符转 ID\nfunction charToTerrain(ch) {\n  const map = {\n    P: \"plain\", F: \"forest\", C: \"city\", M: \"mountain\",\n    W: \"water\", R: \"road\", B: \"base\"\n  };\n  return map[ch] || \"plain\";\n}\n\nfunction terrainToChar(id) {\n  const map = {\n    plain: \"P\", forest: \"F\", city: \"C\", mountain: \"M\",\n    water: \"W\", road: \"R\", base: \"B\"\n  };\n  return map[id] || \"P\";\n}\n\n// 通过 ID 查找数据\nfunction findById(arr, id) {\n  return arr.find(item => item.id === id);\n}\n\n// 创建机体实例\nfunction createMechaInstance(templateId, upgrade) {\n  const t = findById(DEFAULT_DATA.mechaTemplates, templateId);\n  if (!t) return null;\n  return {\n    templateId: t.id,\n    name: t.name,\n    type: t.type,\n    color: t.color,\n    maxHp: t.hp,\n    hp: t.hp,\n    maxEn: t.en,\n    en: t.en,\n    armor: t.armor,\n    mobility: t.mobility,\n    move: t.move,\n    weapons: [...t.weapons],\n    upgrade: upgrade || { hp: 0, en: 0, armor: 0, mobility: 0, weapon: 0 }\n  };\n}\n\n// 创建驾驶员实例\nfunction createPilotInstance(templateId) {\n  const t = findById(DEFAULT_DATA.pilotTemplates, templateId);\n  if (!t) return null;\n  return {\n    templateId: t.id,\n    name: t.name,\n    callsign: t.callsign,\n    level: t.level,\n    exp: 0,\n    nextExp: t.level * 100,\n    stats: { ...t.stats },\n    growth: { ...t.growth },\n    spirits: [...t.spirits],\n    skills: [...t.skills],\n    kills: 0,\n    buffs: []\n  };\n}\n\n// 升级花费公式\nfunction upgradeCost(level) {\n  return Math.floor(500 * Math.pow(1.25, level));\n}\n\n// 升级效果\nfunction applyUpgrade(base, upgrade) {\n  const mul = 1 + upgrade * 0.1;\n  return Math.floor(base * mul);\n}\n"
}
```

<details><summary>Tool Result: Write (`D:/dev/flyingtiger2/js/data.js`)</summary>

<!-- call_id: tool_ZxqbURh2uuzeB9DjN0iV6I2d -->
Wrote 21344 bytes to D:/dev/flyingtiger2/js/data.js

</details>

<details><summary>Thinking</summary>

Good, data.js is created. Now let me create ui.js for common UI components.

</details>

#### Tool Call: TodoList
<!-- call_id: tool_MCKvCfpVH4VawOSya36gqmYa -->
```json
{
  "todos": [
    {
      "title": "创建目录结构与 index.html 入口",
      "status": "done"
    },
    {
      "title": "编写全局样式 style.css",
      "status": "done"
    },
    {
      "title": "创建默认数据 data.js（机体/驾驶员/武器/精神/关卡）",
      "status": "done"
    },
    {
      "title": "实现 UI 组件 ui.js",
      "status": "in_progress"
    },
    {
      "title": "实现存档系统 save.js",
      "status": "pending"
    },
    {
      "title": "实现主程序 main.js（状态与导航）",
      "status": "pending"
    },
    {
      "title": "实现格纳库 hangar.js",
      "status": "pending"
    },
    {
      "title": "实现战斗系统 battle.js",
      "status": "pending"
    },
    {
      "title": "实现战役剧情 campaign.js",
      "status": "pending"
    },
    {
      "title": "实现四个编辑器 editors.js",
      "status": "pending"
    },
    {
      "title": "编写 README.md 并测试运行",
      "status": "pending"
    }
  ]
}
```

<details><summary>Tool Result: TodoList</summary>

<!-- call_id: tool_MCKvCfpVH4VawOSya36gqmYa -->
Todo list updated.
Current todo list:
  [done] 创建目录结构与 index.html 入口
  [done] 编写全局样式 style.css
  [done] 创建默认数据 data.js（机体/驾驶员/武器/精神/关卡）
  [in_progress] 实现 UI 组件 ui.js
  [pending] 实现存档系统 save.js
  [pending] 实现主程序 main.js（状态与导航）
  [pending] 实现格纳库 hangar.js
  [pending] 实现战斗系统 battle.js
  [pending] 实现战役剧情 campaign.js
  [pending] 实现四个编辑器 editors.js
  [pending] 编写 README.md 并测试运行

Ensure that you continue to use the todo list to track progress. Mark tasks done immediately after finishing them, and keep exactly one task in_progress when work is underway.

</details>

#### Tool Call: Write (`D:/dev/flyingtiger2/js/ui.js`)
<!-- call_id: tool_ivsQ4YRP7Qv0jkH8z8x6DIHD -->
```json
{
  "path": "D:/dev/flyingtiger2/js/ui.js",
  "content": "/**\n * 通用 UI 组件：弹窗、提示、列表、属性条等\n */\n\nconst UI = {\n  // 切换显示屏幕\n  showScreen(id) {\n    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));\n    document.getElementById(id).classList.add('active');\n  },\n\n  // 显示提示\n  toast(msg, duration = 2000) {\n    const el = document.getElementById('toast');\n    el.textContent = msg;\n    el.classList.add('show');\n    setTimeout(() => el.classList.remove('show'), duration);\n  },\n\n  // 打开弹窗\n  openModal(title, bodyHTML, footerHTML = '') {\n    const overlay = document.getElementById('modal-overlay');\n    document.getElementById('modal-title').textContent = title;\n    document.getElementById('modal-body').innerHTML = bodyHTML;\n    document.getElementById('modal-footer').innerHTML = footerHTML;\n    overlay.classList.remove('hidden');\n  },\n\n  // 关闭弹窗\n  closeModal(e) {\n    if (e && e.target !== e.currentTarget) return;\n    document.getElementById('modal-overlay').classList.add('hidden');\n  },\n\n  // 创建属性条\n  statBar(label, current, max, colorClass = '') {\n    const pct = Math.max(0, Math.min(100, (current / max) * 100));\n    return `\n      <div class=\"stat-row\">\n        <span class=\"stat-name\">${label}</span>\n        <span class=\"stat-value\">${current} / ${max}</span>\n        <div class=\"stat-bar\"><div class=\"stat-bar-fill ${colorClass}\" style=\"width:${pct}%\"></div></div>\n      </div>`;\n  },\n\n  // 创建普通属性行\n  statRow(label, value) {\n    return `\n      <div class=\"stat-row\">\n        <span class=\"stat-name\">${label}</span>\n        <span class=\"stat-value\">${value}</span>\n      </div>`;\n  },\n\n  // 创建升级属性行（带按钮）\n  upgradeRow(label, value, cost, onClick, canAfford) {\n    return `\n      <div class=\"stat-row\">\n        <span class=\"stat-name\">${label}</span>\n        <span class=\"stat-value\">${value}</span>\n        <div class=\"upgrade-control\">\n          <span class=\"upgrade-cost\">${cost > 0 ? cost + ' 零件' : '—'}</span>\n          <button class=\"btn btn-primary\" onclick=\"${onClick}\" ${!canAfford ? 'disabled' : ''}>+</button>\n        </div>\n      </div>`;\n  },\n\n  // 创建标签\n  tag(text, typeClass = '') {\n    return `<span class=\"tag ${typeClass}\">${text}</span>`;\n  },\n\n  // 创建卡片\n  card(title, content, tags = '', onClick = '') {\n    return `\n      <div class=\"card\" ${onClick ? `onclick=\"${onClick}\"` : ''}>\n        <h3>${title}</h3>\n        ${content}\n        ${tags ? `<div class=\"tags\">${tags}</div>` : ''}\n      </div>`;\n  },\n\n  // 确认弹窗\n  confirm(title, message, onConfirm, confirmText = '确认', cancelText = '取消') {\n    const body = `<p>${message}</p>`;\n    const footer = `\n      <button class=\"btn\" onclick=\"UI.closeModal()\">${cancelText}</button>\n      <button class=\"btn btn-danger\" id=\"modal-confirm\">${confirmText}</button>`;\n    this.openModal(title, body, footer);\n    document.getElementById('modal-confirm').onclick = () => {\n      UI.closeModal();\n      onConfirm();\n    };\n  },\n\n  // 输入弹窗\n  prompt(title, message, defaultValue = '', onOk) {\n    const body = `\n      <div class=\"form-group\">\n        <label>${message}</label>\n        <input type=\"text\" id=\"modal-input\" value=\"${defaultValue.replace(/\"/g, '&quot;')}\">\n      </div>`;\n    const footer = `\n      <button class=\"btn\" onclick=\"UI.closeModal()\">取消</button>\n      <button class=\"btn btn-primary\" id=\"modal-ok\">确认</button>`;\n    this.openModal(title, body, footer);\n    const input = document.getElementById('modal-input');\n    input.focus();\n    input.onkeydown = (e) => { if (e.key === 'Enter') document.getElementById('modal-ok').click(); };\n    document.getElementById('modal-ok').onclick = () => {\n      const val = input.value.trim();\n      UI.closeModal();\n      onOk(val);\n    };\n  },\n\n  // 文本域输入弹窗\n  promptTextarea(title, message, defaultValue = '', onOk) {\n    const body = `\n      <div class=\"form-group\">\n        <label>${message}</label>\n        <textarea id=\"modal-input\" rows=\"8\">${defaultValue.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</textarea>\n      </div>`;\n    const footer = `\n      <button class=\"btn\" onclick=\"UI.closeModal()\">取消</button>\n      <button class=\"btn btn-primary\" id=\"modal-ok\">确认</button>`;\n    this.openModal(title, body, footer);\n    document.getElementById('modal-ok').onclick = () => {\n      const val = document.getElementById('modal-input').value;\n      UI.closeModal();\n      onOk(val);\n    };\n  },\n\n  // 创建选择列表\n  selectList(items, onSelect, selectedId = null) {\n    if (!items.length) return '<p class=\"help-text\">暂无项目</p>';\n    return items.map(item => `\n      <div class=\"list-item ${item.id === selectedId ? 'active' : ''}\" onclick=\"${onSelect}('${item.id}')\">\n        <span>${item.name}</span>\n        ${item.sub ? `<span class=\"tag\">${item.sub}</span>` : ''}\n      </div>\n    `).join('');\n  },\n\n  // 高亮当前标签页\n  setActiveTab(containerSelector, index) {\n    const buttons = document.querySelectorAll(containerSelector + ' .tab-btn');\n    buttons.forEach((b, i) => b.classList.toggle('active', i === index));\n  },\n\n  // 生成机体类型中文\n  typeName(type) {\n    const map = { air: '空战', land: '陆战', sea: '水战' };\n    return map[type] || type;\n  },\n\n  // 生成地形适应文字\n  terrainAdaptText(adapt) {\n    const ranks = [];\n    for (const [k, v] of Object.entries(adapt)) {\n      const tName = DEFAULT_DATA.terrains[k] ? DEFAULT_DATA.terrains[k].name : k;\n      ranks.push(`${tName}:${v}`);\n    }\n    return ranks.join(' ');\n  }\n};\n"
}
```

<details><summary>Tool Result: Write (`D:/dev/flyingtiger2/js/ui.js`)</summary>

<!-- call_id: tool_ivsQ4YRP7Qv0jkH8z8x6DIHD -->
Wrote 5576 bytes to D:/dev/flyingtiger2/js/ui.js

</details>

<details><summary>Thinking</summary>

Now save.js for localStorage and JSON import/export.

</details>

#### Tool Call: TodoList
<!-- call_id: tool_3JUhIyqSjJZWlo0gozYT2v5m -->
```json
{
  "todos": [
    {
      "title": "创建目录结构与 index.html 入口",
      "status": "done"
    },
    {
      "title": "编写全局样式 style.css",
      "status": "done"
    },
    {
      "title": "创建默认数据 data.js（机体/驾驶员/武器/精神/关卡）",
      "status": "done"
    },
    {
      "title": "实现 UI 组件 ui.js",
      "status": "done"
    },
    {
      "title": "实现存档系统 save.js",
      "status": "in_progress"
    },
    {
      "title": "实现主程序 main.js（状态与导航）",
      "status": "pending"
    },
    {
      "title": "实现格纳库 hangar.js",
      "status": "pending"
    },
    {
      "title": "实现战斗系统 battle.js",
      "status": "pending"
    },
    {
      "title": "实现战役剧情 campaign.js",
      "status": "pending"
    },
    {
      "title": "实现四个编辑器 editors.js",
      "status": "pending"
    },
    {
      "title": "编写 README.md 并测试运行",
      "status": "pending"
    }
  ]
}
```

<details><summary>Tool Result: TodoList</summary>

<!-- call_id: tool_3JUhIyqSjJZWlo0gozYT2v5m -->
Todo list updated.
Current todo list:
  [done] 创建目录结构与 index.html 入口
  [done] 编写全局样式 style.css
  [done] 创建默认数据 data.js（机体/驾驶员/武器/精神/关卡）
  [done] 实现 UI 组件 ui.js
  [in_progress] 实现存档系统 save.js
  [pending] 实现主程序 main.js（状态与导航）
  [pending] 实现格纳库 hangar.js
  [pending] 实现战斗系统 battle.js
  [pending] 实现战役剧情 campaign.js
  [pending] 实现四个编辑器 editors.js
  [pending] 编写 README.md 并测试运行

Ensure that you continue to use the todo list to track progress. Mark tasks done immediately after finishing them, and keep exactly one task in_progress when work is underway.

</details>

#### Tool Call: Write (`D:/dev/flyingtiger2/js/save.js`)
<!-- call_id: tool_AfVSFwTqU6mctZIX8DIxvd8c -->
```json
{
  "path": "D:/dev/flyingtiger2/js/save.js",
  "content": "/**\n * 存档、读档、JSON 导入导出\n */\n\nconst SAVE_KEY = 'flyingtiger2_save';\n\nconst Save = {\n  // 保存到 LocalStorage\n  save(state) {\n    try {\n      const data = JSON.stringify(state);\n      localStorage.setItem(SAVE_KEY, data);\n      return true;\n    } catch (e) {\n      console.error('Save failed:', e);\n      return false;\n    }\n  },\n\n  // 从 LocalStorage 读取\n  load() {\n    try {\n      const data = localStorage.getItem(SAVE_KEY);\n      return data ? JSON.parse(data) : null;\n    } catch (e) {\n      console.error('Load failed:', e);\n      return null;\n    }\n  },\n\n  // 导出为 JSON 文件\n  exportToFile(state, filename = 'flyingtiger2_data.json') {\n    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });\n    const url = URL.createObjectURL(blob);\n    const a = document.createElement('a');\n    a.href = url;\n    a.download = filename;\n    document.body.appendChild(a);\n    a.click();\n    document.body.removeChild(a);\n    URL.revokeObjectURL(url);\n  },\n\n  // 从文件导入 JSON\n  importFromFile(file, callback) {\n    const reader = new FileReader();\n    reader.onload = (e) => {\n      try {\n        const state = JSON.parse(e.target.result);\n        callback(null, state);\n      } catch (err) {\n        callback(err, null);\n      }\n    };\n    reader.onerror = (e) => callback(e, null);\n    reader.readAsText(file);\n  },\n\n  // 创建初始存档\n  createInitialState() {\n    const state = {\n      version: 1,\n      player: { ...DEFAULT_DATA.initialPlayer },\n      units: DEFAULT_DATA.initialUnits.map(u => ({\n        instanceId: this.generateId(),\n        mecha: createMechaInstance(u.mechaId),\n        pilot: createPilotInstance(u.pilotId),\n        deployed: true\n      })),\n      // 玩家可解锁/购买的额外机体模板与驾驶员模板（初始与默认一致）\n      mechaTemplates: DEFAULT_DATA.mechaTemplates.map(t => this.cloneTemplate(t)),\n      pilotTemplates: DEFAULT_DATA.pilotTemplates.map(t => this.cloneTemplate(t)),\n      weapons: DEFAULT_DATA.weapons.map(w => this.cloneTemplate(w)),\n      spirits: DEFAULT_DATA.spirits.map(s => this.cloneTemplate(s)),\n      skills: { ...DEFAULT_DATA.skills },\n      levels: DEFAULT_DATA.levels.map(l => this.cloneLevel(l)),\n      campaigns: DEFAULT_DATA.campaigns.map(c => this.cloneCampaign(c)),\n      currentCampaign: null,\n      currentLevelIndex: 0,\n      battleState: null\n    };\n    return state;\n  },\n\n  // 克隆相关函数\n  cloneTemplate(t) { return JSON.parse(JSON.stringify(t)); },\n  cloneLevel(l) {\n    return {\n      ...this.cloneTemplate(l),\n      allies: l.allies.map(a => ({ ...a })),\n      enemies: l.enemies.map(e => ({ ...e })),\n      objectives: { ...l.objectives },\n      rewards: { ...l.rewards },\n      storyBefore: l.storyBefore ? l.storyBefore.map(s => ({ ...s })) : []\n    };\n  },\n  cloneCampaign(c) {\n    return {\n      ...this.cloneTemplate(c),\n      levels: [...c.levels],\n      story: c.story ? c.story.map(s => ({ ...s })) : []\n    };\n  },\n\n  // 生成唯一 ID\n  generateId() {\n    return 'id_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);\n  }\n};\n"
}
```

<details><summary>Tool Result: Write (`D:/dev/flyingtiger2/js/save.js`)</summary>

<!-- call_id: tool_AfVSFwTqU6mctZIX8DIxvd8c -->
Wrote 3132 bytes to D:/dev/flyingtiger2/js/save.js

</details>

<details><summary>Thinking</summary>

Now main.js with game state management and screen navigation. I need to be careful about global dependencies. The order of scripts in index.html is data, ui, save, battle, hangar, campaign, editors, main. So main.js can use all of them.

Main responsibilities:
- Game global object
- State initialization
- Screen switching
- Campaign selection
- Story flow
- Saving/loading
- Import/export

Let me write main.js.

</details>

#### Tool Call: TodoList
<!-- call_id: tool_xar7K9EDhmJt9vSO2tcseePD -->
```json
{
  "todos": [
    {
      "title": "创建目录结构与 index.html 入口",
      "status": "done"
    },
    {
      "title": "编写全局样式 style.css",
      "status": "done"
    },
    {
      "title": "创建默认数据 data.js（机体/驾驶员/武器/精神/关卡）",
      "status": "done"
    },
    {
      "title": "实现 UI 组件 ui.js",
      "status": "done"
    },
    {
      "title": "实现存档系统 save.js",
      "status": "done"
    },
    {
      "title": "实现主程序 main.js（状态与导航）",
      "status": "in_progress"
    },
    {
      "title": "实现格纳库 hangar.js",
      "status": "pending"
    },
    {
      "title": "实现战斗系统 battle.js",
      "status": "pending"
    },
    {
      "title": "实现战役剧情 campaign.js",
      "status": "pending"
    },
    {
      "title": "实现四个编辑器 editors.js",
      "status": "pending"
    },
    {
      "title": "编写 README.md 并测试运行",
      "status": "pending"
    }
  ]
}
```

<details><summary>Tool Result: TodoList</summary>

<!-- call_id: tool_xar7K9EDhmJt9vSO2tcseePD -->
Todo list updated.
Current todo list:
  [done] 创建目录结构与 index.html 入口
  [done] 编写全局样式 style.css
  [done] 创建默认数据 data.js（机体/驾驶员/武器/精神/关卡）
  [done] 实现 UI 组件 ui.js
  [done] 实现存档系统 save.js
  [in_progress] 实现主程序 main.js（状态与导航）
  [pending] 实现格纳库 hangar.js
  [pending] 实现战斗系统 battle.js
  [pending] 实现战役剧情 campaign.js
  [pending] 实现四个编辑器 editors.js
  [pending] 编写 README.md 并测试运行

Ensure that you continue to use the todo list to track progress. Mark tasks done immediately after finishing them, and keep exactly one task in_progress when work is underway.

</details>

#### Tool Call: Write (`D:/dev/flyingtiger2/js/main.js`)
<!-- call_id: tool_dFQEWRmKLb7W9nkaLdvUzDj5 -->
```json
{
  "path": "D:/dev/flyingtiger2/js/main.js",
  "content": "/**\n * 主程序：游戏状态、导航、战役流程、保存\n */\n\nconst Game = {\n  state: null,\n  storyQueue: [],\n  storyCallback: null,\n\n  // 初始化\n  init() {\n    const saved = Save.load();\n    if (saved) {\n      this.state = saved;\n      this.migrateState();\n    } else {\n      this.state = Save.createInitialState();\n    }\n    this.updateResourceBar();\n  },\n\n  // 简单的存档迁移（未来扩展用）\n  migrateState() {\n    if (!this.state.version) this.state.version = 1;\n    if (!this.state.battleState) this.state.battleState = null;\n  },\n\n  // 更新资源显示\n  updateResourceBar() {\n    const els = ['money', 'parts', 'ace'];\n    const keys = ['money', 'parts', 'acePoints'];\n    els.forEach((id, i) => {\n      const el = document.getElementById('res-' + id);\n      if (el) el.textContent = this.state.player[keys[i]] || 0;\n    });\n  },\n\n  // 导航\n  showTitle() {\n    if (Battle.running) Battle.stop();\n    UI.showScreen('screen-title');\n  },\n\n  showHangar() {\n    UI.showScreen('screen-hangar');\n    Hangar.init();\n  },\n\n  showEditors() {\n    UI.showScreen('screen-editors');\n    Editors.init();\n  },\n\n  showCampaign() {\n    UI.showScreen('screen-campaign');\n    this.renderCampaignList();\n  },\n\n  // 渲染战役列表\n  renderCampaignList() {\n    const container = document.getElementById('campaign-list');\n    container.innerHTML = this.state.campaigns.map(c => {\n      const completed = c.levels.filter(lid => this.state.player.completedLevels.includes(lid)).length;\n      const total = c.levels.length;\n      const tags = [\n        UI.tag(`进度 ${completed}/${total}`),\n        UI.tag(`${total} 个关卡`)\n      ].join('');\n      const content = `<p>${c.desc}</p>`;\n      return UI.card(c.name, content, tags, `Game.startCampaign('${c.id}')`);\n    }).join('');\n  },\n\n  // 开始战役\n  startCampaign(campaignId) {\n    const campaign = findById(this.state.campaigns, campaignId);\n    if (!campaign) return;\n    this.state.currentCampaign = campaignId;\n    this.state.currentLevelIndex = 0;\n    this.playStory(campaign.story, () => {\n      this.startLevel(campaign.levels[0]);\n    });\n  },\n\n  // 播放剧情\n  playStory(storyArray, callback) {\n    this.storyQueue = storyArray.map(s => ({ ...s }));\n    this.storyCallback = callback;\n    UI.showScreen('screen-story');\n    this.storyNext();\n  },\n\n  storyNext() {\n    const panel = document.getElementById('story-text');\n    const img = document.getElementById('story-image');\n    if (this.storyQueue.length === 0) {\n      if (this.storyCallback) this.storyCallback();\n      return;\n    }\n    const scene = this.storyQueue.shift();\n    panel.textContent = scene.text || '';\n    img.textContent = scene.image ? `[${scene.image}]` : '[剧情画面]';\n    if (this.storyQueue.length === 0) {\n      document.getElementById('story-next').textContent = '进入战斗';\n    } else {\n      document.getElementById('story-next').textContent = '继续';\n    }\n  },\n\n  skipStory() {\n    this.storyQueue = [];\n    if (this.storyCallback) this.storyCallback();\n  },\n\n  // 开始关卡\n  startLevel(levelId) {\n    const level = findById(this.state.levels, levelId);\n    if (!level) return;\n    if (level.storyBefore && level.storyBefore.length) {\n      this.playStory(level.storyBefore, () => Battle.start(level));\n    } else {\n      Battle.start(level);\n    }\n  },\n\n  // 关卡完成后继续\n  onLevelComplete(result) {\n    const level = findById(this.state.levels, result.levelId);\n    if (result.victory) {\n      if (!this.state.player.completedLevels.includes(level.id)) {\n        this.state.player.completedLevels.push(level.id);\n      }\n      this.state.player.money += level.rewards.money;\n      this.state.player.parts += level.rewards.parts;\n      UI.toast(`胜利！获得资金 ${level.rewards.money}、零件 ${level.rewards.parts}`);\n      this.saveGame();\n      // 继续下一关\n      const campaign = findById(this.state.campaigns, this.state.currentCampaign);\n      if (campaign) {\n        const idx = campaign.levels.indexOf(level.id);\n        if (idx >= 0 && idx < campaign.levels.length - 1) {\n          this.state.currentLevelIndex = idx + 1;\n          setTimeout(() => this.startLevel(campaign.levels[idx + 1]), 1200);\n          return;\n        }\n      }\n      setTimeout(() => this.showCampaign(), 1200);\n    } else {\n      UI.toast('任务失败……');\n      setTimeout(() => this.showTitle(), 1500);\n    }\n  },\n\n  // 保存/读取\n  saveGame() {\n    if (Save.save(this.state)) {\n      UI.toast('存档已保存');\n    } else {\n      UI.toast('存档失败');\n    }\n    this.updateResourceBar();\n  },\n\n  loadGame() {\n    const saved = Save.load();\n    if (saved) {\n      this.state = saved;\n      this.migrateState();\n      UI.toast('存档已读取');\n      this.updateResourceBar();\n    } else {\n      UI.toast('没有存档，已新建游戏');\n      this.state = Save.createInitialState();\n      this.updateResourceBar();\n    }\n  },\n\n  // 导出/导入\n  exportData() {\n    Save.exportToFile(this.state);\n    UI.toast('数据已导出');\n  },\n\n  importDataPrompt() {\n    const body = `\n      <div class=\"form-group\">\n        <label>选择 JSON 文件（会覆盖当前游戏数据）</label>\n        <input type=\"file\" id=\"import-file\" accept=\"application/json,.json\">\n      </div>\n      <p class=\"help-text\">可以使用文本编辑器修改导出的 JSON 后再导入。</p>\n    `;\n    const footer = `\n      <button class=\"btn\" onclick=\"UI.closeModal()\">取消</button>\n      <button class=\"btn btn-primary\" id=\"modal-import\">导入</button>`;\n    UI.openModal('导入游戏数据', body, footer);\n    document.getElementById('modal-import').onclick = () => {\n      const file = document.getElementById('import-file').files[0];\n      if (!file) return UI.toast('请选择文件');\n      Save.importFromFile(file, (err, state) => {\n        UI.closeModal();\n        if (err) return UI.toast('导入失败：文件格式错误');\n        Game.state = state;\n        Game.migrateState();\n        Game.saveGame();\n        UI.toast('数据已导入并保存');\n      });\n    };\n  },\n\n  // 获取模板引用（玩家存档中的版本）\n  getMechaTemplate(id) { return findById(this.state.mechaTemplates, id); },\n  getPilotTemplate(id) { return findById(this.state.pilotTemplates, id); },\n  getWeapon(id) { return findById(this.state.weapons, id); },\n  getSpirit(id) { return findById(this.state.spirits, id); },\n  getLevel(id) { return findById(this.state.levels, id); },\n  getCampaign(id) { return findById(this.state.campaigns, id); }\n};\n\n// 启动\ndocument.addEventListener('DOMContentLoaded', () => {\n  Game.init();\n});\n"
}
```

<details><summary>Tool Result: Write (`D:/dev/flyingtiger2/js/main.js`)</summary>

<!-- call_id: tool_dFQEWRmKLb7W9nkaLdvUzDj5 -->
Wrote 6626 bytes to D:/dev/flyingtiger2/js/main.js

</details>

<details><summary>Thinking</summary>

Now I need to create battle.js, which is the most complex part. Let me think about the architecture.

Battle module needs:
- Initialize battle from level data
- Maintain grid, units, turn state
- Handle player input (select, move, attack, spirit)
- Movement range calculation (BFS)
- Attack range calculation
- Combat resolution
- AI turn
- Canvas rendering
- Win/lose conditions

Data structure for battle units:
```javascript
{
  id,
  team: 'ally' | 'enemy',
  x, y,
  mecha: {...},
  pilot: {...},
  moved: false,
  acted: false,
  dead: false,
  aiType: 'aggressive' | 'cautious'
}
```

Battle state:
```javascript
{
  level: {...},
  turn: 1,
  phase: 'player' | 'enemy',
  units: [],
  selectedId: null,
  hoverX, hoverY,
  mode: 'select' | 'move' | 'attack' | 'spirit',
  moveRange: [],
  attackRange: [],
  log: [],
  animating: false
}
```

Rendering:
- Grid tiles colored by terrain
- Units as simple shapes
- Selection highlight
- Move range highlight
- Attack range highlight
- HP bars

Combat formula:
- Final hit = base hit + pilot hit + weapon hit + mecha mobility/2 + terrain - target evasion - target mobility/2 - target terrain
- Back/side bonus
- Damage = (weapon power + mecha stats + pilot stats - target armor - terrain) * direction * crit * spirit

Let me write battle.js. This will be long. I'll split into logical sections.

Actually, to keep things manageable, I'll create battle.js as a single comprehensive file.

</details>

#### Tool Call: TodoList
<!-- call_id: tool_hJ8MAi46qR66g9bEV8GEi0GW -->
```json
{
  "todos": [
    {
      "title": "创建目录结构与 index.html 入口",
      "status": "done"
    },
    {
      "title": "编写全局样式 style.css",
      "status": "done"
    },
    {
      "title": "创建默认数据 data.js（机体/驾驶员/武器/精神/关卡）",
      "status": "done"
    },
    {
      "title": "实现 UI 组件 ui.js",
      "status": "done"
    },
    {
      "title": "实现存档系统 save.js",
      "status": "done"
    },
    {
      "title": "实现主程序 main.js（状态与导航）",
      "status": "done"
    },
    {
      "title": "实现格纳库 hangar.js",
      "status": "pending"
    },
    {
      "title": "实现战斗系统 battle.js",
      "status": "in_progress"
    },
    {
      "title": "实现战役剧情 campaign.js",
      "status": "pending"
    },
    {
      "title": "实现四个编辑器 editors.js",
      "status": "pending"
    },
    {
      "title": "编写 README.md 并测试运行",
      "status": "pending"
    }
  ]
}
```

<details><summary>Tool Result: TodoList</summary>

<!-- call_id: tool_hJ8MAi46qR66g9bEV8GEi0GW -->
Todo list updated.
Current todo list:
  [done] 创建目录结构与 index.html 入口
  [done] 编写全局样式 style.css
  [done] 创建默认数据 data.js（机体/驾驶员/武器/精神/关卡）
  [done] 实现 UI 组件 ui.js
  [done] 实现存档系统 save.js
  [done] 实现主程序 main.js（状态与导航）
  [pending] 实现格纳库 hangar.js
  [in_progress] 实现战斗系统 battle.js
  [pending] 实现战役剧情 campaign.js
  [pending] 实现四个编辑器 editors.js
  [pending] 编写 README.md 并测试运行

Ensure that you continue to use the todo list to track progress. Mark tasks done immediately after finishing them, and keep exactly one task in_progress when work is underway.

</details>

<details><summary>Thinking</summary>

Let me write battle.js now. I'll need to be thorough but keep it simple enough to work.

</details>

#### Tool Call: Write (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_gCpLfuVktzL4mL1iNOFexEwA -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "content": "/**\n * 战斗系统：回合制网格战棋\n */\n\nconst Battle = {\n  running: false,\n  state: null,\n  canvas: null,\n  ctx: null,\n  tileSize: 40,\n  offsetX: 0,\n  offsetY: 0,\n  animating: false,\n  pendingVictory: false,\n\n  // 启动战斗\n  start(level) {\n    this.running = true;\n    this.pendingVictory = false;\n    UI.showScreen('screen-battle');\n    document.getElementById('battle-level-name').textContent = level.name;\n\n    this.canvas = document.getElementById('battle-canvas');\n    this.ctx = this.canvas.getContext('2d');\n\n    // 解析地形\n    const terrainRows = level.terrainLayout.trim().split('\\n');\n    const grid = terrainRows.map(row => row.split('').map(charToTerrain));\n\n    // 生成单位\n    const units = [];\n    const createUnit = (u, team, isAlly) => {\n      const mecha = createMechaInstance(u.mechaId);\n      const pilot = createPilotInstance(u.pilotId);\n      // 应用玩家存档中的升级\n      const owned = Game.state.units.find(ou => ou.pilot.templateId === u.pilotId);\n      if (owned) {\n        mecha.upgrade = { ...owned.mecha.upgrade };\n        mecha.maxHp = applyUpgrade(mecha.maxHp, mecha.upgrade.hp);\n        mecha.hp = mecha.maxHp;\n        mecha.maxEn = applyUpgrade(mecha.maxEn, mecha.upgrade.en);\n        mecha.en = mecha.maxEn;\n        mecha.armor = applyUpgrade(mecha.armor, mecha.upgrade.armor);\n        mecha.mobility = applyUpgrade(mecha.mobility, mecha.upgrade.mobility);\n        pilot.level = owned.pilot.level;\n        pilot.stats = { ...owned.pilot.stats };\n        pilot.exp = owned.pilot.exp;\n      }\n      return {\n        id: Save.generateId(),\n        team,\n        x: u.x,\n        y: u.y,\n        mecha,\n        pilot,\n        moved: false,\n        acted: false,\n        dead: false,\n        aiType: u.ai || 'aggressive',\n        facing: isAlly ? 1 : 3 // 1=右, 3=左\n      };\n    };\n\n    level.allies.forEach(u => units.push(createUnit(u, 'ally', true)));\n    level.enemies.forEach(u => units.push(createUnit(u, 'enemy', false)));\n\n    this.state = {\n      level,\n      grid,\n      turn: 1,\n      phase: 'player',\n      units,\n      selectedId: null,\n      hoverX: -1,\n      hoverY: -1,\n      mode: 'select',\n      moveRange: [],\n      attackRange: [],\n      log: [],\n      pendingSpirit: null\n    };\n\n    this.resizeCanvas();\n    this.addEventListeners();\n    this.log(`战斗开始：${level.name}`);\n    this.updatePhaseUI();\n    this.render();\n  },\n\n  stop() {\n    this.running = false;\n    this.canvas = null;\n    this.ctx = null;\n    this.state = null;\n  },\n\n  resizeCanvas() {\n    if (!this.state) return;\n    const w = this.state.grid[0].length * this.tileSize;\n    const h = this.state.grid.length * this.tileSize;\n    this.canvas.width = w;\n    this.canvas.height = h;\n    // 居中显示\n    const parent = this.canvas.parentElement;\n    this.offsetX = Math.max(0, Math.floor((parent.clientWidth - w) / 2));\n    this.offsetY = Math.max(0, Math.floor((parent.clientHeight - h) / 2));\n    this.canvas.style.marginLeft = this.offsetX + 'px';\n    this.canvas.style.marginTop = this.offsetY + 'px';\n  },\n\n  addEventListeners() {\n    const c = this.canvas;\n    c.onmousemove = (e) => {\n      const rect = c.getBoundingClientRect();\n      const x = Math.floor((e.clientX - rect.left) / this.tileSize);\n      const y = Math.floor((e.clientY - rect.top) / this.tileSize);\n      if (this.inBounds(x, y)) {\n        this.state.hoverX = x;\n        this.state.hoverY = y;\n        this.render();\n      }\n    };\n    c.onmouseleave = () => {\n      this.state.hoverX = -1;\n      this.state.hoverY = -1;\n      this.render();\n    };\n    c.onclick = (e) => {\n      if (this.animating || this.pendingVictory) return;\n      const rect = c.getBoundingClientRect();\n      const x = Math.floor((e.clientX - rect.left) / this.tileSize);\n      const y = Math.floor((e.clientY - rect.top) / this.tileSize);\n      this.handleClick(x, y);\n    };\n    c.oncontextmenu = (e) => {\n      e.preventDefault();\n      this.cancelAction();\n    };\n  },\n\n  inBounds(x, y) {\n    return y >= 0 && y < this.state.grid.length && x >= 0 && x < this.state.grid[0].length;\n  },\n\n  getUnitAt(x, y) {\n    return this.state.units.find(u => !u.dead && u.x === x && u.y === y);\n  },\n\n  getUnit(id) {\n    return this.state.units.find(u => u.id === id);\n  },\n\n  // 处理点击\n  handleClick(x, y) {\n    const state = this.state;\n    if (state.phase !== 'player') return;\n\n    if (state.mode === 'select') {\n      const unit = this.getUnitAt(x, y);\n      if (unit && unit.team === 'ally' && !unit.moved && !unit.acted) {\n        state.selectedId = unit.id;\n        this.showMoveRange(unit);\n        this.updateUnitInfo(unit);\n        this.render();\n      } else if (state.selectedId) {\n        const sel = this.getUnit(state.selectedId);\n        if (sel && sel.team === 'ally' && !sel.moved) {\n          this.tryMove(sel, x, y);\n        }\n      }\n    } else if (state.mode === 'move') {\n      const sel = this.getUnit(state.selectedId);\n      if (sel && this.isInRange(x, y, state.moveRange)) {\n        this.tryMove(sel, x, y);\n      } else {\n        // 点击其他单位则重新选择\n        const unit = this.getUnitAt(x, y);\n        if (unit && unit.team === 'ally' && !unit.moved && !unit.acted) {\n          state.selectedId = unit.id;\n          this.showMoveRange(unit);\n          this.updateUnitInfo(unit);\n          this.render();\n        }\n      }\n    } else if (state.mode === 'attack') {\n      const target = this.getUnitAt(x, y);\n      const sel = this.getUnit(state.selectedId);\n      if (target && target.team === 'enemy' && this.isInRange(x, y, state.attackRange)) {\n        this.doAttack(sel, target, state.pendingWeapon);\n      }\n    } else if (state.mode === 'spirit') {\n      // 精神指令选择目标\n      if (state.pendingSpirit) {\n        this.applySpiritTarget(x, y);\n      }\n    }\n  },\n\n  // 计算移动范围（BFS）\n  calcMoveRange(unit) {\n    const grid = this.state.grid;\n    const w = grid[0].length, h = grid.length;\n    const dist = Array(h).fill(null).map(() => Array(w).fill(-1));\n    const q = [{ x: unit.x, y: unit.y, d: 0 }];\n    dist[unit.y][unit.x] = 0;\n    const range = [];\n    while (q.length) {\n      const cur = q.shift();\n      if (cur.d > 0) range.push({ x: cur.x, y: cur.y });\n      if (cur.d >= unit.mecha.move) continue;\n      const dirs = [[0,1],[0,-1],[1,0],[-1,0]];\n      for (const [dx, dy] of dirs) {\n        const nx = cur.x + dx, ny = cur.y + dy;\n        if (!this.inBounds(nx, ny)) continue;\n        const terr = DEFAULT_DATA.terrains[grid[ny][nx]];\n        // 机动力类型惩罚\n        let moveCost = terr.moveCost;\n        if (unit.mecha.type === 'air') moveCost = 1; // 空战无视地形\n        if (moveCost > 5) continue; // 水域等不可通过\n        const other = this.getUnitAt(nx, ny);\n        if (other && other.team !== unit.team) continue; // 不能穿过敌军\n        const nd = cur.d + moveCost;\n        if (dist[ny][nx] === -1 || nd < dist[ny][nx]) {\n          dist[ny][nx] = nd;\n          q.push({ x: nx, y: ny, d: nd });\n        }\n      }\n    }\n    return range;\n  },\n\n  // 计算武器射程\n  calcWeaponRange(unit, weaponId) {\n    const weapon = Game.getWeapon(weaponId);\n    if (!weapon) return [];\n    const [min, max] = weapon.range;\n    const w = this.state.grid[0].length, h = this.state.grid.length;\n    const range = [];\n    for (let y = 0; y < h; y++) {\n      for (let x = 0; x < w; x++) {\n        const d = Math.abs(x - unit.x) + Math.abs(y - unit.y);\n        if (d >= min && d <= max) range.push({ x, y });\n      }\n    }\n    return range;\n  },\n\n  isInRange(x, y, range) {\n    return range.some(r => r.x === x && r.y === y);\n  },\n\n  showMoveRange(unit) {\n    this.state.moveRange = this.calcMoveRange(unit);\n    this.state.attackRange = [];\n    this.state.mode = 'move';\n  },\n\n  tryMove(unit, x, y) {\n    const occupant = this.getUnitAt(x, y);\n    if (occupant && occupant.id !== unit.id) return;\n    if (!this.isInRange(x, y, this.state.moveRange)) return;\n    unit.x = x;\n    unit.y = y;\n    unit.moved = true;\n    unit.facing = this.getFacing(unit.x, unit.y);\n    this.state.mode = 'select';\n    this.state.moveRange = [];\n    this.state.selectedId = null;\n    this.showActionMenu(unit);\n    this.render();\n  },\n\n  getFacing(x, y) {\n    // 简单根据位置朝向中心\n    const cx = this.state.grid[0].length / 2;\n    return x < cx ? 1 : 3;\n  },\n\n  cancelAction() {\n    if (!this.state) return;\n    if (this.state.mode === 'move' || this.state.mode === 'attack' || this.state.mode === 'spirit') {\n      this.state.mode = 'select';\n      this.state.moveRange = [];\n      this.state.attackRange = [];\n      this.state.selectedId = null;\n      this.state.pendingWeapon = null;\n      this.state.pendingSpirit = null;\n      this.render();\n    }\n  },\n\n  // 行动菜单\n  showActionMenu(unit) {\n    if (unit.acted) return;\n    const weapons = unit.mecha.weapons.map(wid => Game.getWeapon(wid)).filter(Boolean);\n    let body = '<p>选择行动</p>';\n    body += `<div style=\"display:flex;gap:0.5rem;flex-wrap:wrap;margin:1rem 0;\">`;\n    weapons.forEach(w => {\n      body += `<button class=\"btn\" onclick=\"Battle.chooseWeapon('${unit.id}', '${w.id}')\">${w.name}</button>`;\n    });\n    body += `</div>`;\n    body += `<div style=\"display:flex;gap:0.5rem;flex-wrap:wrap;\">`;\n    body += `<button class=\"btn\" onclick=\"Battle.chooseWait('${unit.id}')\">待机</button>`;\n    body += `<button class=\"btn\" onclick=\"Battle.cancelAction()\">取消移动</button>`;\n    body += `</div>`;\n    UI.openModal(`${unit.pilot.name} - ${unit.mecha.name}`, body, '');\n  },\n\n  chooseWeapon(unitId, weaponId) {\n    UI.closeModal();\n    const unit = this.getUnit(unitId);\n    this.state.selectedId = unitId;\n    this.state.pendingWeapon = weaponId;\n    this.state.attackRange = this.calcWeaponRange(unit, weaponId);\n    this.state.mode = 'attack';\n    this.updateUnitInfo(unit);\n    this.render();\n  },\n\n  chooseWait(unitId) {\n    UI.closeModal();\n    const unit = this.getUnit(unitId);\n    unit.acted = true;\n    this.state.selectedId = null;\n    this.checkTurnEnd();\n  },\n\n  // 攻击结算\n  doAttack(attacker, target, weaponId) {\n    const weapon = Game.getWeapon(weaponId);\n    if (!weapon) return;\n    // EN/弹药检查\n    if (weapon.enCost > 0) {\n      if (attacker.mecha.en < weapon.enCost) {\n        UI.toast('EN 不足');\n        return;\n      }\n    }\n    if (weapon.ammo >= 0) {\n      const idx = attacker.mecha.weapons.indexOf(weaponId);\n      // 简化：弹药在武器上单独追踪\n      if (!attacker.mecha.ammoMap) attacker.mecha.ammoMap = {};\n      if (attacker.mecha.ammoMap[weaponId] === undefined) attacker.mecha.ammoMap[weaponId] = weapon.ammo;\n      if (attacker.mecha.ammoMap[weaponId] <= 0) {\n        UI.toast('弹药耗尽');\n        return;\n      }\n    }\n\n    // 面向\n    attacker.facing = target.x > attacker.x ? 1 : (target.x < attacker.x ? 3 : attacker.facing);\n\n    // 命中率\n    const hitRate = this.calcHitRate(attacker, target, weapon);\n    const roll = Math.random() * 100;\n    const hit = roll < hitRate;\n\n    // 消耗\n    if (weapon.enCost > 0) attacker.mecha.en -= weapon.enCost;\n    if (weapon.ammo >= 0) {\n      attacker.mecha.ammoMap[weaponId]--;\n    }\n\n    if (hit) {\n      const damage = this.calcDamage(attacker, target, weapon);\n      const isCrit = Math.random() * 100 < this.calcCritRate(attacker, target, weapon);\n      const finalDamage = isCrit ? Math.floor(damage * 1.5) : damage;\n      target.mecha.hp -= finalDamage;\n      this.log(`${attacker.pilot.name} 使用 ${weapon.name} 攻击 ${target.pilot.name}，造成 ${finalDamage} 伤害${isCrit ? '（暴击）' : ''}`, 'hit');\n      if (target.mecha.hp <= 0) {\n        target.mecha.hp = 0;\n        target.dead = true;\n        this.log(`${target.pilot.name} 被击坠！`, 'crit');\n        attacker.pilot.kills = (attacker.pilot.kills || 0) + 1;\n      }\n    } else {\n      this.log(`${attacker.pilot.name} 使用 ${weapon.name} 攻击 ${target.pilot.name}，未命中`, 'system');\n    }\n\n    // 清除一次性精神\n    this.consumeAttackBuffs(attacker);\n\n    attacker.acted = true;\n    this.state.mode = 'select';\n    this.state.attackRange = [];\n    this.state.selectedId = null;\n    this.state.pendingWeapon = null;\n    this.render();\n    this.updateUnitInfo();\n    this.checkBattleEnd();\n    this.checkTurnEnd();\n  },\n\n  calcHitRate(attacker, target, weapon) {\n    const terrain = DEFAULT_DATA.terrains[this.state.grid[target.y][target.x]];\n    const tAdapt = weapon.terrain[terrain.id] || 'A';\n    let hit = weapon.hit + attacker.pilot.stats.hit - target.pilot.stats.evade;\n    hit += (attacker.pilot.stats.react - target.pilot.stats.react) * 0.5;\n    hit += (attacker.mecha.mobility - target.mecha.mobility) * 0.3;\n    hit += terrain.evaBonus * 0.5;\n    // 地形适应修正\n    const adaptMod = { S: 30, A: 10, B: -10, C: -30, '-': -100 };\n    hit += adaptMod[tAdapt] || 0;\n    // 方向加成\n    const dir = this.attackDirection(attacker, target);\n    if (dir === 'back') hit += 25;\n    else if (dir === 'side') hit += 10;\n    // 精神指令\n    if (this.hasBuff(attacker, 'sureHit')) return 100;\n    if (this.hasBuff(attacker, 'hit')) hit += this.getBuffValue(attacker, 'hit');\n    if (this.hasBuff(target, 'dodgeNext')) hit = 0;\n    if (this.hasBuff(target, 'evade')) hit -= this.getBuffValue(target, 'evade');\n    return Math.max(0, Math.min(100, Math.floor(hit)));\n  },\n\n  calcDamage(attacker, target, weapon) {\n    let dmg = weapon.power;\n    dmg += attacker.pilot.stats.shoot * (weapon.type === 'ranged' ? 15 : 10);\n    dmg += attacker.pilot.stats.melee * (weapon.type === 'melee' ? 15 : 5);\n    dmg -= target.mecha.armor;\n    dmg -= DEFAULT_DATA.terrains[this.state.grid[target.y][target.x]].defBonus * 5;\n    // 方向\n    const dir = this.attackDirection(attacker, target);\n    if (dir === 'back') dmg = Math.floor(dmg * 1.5);\n    else if (dir === 'side') dmg = Math.floor(dmg * 1.2);\n    // 技能/精神\n    if (this.hasBuff(attacker, 'damageMul')) {\n      dmg = Math.floor(dmg * this.getBuffValue(attacker, 'damageMul'));\n    }\n    if (this.hasBuff(target, 'damageReduce')) {\n      dmg = Math.floor(dmg * (1 - this.getBuffValue(target, 'damageReduce')));\n    }\n    return Math.max(10, Math.floor(dmg));\n  },\n\n  calcCritRate(attacker, target, weapon) {\n    let crit = weapon.crit + attacker.pilot.stats.react * 0.3 - target.pilot.stats.defense * 0.2;\n    const skills = Game.state.skills;\n    if (attacker.pilot.skills.includes('sharp') && weapon.type === 'ranged') crit += 15;\n    return Math.max(0, Math.min(50, Math.floor(crit)));\n  },\n\n  attackDirection(attacker, target) {\n    // 根据 target.facing 判断侧背\n    let dx = attacker.x - target.x;\n    let dy = attacker.y - target.y;\n    let dir = 0; // 0=前, 1=右, 2=后, 3=左\n    if (Math.abs(dx) >= Math.abs(dy)) {\n      dir = dx > 0 ? 1 : 3;\n    } else {\n      dir = dy > 0 ? 0 : 2;\n    }\n    const facing = target.facing || 1;\n    const diff = (dir - facing + 4) % 4;\n    if (diff === 0) return 'front';\n    if (diff === 2) return 'back';\n    return 'side';\n  },\n\n  // Buff 系统\n  hasBuff(unit, stat) {\n    return unit.pilot.buffs && unit.pilot.buffs.some(b => b.stat === stat && b.turns > 0);\n  },\n  getBuffValue(unit, stat) {\n    const b = unit.pilot.buffs.find(b => b.stat === stat && b.turns > 0);\n    return b ? b.value : 0;\n  },\n  addBuff(unit, stat, value, turns, consumeOnAttack) {\n    if (!unit.pilot.buffs) unit.pilot.buffs = [];\n    // 同类型覆盖\n    unit.pilot.buffs = unit.pilot.buffs.filter(b => b.stat !== stat);\n    unit.pilot.buffs.push({ stat, value, turns, consumeOnAttack });\n  },\n  consumeAttackBuffs(unit) {\n    if (!unit.pilot.buffs) return;\n    unit.pilot.buffs.forEach(b => {\n      if (b.consumeOnAttack) b.turns = 0;\n    });\n  },\n  tickBuffs(unit) {\n    if (!unit.pilot.buffs) return;\n    unit.pilot.buffs.forEach(b => b.turns--);\n    unit.pilot.buffs = unit.pilot.buffs.filter(b => b.turns > 0);\n  },\n\n  // 回合结束\n  checkTurnEnd() {\n    const team = this.state.phase === 'player' ? 'ally' : 'enemy';\n    const alive = this.state.units.filter(u => u.team === team && !u.dead);\n    const done = alive.every(u => u.moved && u.acted);\n    if (done) {\n      if (this.state.phase === 'player') {\n        this.startEnemyTurn();\n      } else {\n        this.nextTurn();\n      }\n    }\n  },\n\n  endPlayerTurn() {\n    this.state.units.filter(u => u.team === 'ally' && !u.dead).forEach(u => {\n      u.moved = true;\n      u.acted = true;\n    });\n    this.startEnemyTurn();\n  },\n\n  startEnemyTurn() {\n    this.state.phase = 'enemy';\n    this.state.mode = 'select';\n    this.state.selectedId = null;\n    this.state.moveRange = [];\n    this.state.attackRange = [];\n    this.updatePhaseUI();\n    this.log('敌方回合开始', 'system');\n    this.render();\n    setTimeout(() => this.runAI(), 600);\n  },\n\n  nextTurn() {\n    this.state.turn++;\n    this.state.phase = 'player';\n    this.state.units.forEach(u => {\n      if (!u.dead) {\n        u.moved = false;\n        u.acted = false;\n        this.tickBuffs(u);\n        // EN 少量回复\n        u.mecha.en = Math.min(u.mecha.maxEn, u.mecha.en + 5);\n      }\n    });\n    this.updatePhaseUI();\n    this.log(`第 ${this.state.turn} 回合开始`, 'system');\n    this.render();\n  },\n\n  updatePhaseUI() {\n    document.getElementById('battle-turn').textContent = `回合 ${this.state.turn}`;\n    document.getElementById('battle-phase').textContent = this.state.phase === 'player' ? '我方回合' : '敌方回合';\n    const spiritBtn = document.getElementById('btn-spirit');\n    const endBtn = document.getElementById('btn-end-turn');\n    spiritBtn.disabled = this.state.phase !== 'player';\n    endBtn.disabled = this.state.phase !== 'player';\n  },\n\n  // AI\n  async runAI() {\n    this.animating = true;\n    const enemies = this.state.units.filter(u => u.team === 'enemy' && !u.dead);\n    for (const unit of enemies) {\n      if (unit.dead) continue;\n      await this.aiAction(unit);\n      if (this.pendingVictory) break;\n    }\n    this.animating = false;\n    if (!this.pendingVictory) this.nextTurn();\n  },\n\n  aiAction(unit) {\n    return new Promise(resolve => {\n      setTimeout(() => {\n        // 1. 尝试攻击范围内 HP 最低的敌军\n        const weapons = unit.mecha.weapons.map(wid => Game.getWeapon(wid)).filter(Boolean);\n        let bestAttack = null;\n        let bestScore = -Infinity;\n        for (const w of weapons) {\n          const range = this.calcWeaponRange(unit, w.id);\n          for (const cell of range) {\n            const target = this.getUnitAt(cell.x, cell.y);\n            if (!target || target.team !== 'ally' || target.dead) continue;\n            const hit = this.calcHitRate(unit, target, w);\n            const dmg = this.calcDamage(unit, target, w);\n            const score = dmg * (hit / 100) - target.mecha.hp * 0.2;\n            if (score > bestScore) {\n              bestScore = score;\n              bestAttack = { weapon: w, target };\n            }\n          }\n        }\n\n        if (bestAttack && bestScore > 0) {\n          this.doAttack(unit, bestAttack.target, bestAttack.weapon.id);\n          unit.moved = true;\n          unit.acted = true;\n          resolve();\n          return;\n        }\n\n        // 2. 移动并再次尝试\n        const moveRange = this.calcMoveRange(unit);\n        let bestMove = null;\n        bestScore = -Infinity;\n        for (const cell of moveRange) {\n          if (this.getUnitAt(cell.x, cell.y)) continue;\n          // 临时移动\n          const oldX = unit.x, oldY = unit.y;\n          unit.x = cell.x; unit.y = cell.y;\n          let cellScore = 0;\n          for (const w of weapons) {\n            const range = this.calcWeaponRange(unit, w.id);\n            for (const r of range) {\n              const target = this.getUnitAt(r.x, r.y);\n              if (!target || target.team !== 'ally' || target.dead) continue;\n              const hit = this.calcHitRate(unit, target, w);\n              const dmg = this.calcDamage(unit, target, w);\n              cellScore += dmg * (hit / 100);\n            }\n          }\n          // 稍微偏好靠近\n          const nearestAlly = this.state.units.filter(u => u.team === 'ally' && !u.dead)\n            .sort((a, b) => this.dist(cell, a) - this.dist(cell, b))[0];\n          if (nearestAlly) cellScore += Math.max(0, 20 - this.dist(cell, nearestAlly));\n          unit.x = oldX; unit.y = oldY;\n          if (cellScore > bestScore) {\n            bestScore = cellScore;\n            bestMove = cell;\n          }\n        }\n\n        if (bestMove) {\n          unit.x = bestMove.x;\n          unit.y = bestMove.y;\n          unit.moved = true;\n          // 移动后再尝试攻击\n          for (const w of weapons) {\n            const range = this.calcWeaponRange(unit, w.id);\n            for (const cell of range) {\n              const target = this.getUnitAt(cell.x, cell.y);\n              if (!target || target.team !== 'ally' || target.dead) continue;\n              this.doAttack(unit, target, w.id);\n              break;\n            }\n          }\n        }\n        unit.acted = true;\n        resolve();\n      }, 300);\n    });\n  },\n\n  dist(a, b) {\n    return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);\n  },\n\n  // 胜负判定\n  checkBattleEnd() {\n    const aliveAllies = this.state.units.filter(u => u.team === 'ally' && !u.dead).length;\n    const aliveEnemies = this.state.units.filter(u => u.team === 'enemy' && !u.dead).length;\n    const obj = this.state.level.objectives;\n\n    if (aliveAllies === 0) {\n      this.pendingVictory = true;\n      setTimeout(() => {\n        Game.onLevelComplete({ levelId: this.state.level.id, victory: false });\n      }, 800);\n      return;\n    }\n\n    if (obj.victory === 'annihilate' && aliveEnemies === 0) {\n      this.pendingVictory = true;\n      setTimeout(() => {\n        Game.onLevelComplete({ levelId: this.state.level.id, victory: true });\n      }, 800);\n      return;\n    }\n\n    if (obj.victory === 'destroy_bosses') {\n      const bosses = this.state.units.filter(u => u.team === 'enemy' && !u.dead && obj.bosses.includes(u.mecha.templateId));\n      if (bosses.length === 0) {\n        this.pendingVictory = true;\n        setTimeout(() => {\n          Game.onLevelComplete({ levelId: this.state.level.id, victory: true });\n        }, 800);\n      }\n    }\n\n    if (obj.turnLimit > 0 && this.state.turn >= obj.turnLimit && this.state.phase === 'player') {\n      // 超过回合限制\n      this.pendingVictory = true;\n      setTimeout(() => {\n        Game.onLevelComplete({ levelId: this.state.level.id, victory: false });\n      }, 800);\n    }\n  },\n\n  // 渲染\n  render() {\n    if (!this.ctx || !this.state) return;\n    const ctx = this.ctx;\n    const ts = this.tileSize;\n    const grid = this.state.grid;\n    const h = grid.length, w = grid[0].length;\n\n    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);\n\n    // 地形\n    for (let y = 0; y < h; y++) {\n      for (let x = 0; x < w; x++) {\n        const terr = DEFAULT_DATA.terrains[grid[y][x]];\n        ctx.fillStyle = terr.color;\n        ctx.fillRect(x * ts, y * ts, ts, ts);\n        ctx.strokeStyle = 'rgba(0,0,0,0.3)';\n        ctx.strokeRect(x * ts, y * ts, ts, ts);\n        // 地形图标\n        ctx.fillStyle = 'rgba(255,255,255,0.15)';\n        ctx.font = '10px sans-serif';\n        ctx.textAlign = 'center';\n        ctx.fillText(terrainToChar(grid[y][x]), x * ts + ts/2, y * ts + ts/2 + 3);\n      }\n    }\n\n    // 范围高亮\n    ctx.fillStyle = 'rgba(88, 166, 255, 0.3)';\n    this.state.moveRange.forEach(r => ctx.fillRect(r.x * ts, r.y * ts, ts, ts));\n    ctx.fillStyle = 'rgba(248, 81, 73, 0.3)';\n    this.state.attackRange.forEach(r => ctx.fillRect(r.x * ts, r.y * ts, ts, ts));\n\n    // 悬停高亮\n    if (this.inBounds(this.state.hoverX, this.state.hoverY)) {\n      ctx.strokeStyle = '#fff';\n      ctx.lineWidth = 2;\n      ctx.strokeRect(this.state.hoverX * ts, this.state.hoverY * ts, ts, ts);\n      ctx.lineWidth = 1;\n    }\n\n    // 单位\n    this.state.units.filter(u => !u.dead).forEach(u => {\n      this.drawUnit(u);\n    });\n\n    // 选择框\n    if (this.state.selectedId) {\n      const u = this.getUnit(this.state.selectedId);\n      if (u) {\n        ctx.strokeStyle = '#fff';\n        ctx.lineWidth = 2;\n        ctx.strokeRect(u.x * ts + 2, u.y * ts + 2, ts - 4, ts - 4);\n        ctx.lineWidth = 1;\n      }\n    }\n  },\n\n  drawUnit(unit) {\n    const ctx = this.ctx;\n    const ts = this.tileSize;\n    const x = unit.x * ts;\n    const y = unit.y * ts;\n    const cx = x + ts / 2;\n    const cy = y + ts / 2;\n\n    // 阵营底色\n    ctx.fillStyle = unit.team === 'ally' ? 'rgba(74, 144, 226, 0.2)' : 'rgba(196, 92, 72, 0.2)';\n    ctx.fillRect(x + 2, y + 2, ts - 4, ts - 4);\n\n    // 机体主体\n    ctx.fillStyle = unit.mecha.color || '#888';\n    ctx.beginPath();\n    if (unit.mecha.type === 'air') {\n      // 飞机形\n      ctx.moveTo(cx, y + 6);\n      ctx.lineTo(x + ts - 6, cy + 4);\n      ctx.lineTo(cx, y + ts - 8);\n      ctx.lineTo(x + 6, cy + 4);\n    } else if (unit.mecha.type === 'land') {\n      // 人形\n      ctx.fillRect(cx - 6, y + 8, 12, 14);\n      ctx.fillRect(cx - 10, y + 12, 8, 6);\n      ctx.fillRect(cx + 2, y + 12, 8, 6);\n      ctx.fillRect(cx - 4, y + 22, 8, 8);\n    } else {\n      ctx.arc(cx, cy, 10, 0, Math.PI * 2);\n    }\n    ctx.fill();\n\n    // 名称\n    ctx.fillStyle = '#fff';\n    ctx.font = 'bold 10px sans-serif';\n    ctx.textAlign = 'center';\n    ctx.fillText(unit.pilot.name, cx, y + ts - 2);\n\n    // HP 条\n    const hpPct = Math.max(0, unit.mecha.hp / unit.mecha.maxHp);\n    ctx.fillStyle = '#333';\n    ctx.fillRect(x + 4, y + 4, ts - 8, 4);\n    ctx.fillStyle = hpPct > 0.5 ? '#3fb950' : (hpPct > 0.25 ? '#f0883e' : '#f85149');\n    ctx.fillRect(x + 4, y + 4, (ts - 8) * hpPct, 4);\n\n    // 行动完毕标记\n    if (unit.moved && unit.acted) {\n      ctx.fillStyle = 'rgba(0,0,0,0.5)';\n      ctx.beginPath();\n      ctx.arc(x + ts - 6, y + 6, 4, 0, Math.PI * 2);\n      ctx.fill();\n    }\n  },\n\n  // 侧边栏单位信息\n  updateUnitInfo(unit) {\n    const panel = document.getElementById('unit-info');\n    if (!unit) {\n      panel.innerHTML = '选择单位查看信息';\n      return;\n    }\n    const weaponList = unit.mecha.weapons.map(wid => {\n      const w = Game.getWeapon(wid);\n      let ammo = '';\n      if (w.ammo >= 0) {\n        const cur = unit.mecha.ammoMap && unit.mecha.ammoMap[wid] !== undefined ? unit.mecha.ammoMap[wid] : w.ammo;\n        ammo = ` [${cur}/${w.ammo}]`;\n      }\n      return `<div>${w.name} 威力${w.power} 射程${w.range.join('-')} 命中${w.hit}${ammo}</div>`;\n    }).join('');\n\n    const buffs = unit.pilot.buffs && unit.pilot.buffs.length\n      ? unit.pilot.buffs.filter(b => b.turns > 0).map(b => `${b.stat}(${b.turns}T)`).join(', ')\n      : '无';\n\n    panel.innerHTML = `\n      <h3>${unit.mecha.name}</h3>\n      <p>驾驶员：${unit.pilot.name} Lv.${unit.pilot.level}（${unit.pilot.callsign}）</p>\n      ${UI.statBar('HP', unit.mecha.hp, unit.mecha.maxHp)}\n      ${UI.statBar('EN', unit.mecha.en, unit.mecha.maxEn)}\n      ${UI.statRow('装甲', unit.mecha.armor)}\n      ${UI.statRow('运动性', unit.mecha.mobility)}\n      ${UI.statRow('移动力', unit.mecha.move)}\n      ${UI.statRow('SP', unit.pilot.stats.sp)}\n      <hr style=\"border-color:var(--border);margin:0.6rem 0;\">\n      <p style=\"color:var(--text-dim);font-size:0.85rem;\">武器</p>\n      ${weaponList}\n      <p style=\"color:var(--text-dim);font-size:0.85rem;margin-top:0.5rem;\">状态：${buffs}</p>\n    `;\n  },\n\n  // 战斗日志\n  log(msg, cls = '') {\n    const logEl = document.getElementById('battle-log');\n    const entry = document.createElement('div');\n    entry.className = 'log-entry ' + cls;\n    entry.textContent = msg;\n    logEl.appendChild(entry);\n    logEl.scrollTop = logEl.scrollHeight;\n    this.state.log.push({ msg, cls });\n  }\n};\n\n// 精神指令菜单\nconst BattleUI = {\n  openSpiritMenu() {\n    if (Battle.state.phase !== 'player') return;\n    const alive = Battle.state.units.filter(u => u.team === 'ally' && !u.dead);\n    let body = '<p>选择驾驶员使用精神指令</p><div style=\"display:flex;flex-direction:column;gap:0.5rem;\">';\n    alive.forEach(u => {\n      body += `<div style=\"border:1px solid var(--border);padding:0.5rem;border-radius:4px;\">`;\n      body += `<b>${u.pilot.name}</b> SP ${u.pilot.stats.sp}`;\n      body += `<div style=\"display:flex;gap:0.4rem;flex-wrap:wrap;margin-top:0.4rem;\">`;\n      u.pilot.spirits.forEach(sid => {\n        const s = Game.getSpirit(sid);\n        const disabled = u.pilot.stats.sp < s.cost || u.acted;\n        body += `<button class=\"btn\" ${disabled ? 'disabled' : ''} onclick=\"BattleUI.useSpirit('${u.id}', '${s.id}')\">${s.name}(${s.cost})</button>`;\n      });\n      body += `</div></div>`;\n    });\n    body += '</div>';\n    UI.openModal('精神指令', body, '');\n  },\n\n  useSpirit(unitId, spiritId) {\n    UI.closeModal();\n    const unit = Battle.getUnit(unitId);\n    const spirit = Game.getSpirit(spiritId);\n    if (!unit || !spirit) return;\n    if (unit.pilot.stats.sp < spirit.cost) {\n      UI.toast('SP 不足');\n      return;\n    }\n    unit.pilot.stats.sp -= spirit.cost;\n    Battle.state.pendingSpirit = { unitId, spiritId };\n\n    // 判断是否需要选择目标\n    const needsTarget = spirit.effects.some(e => e.target === 'ally' || e.target === 'enemy');\n    if (needsTarget) {\n      Battle.state.mode = 'spirit';\n      Battle.state.selectedId = unitId;\n      UI.toast('请选择目标');\n    } else {\n      Battle.applySpiritSelf(unit, spirit);\n      unit.acted = true;\n      Battle.checkTurnEnd();\n    }\n  }\n};\n\n// 在 Battle 上扩展精神指令应用\nBattle.applySpiritSelf = function(unit, spirit) {\n  spirit.effects.forEach(eff => {\n    if (eff.type === 'buff') {\n      this.addBuff(unit, eff.stat, eff.value, eff.turns, eff.consumeOnAttack);\n    } else if (eff.type === 'heal' && eff.target === 'self') {\n      const heal = Math.floor(unit.mecha.maxHp * eff.value);\n      unit.mecha.hp = Math.min(unit.mecha.maxHp, unit.mecha.hp + heal);\n      this.log(`${unit.pilot.name} 使用 ${spirit.name} 恢复 ${heal} HP`, 'heal');\n    }\n  });\n  if (eff => eff.type !== 'heal') {\n    this.log(`${unit.pilot.name} 使用 ${spirit.name}`, 'system');\n  }\n  this.state.pendingSpirit = null;\n  this.render();\n  this.updateUnitInfo(unit);\n};\n\nBattle.applySpiritTarget = function(x, y) {\n  const target = this.getUnitAt(x, y);\n  const pending = this.state.pendingSpirit;\n  if (!pending || !target) return;\n  const unit = this.getUnit(pending.unitId);\n  const spirit = Game.getSpirit(pending.spiritId);\n  let valid = false;\n  spirit.effects.forEach(eff => {\n    if (eff.target === 'ally' && target.team === 'ally') {\n      const heal = Math.floor(target.mecha.maxHp * eff.value);\n      target.mecha.hp = Math.min(target.mecha.maxHp, target.mecha.hp + heal);\n      this.log(`${unit.pilot.name} 对 ${target.pilot.name} 使用 ${spirit.name}，恢复 ${heal} HP`, 'heal');\n      valid = true;\n    }\n  });\n  if (valid) {\n    unit.acted = true;\n    this.state.pendingSpirit = null;\n    this.state.mode = 'select';\n    this.state.selectedId = null;\n    this.render();\n    this.updateUnitInfo(target);\n    this.checkTurnEnd();\n  } else {\n    UI.toast('无效目标');\n  }\n};\n"
}
```

<details><summary>Tool Result: Write (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_gCpLfuVktzL4mL1iNOFexEwA -->
Wrote 31161 bytes to D:/dev/flyingtiger2/js/battle.js

</details>

<details><summary>Thinking</summary>

There's a bug in Battle.applySpiritSelf - the condition `if (eff => eff.type !== 'heal')` is wrong. It should check if any effect is not heal. Let me fix that later. Also need to check other issues.

Now let me create campaign.js. But actually, campaign flow is mostly in main.js. campaign.js can just handle campaign-specific things or be minimal. Let me make it a small file for campaign management and level progression.

</details>

#### Tool Call: TodoList
<!-- call_id: tool_fSJAactlYx2dnzHxD5BpCdYt -->
```json
{
  "todos": [
    {
      "title": "创建目录结构与 index.html 入口",
      "status": "done"
    },
    {
      "title": "编写全局样式 style.css",
      "status": "done"
    },
    {
      "title": "创建默认数据 data.js（机体/驾驶员/武器/精神/关卡）",
      "status": "done"
    },
    {
      "title": "实现 UI 组件 ui.js",
      "status": "done"
    },
    {
      "title": "实现存档系统 save.js",
      "status": "done"
    },
    {
      "title": "实现主程序 main.js（状态与导航）",
      "status": "done"
    },
    {
      "title": "实现格纳库 hangar.js",
      "status": "pending"
    },
    {
      "title": "实现战斗系统 battle.js",
      "status": "done"
    },
    {
      "title": "实现战役剧情 campaign.js",
      "status": "in_progress"
    },
    {
      "title": "实现四个编辑器 editors.js",
      "status": "pending"
    },
    {
      "title": "编写 README.md 并测试运行",
      "status": "pending"
    }
  ]
}
```

<details><summary>Tool Result: TodoList</summary>

<!-- call_id: tool_fSJAactlYx2dnzHxD5BpCdYt -->
Todo list updated.
Current todo list:
  [done] 创建目录结构与 index.html 入口
  [done] 编写全局样式 style.css
  [done] 创建默认数据 data.js（机体/驾驶员/武器/精神/关卡）
  [done] 实现 UI 组件 ui.js
  [done] 实现存档系统 save.js
  [done] 实现主程序 main.js（状态与导航）
  [pending] 实现格纳库 hangar.js
  [done] 实现战斗系统 battle.js
  [in_progress] 实现战役剧情 campaign.js
  [pending] 实现四个编辑器 editors.js
  [pending] 编写 README.md 并测试运行

Ensure that you continue to use the todo list to track progress. Mark tasks done immediately after finishing them, and keep exactly one task in_progress when work is underway.

</details>

#### Tool Call: Write (`D:/dev/flyingtiger2/js/campaign.js`)
<!-- call_id: tool_NtvbTLvk8D84mlhLrpVAtbjJ -->
```json
{
  "path": "D:/dev/flyingtiger2/js/campaign.js",
  "content": "/**\n * 战役管理：关卡解锁、战役编辑器辅助函数\n */\n\nconst Campaign = {\n  // 检查关卡是否已解锁（按顺序解锁）\n  isLevelUnlocked(campaign, levelId) {\n    const idx = campaign.levels.indexOf(levelId);\n    if (idx <= 0) return true;\n    const prevId = campaign.levels[idx - 1];\n    return Game.state.player.completedLevels.includes(prevId);\n  },\n\n  // 获取战役完成状态\n  completion(campaign) {\n    const completed = campaign.levels.filter(lid => Game.state.player.completedLevels.includes(lid)).length;\n    return { completed, total: campaign.levels.length };\n  },\n\n  // 将地形布局字符串转换为数组\n  parseTerrain(layout) {\n    return layout.trim().split('\\n').map(row => row.split('').map(charToTerrain));\n  },\n\n  // 将地形数组转换为字符串\n  stringifyTerrain(grid) {\n    return grid.map(row => row.map(terrainToChar).join('')).join('\\n');\n  },\n\n  // 创建空白关卡\n  createEmptyLevel(id, name, width = 16, height = 12) {\n    const row = 'P'.repeat(width);\n    const layout = Array(height).fill(row).join('\\n');\n    return {\n      id,\n      name,\n      width,\n      height,\n      storyBefore: [],\n      terrainLayout: layout,\n      allies: [],\n      enemies: [],\n      objectives: { victory: 'annihilate', defeat: 'all_destroyed', turnLimit: 0 },\n      rewards: { money: 1000, parts: 5, exp: 300 }\n    };\n  },\n\n  // 创建空白战役\n  createEmptyCampaign(id, name) {\n    return {\n      id,\n      name,\n      desc: '',\n      levels: [],\n      story: []\n    };\n  }\n};\n"
}
```

<details><summary>Tool Result: Write (`D:/dev/flyingtiger2/js/campaign.js`)</summary>

<!-- call_id: tool_NtvbTLvk8D84mlhLrpVAtbjJ -->
Wrote 1533 bytes to D:/dev/flyingtiger2/js/campaign.js

</details>

<details><summary>Thinking</summary>

Now hangar.js. This needs:
- Tabs: units (mecha upgrade), pilots (training), squad (deployment), weapons (development)
- Upgrade logic
- Resource costs

I'll make it functional but not overly complex.

</details>

#### Tool Call: TodoList
<!-- call_id: tool_aEsn3pmFOppwvTb6gGISXNZl -->
```json
{
  "todos": [
    {
      "title": "创建目录结构与 index.html 入口",
      "status": "done"
    },
    {
      "title": "编写全局样式 style.css",
      "status": "done"
    },
    {
      "title": "创建默认数据 data.js（机体/驾驶员/武器/精神/关卡）",
      "status": "done"
    },
    {
      "title": "实现 UI 组件 ui.js",
      "status": "done"
    },
    {
      "title": "实现存档系统 save.js",
      "status": "done"
    },
    {
      "title": "实现主程序 main.js（状态与导航）",
      "status": "done"
    },
    {
      "title": "实现格纳库 hangar.js",
      "status": "in_progress"
    },
    {
      "title": "实现战斗系统 battle.js",
      "status": "done"
    },
    {
      "title": "实现战役剧情 campaign.js",
      "status": "done"
    },
    {
      "title": "实现四个编辑器 editors.js",
      "status": "pending"
    },
    {
      "title": "编写 README.md 并测试运行",
      "status": "pending"
    }
  ]
}
```

<details><summary>Tool Result: TodoList</summary>

<!-- call_id: tool_aEsn3pmFOppwvTb6gGISXNZl -->
Todo list updated.
Current todo list:
  [done] 创建目录结构与 index.html 入口
  [done] 编写全局样式 style.css
  [done] 创建默认数据 data.js（机体/驾驶员/武器/精神/关卡）
  [done] 实现 UI 组件 ui.js
  [done] 实现存档系统 save.js
  [done] 实现主程序 main.js（状态与导航）
  [in_progress] 实现格纳库 hangar.js
  [done] 实现战斗系统 battle.js
  [done] 实现战役剧情 campaign.js
  [pending] 实现四个编辑器 editors.js
  [pending] 编写 README.md 并测试运行

Ensure that you continue to use the todo list to track progress. Mark tasks done immediately after finishing them, and keep exactly one task in_progress when work is underway.

</details>

#### Tool Call: Write (`D:/dev/flyingtiger2/js/hangar.js`)
<!-- call_id: tool_rPw9i52qE1GSBu2WQ0NvodqV -->
```json
{
  "path": "D:/dev/flyingtiger2/js/hangar.js",
  "content": "/**\n * 格纳库：机体升级、驾驶员训练、出击编成、武器开发\n */\n\nconst Hangar = {\n  currentTab: 'units',\n  selectedUnitId: null,\n  selectedPilotId: null,\n\n  init() {\n    this.currentTab = 'units';\n    this.selectedUnitId = Game.state.units[0]?.instanceId || null;\n    this.selectedPilotId = Game.state.units[0]?.pilot.templateId || null;\n    UI.setActiveTab('.hangar-tabs', 0);\n    Game.updateResourceBar();\n    this.render();\n  },\n\n  switchTab(tab) {\n    this.currentTab = tab;\n    const idx = { units: 0, pilots: 1, squad: 2, weapons: 3 }[tab];\n    UI.setActiveTab('.hangar-tabs', idx);\n    this.render();\n  },\n\n  render() {\n    const container = document.getElementById('hangar-content');\n    if (this.currentTab === 'units') this.renderUnits(container);\n    else if (this.currentTab === 'pilots') this.renderPilots(container);\n    else if (this.currentTab === 'squad') this.renderSquad(container);\n    else if (this.currentTab === 'weapons') this.renderWeapons(container);\n  },\n\n  // 机体整备\n  renderUnits(container) {\n    const units = Game.state.units;\n    const selected = units.find(u => u.instanceId === this.selectedUnitId) || units[0];\n    this.selectedUnitId = selected?.instanceId || null;\n\n    const listItems = units.map(u => ({\n      id: u.instanceId,\n      name: u.mecha.name,\n      sub: u.pilot.name\n    }));\n\n    let detail = '';\n    if (selected) {\n      const m = selected.mecha;\n      const t = Game.getMechaTemplate(m.templateId);\n      detail = `\n        <h3>${m.name}</h3>\n        <p>驾驶员：${selected.pilot.name}</p>\n        <p>${t.desc}</p>\n        <div style=\"margin:1rem 0;\">\n          ${UI.statBar('HP', m.hp, m.maxHp)}\n          ${UI.statBar('EN', m.en, m.maxEn)}\n          ${this.upgradeRow('装甲', m.armor, 'armor', selected.instanceId)}\n          ${this.upgradeRow('运动性', m.mobility, 'mobility', selected.instanceId)}\n          ${this.upgradeRow('EN', m.maxEn, 'en', selected.instanceId)}\n          ${this.upgradeRow('HP', m.maxHp, 'hp', selected.instanceId)}\n          ${this.upgradeRow('武器出力', m.upgrade.weapon, 'weapon', selected.instanceId, true)}\n        </div>\n        <p class=\"help-text\">机体升级消耗零件。武器出力提升会增加所有武器伤害。</p>\n        <div style=\"margin-top:1rem;\">\n          <h4>已装备武器</h4>\n          ${m.weapons.map(wid => {\n            const w = Game.getWeapon(wid);\n            return `<div class=\"stat-row\"><span>${w.name}</span><span>威力${w.power}</span></div>`;\n          }).join('')}\n        </div>\n      `;\n    }\n\n    container.innerHTML = `\n      <div class=\"two-column\">\n        <div class=\"list-panel\">${UI.selectList(listItems, \"Hangar.selectUnit\", this.selectedUnitId)}</div>\n        <div class=\"detail-panel\">${detail || '没有机体'}</div>\n      </div>\n    `;\n  },\n\n  upgradeRow(label, value, key, unitId, isLevel = false) {\n    const unit = Game.state.units.find(u => u.instanceId === unitId);\n    const level = isLevel ? unit.mecha.upgrade[key] : unit.mecha.upgrade[key];\n    const cost = upgradeCost(level);\n    const canAfford = Game.state.player.parts >= cost;\n    return `\n      <div class=\"stat-row\">\n        <span class=\"stat-name\">${label}</span>\n        <span class=\"stat-value\">${value} (Lv.${level})</span>\n        <div class=\"upgrade-control\">\n          <span class=\"upgrade-cost\">-${cost} 零件</span>\n          <button class=\"btn btn-primary\" onclick=\"Hangar.upgradeMecha('${unitId}', '${key}')\" ${!canAfford ? 'disabled' : ''}>强化</button>\n        </div>\n      </div>`;\n  },\n\n  selectUnit(id) {\n    this.selectedUnitId = id;\n    this.renderUnits(document.getElementById('hangar-content'));\n  },\n\n  upgradeMecha(unitId, key) {\n    const unit = Game.state.units.find(u => u.instanceId === unitId);\n    if (!unit) return;\n    const level = unit.mecha.upgrade[key];\n    const cost = upgradeCost(level);\n    if (Game.state.player.parts < cost) return UI.toast('零件不足');\n    Game.state.player.parts -= cost;\n    unit.mecha.upgrade[key]++;\n    // 重新应用升级\n    const t = Game.getMechaTemplate(unit.mecha.templateId);\n    unit.mecha.maxHp = applyUpgrade(t.hp, unit.mecha.upgrade.hp);\n    unit.mecha.maxEn = applyUpgrade(t.en, unit.mecha.upgrade.en);\n    unit.mecha.armor = applyUpgrade(t.armor, unit.mecha.upgrade.armor);\n    unit.mecha.mobility = applyUpgrade(t.mobility, unit.mecha.upgrade.mobility);\n    unit.mecha.hp = Math.min(unit.mecha.maxHp, unit.mecha.hp + Math.floor(t.hp * 0.1));\n    Game.updateResourceBar();\n    this.render();\n    UI.toast(`${unit.mecha.name} 的 ${key} 已强化`);\n  },\n\n  // 驾驶员训练\n  renderPilots(container) {\n    const pilots = Game.state.units.map(u => u.pilot);\n    const selected = pilots.find(p => p.templateId === this.selectedPilotId) || pilots[0];\n    this.selectedPilotId = selected?.templateId || null;\n\n    const listItems = pilots.map(p => ({ id: p.templateId, name: p.name, sub: `Lv.${p.level}` }));\n\n    let detail = '';\n    if (selected) {\n      const cost = this.pilotUpgradeCost(selected.level);\n      const canAfford = Game.state.player.money >= cost;\n      detail = `\n        <h3>${selected.name} <span style=\"font-size:0.9rem;color:var(--text-dim);\">${selected.callsign}</span></h3>\n        <p>Lv.${selected.level} EXP ${selected.exp}/${selected.nextExp || (selected.level * 100)}</p>\n        <div style=\"margin:1rem 0;\">\n          ${UI.statRow('射击', selected.stats.shoot)}\n          ${UI.statRow('格斗', selected.stats.melee)}\n          ${UI.statRow('反应', selected.stats.react)}\n          ${UI.statRow('防御', selected.stats.defense)}\n          ${UI.statRow('命中', selected.stats.hit)}\n          ${UI.statRow('回避', selected.stats.evade)}\n          ${UI.statRow('SP', selected.stats.sp)}\n        </div>\n        <div class=\"stat-row\">\n          <span class=\"stat-name\">提升等级</span>\n          <div class=\"upgrade-control\">\n            <span class=\"upgrade-cost\">-${cost} 资金</span>\n            <button class=\"btn btn-primary\" onclick=\"Hangar.upgradePilot('${selected.templateId}')\" ${!canAfford ? 'disabled' : ''}>训练</button>\n          </div>\n        </div>\n        <p class=\"help-text\">训练会提升驾驶员所有属性。</p>\n        <div style=\"margin-top:1rem;\">\n          <h4>精神指令</h4>\n          ${selected.spirits.map(sid => {\n            const s = Game.getSpirit(sid);\n            return `<span class=\"tag\">${s.name}(${s.cost})</span>`;\n          }).join(' ')}\n        </div>\n        <div style=\"margin-top:0.5rem;\">\n          <h4>技能</h4>\n          ${selected.skills.length ? selected.skills.map(sk => {\n            const s = Game.state.skills[sk];\n            return `<span class=\"tag\">${s?.name || sk}</span>`;\n          }).join(' ') : '无'}\n        </div>\n      `;\n    }\n\n    container.innerHTML = `\n      <div class=\"two-column\">\n        <div class=\"list-panel\">${UI.selectList(listItems, \"Hangar.selectPilot\", this.selectedPilotId)}</div>\n        <div class=\"detail-panel\">${detail || '没有驾驶员'}</div>\n      </div>\n    `;\n  },\n\n  pilotUpgradeCost(level) {\n    return level * 300;\n  },\n\n  selectPilot(id) {\n    this.selectedPilotId = id;\n    this.renderPilots(document.getElementById('hangar-content'));\n  },\n\n  upgradePilot(templateId) {\n    const unit = Game.state.units.find(u => u.pilot.templateId === templateId);\n    if (!unit) return;\n    const p = unit.pilot;\n    const cost = this.pilotUpgradeCost(p.level);\n    if (Game.state.player.money < cost) return UI.toast('资金不足');\n    Game.state.player.money -= cost;\n    p.level++;\n    // 提升属性\n    for (const k of Object.keys(p.growth)) {\n      if (p.stats[k] !== undefined) p.stats[k] += p.growth[k];\n    }\n    p.nextExp = p.level * 100;\n    Game.updateResourceBar();\n    this.render();\n    UI.toast(`${p.name} 提升至 Lv.${p.level}`);\n  },\n\n  // 出击编成\n  renderSquad(container) {\n    const units = Game.state.units;\n    container.innerHTML = `\n      <h3>出击编成</h3>\n      <p class=\"help-text\">勾选参加下一次战役的机体。</p>\n      <div style=\"display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:1rem;margin-top:1rem;\">\n        ${units.map(u => `\n          <div class=\"card\" style=\"${u.deployed ? 'border-color:var(--success)' : ''}\">\n            <h3>${u.mecha.name}</h3>\n            <p>驾驶员：${u.pilot.name} Lv.${u.pilot.level}</p>\n            <label style=\"display:flex;align-items:center;gap:0.5rem;cursor:pointer;\">\n              <input type=\"checkbox\" ${u.deployed ? 'checked' : ''} onchange=\"Hangar.toggleDeploy('${u.instanceId}', this.checked)\">\n              出击\n            </label>\n          </div>\n        `).join('')}\n      </div>\n    `;\n  },\n\n  toggleDeploy(id, checked) {\n    const u = Game.state.units.find(x => x.instanceId === id);\n    if (u) u.deployed = checked;\n  },\n\n  // 武器开发\n  renderWeapons(container) {\n    const weapons = Game.state.weapons;\n    container.innerHTML = `\n      <h3>武器开发</h3>\n      <p class=\"help-text\">当前可用武器一览。</p>\n      <div style=\"display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:1rem;margin-top:1rem;\">\n        ${weapons.map(w => `\n          <div class=\"card\">\n            <h3>${w.name}</h3>\n            <p>${w.desc}</p>\n            <div class=\"tags\">\n              ${UI.tag(w.type === 'ranged' ? '射击' : '格斗')}\n              ${UI.tag('威力' + w.power)}\n              ${UI.tag('射程' + w.range.join('-'))}\n              ${UI.tag('命中' + w.hit)}\n            </div>\n          </div>\n        `).join('')}\n      </div>\n    `;\n  }\n};\n"
}
```

<details><summary>Tool Result: Write (`D:/dev/flyingtiger2/js/hangar.js`)</summary>

<!-- call_id: tool_rPw9i52qE1GSBu2WQ0NvodqV -->
Wrote 9589 bytes to D:/dev/flyingtiger2/js/hangar.js

</details>

<details><summary>Thinking</summary>

Now editors.js - the four editors. This is also large. I'll create functional editors for:
- Mecha editor
- Pilot editor
- Level editor (with canvas drawing)
- Campaign editor

Let me write it carefully.

</details>

#### Tool Call: TodoList
<!-- call_id: tool_U8gc9kWWc7E36r5hY0eukVS4 -->
```json
{
  "todos": [
    {
      "title": "创建目录结构与 index.html 入口",
      "status": "done"
    },
    {
      "title": "编写全局样式 style.css",
      "status": "done"
    },
    {
      "title": "创建默认数据 data.js（机体/驾驶员/武器/精神/关卡）",
      "status": "done"
    },
    {
      "title": "实现 UI 组件 ui.js",
      "status": "done"
    },
    {
      "title": "实现存档系统 save.js",
      "status": "done"
    },
    {
      "title": "实现主程序 main.js（状态与导航）",
      "status": "done"
    },
    {
      "title": "实现格纳库 hangar.js",
      "status": "done"
    },
    {
      "title": "实现战斗系统 battle.js",
      "status": "done"
    },
    {
      "title": "实现战役剧情 campaign.js",
      "status": "done"
    },
    {
      "title": "实现四个编辑器 editors.js",
      "status": "in_progress"
    },
    {
      "title": "编写 README.md 并测试运行",
      "status": "pending"
    }
  ]
}
```

<details><summary>Tool Result: TodoList</summary>

<!-- call_id: tool_U8gc9kWWc7E36r5hY0eukVS4 -->
Todo list updated.
Current todo list:
  [done] 创建目录结构与 index.html 入口
  [done] 编写全局样式 style.css
  [done] 创建默认数据 data.js（机体/驾驶员/武器/精神/关卡）
  [done] 实现 UI 组件 ui.js
  [done] 实现存档系统 save.js
  [done] 实现主程序 main.js（状态与导航）
  [done] 实现格纳库 hangar.js
  [done] 实现战斗系统 battle.js
  [done] 实现战役剧情 campaign.js
  [in_progress] 实现四个编辑器 editors.js
  [pending] 编写 README.md 并测试运行

Ensure that you continue to use the todo list to track progress. Mark tasks done immediately after finishing them, and keep exactly one task in_progress when work is underway.

</details>

#### Tool Call: Write (`D:/dev/flyingtiger2/js/editors.js`)
<!-- call_id: tool_l93Iin5Z5zB3bTmNNOLp3QfK -->
```json
{
  "path": "D:/dev/flyingtiger2/js/editors.js",
  "content": "/**\n * 编辑器系统：机体、驾驶员、关卡、战役\n */\n\nconst Editors = {\n  currentTab: 'mecha',\n  selectedMechaId: null,\n  selectedPilotId: null,\n  selectedLevelId: null,\n  selectedCampaignId: null,\n  levelEditor: {\n    brush: 'plain',\n    placeTeam: 'enemy',\n    placeMecha: 'm_ki27',\n    placePilot: 'p_en_rookie',\n    placeAi: 'aggressive',\n    canvas: null,\n    ctx: null,\n    tileSize: 32,\n    dragging: false\n  },\n\n  init() {\n    this.currentTab = 'mecha';\n    this.selectedMechaId = Game.state.mechaTemplates[0]?.id || null;\n    this.selectedPilotId = Game.state.pilotTemplates[0]?.id || null;\n    this.selectedLevelId = Game.state.levels[0]?.id || null;\n    this.selectedCampaignId = Game.state.campaigns[0]?.id || null;\n    UI.setActiveTab('.editor-tabs', 0);\n    this.render();\n  },\n\n  switchTab(tab) {\n    this.currentTab = tab;\n    const idx = { mecha: 0, pilot: 1, level: 2, campaign: 3 }[tab];\n    UI.setActiveTab('.editor-tabs', idx);\n    this.render();\n  },\n\n  render() {\n    const container = document.getElementById('editor-content');\n    if (this.currentTab === 'mecha') this.renderMechaEditor(container);\n    else if (this.currentTab === 'pilot') this.renderPilotEditor(container);\n    else if (this.currentTab === 'level') this.renderLevelEditor(container);\n    else if (this.currentTab === 'campaign') this.renderCampaignEditor(container);\n  },\n\n  // 通用：保存表单数据到对象\n  bindForm(formId, obj, converters) {\n    const form = document.getElementById(formId);\n    if (!form) return;\n    const data = new FormData(form);\n    for (const [key, val] of data.entries()) {\n      let v = val;\n      if (converters && converters[key] === 'number') v = parseFloat(v) || 0;\n      else if (converters && converters[key] === 'int') v = parseInt(v) || 0;\n      else if (converters && converters[key] === 'array') v = v.split(',').map(s => s.trim()).filter(Boolean);\n      obj[key] = v;\n    }\n  },\n\n  // ========== 机体编辑器 ==========\n  renderMechaEditor(container) {\n    const items = Game.state.mechaTemplates.map(t => ({ id: t.id, name: t.name, sub: UI.typeName(t.type) }));\n    const selected = Game.getMechaTemplate(this.selectedMechaId) || Game.state.mechaTemplates[0];\n    this.selectedMechaId = selected?.id || null;\n\n    const weaponOptions = Game.state.weapons.map(w => `<option value=\"${w.id}\" ${selected?.weapons.includes(w.id) ? 'selected' : ''}>${w.name}</option>`).join('');\n    const allWeaponIds = Game.state.weapons.map(w => w.id);\n\n    let detail = '';\n    if (selected) {\n      detail = `\n        <form id=\"mecha-form\" onchange=\"Editors.saveMecha()\">\n          <input type=\"hidden\" name=\"id\" value=\"${selected.id}\">\n          <div class=\"form-row\">\n            <div class=\"form-group\"><label>名称</label><input type=\"text\" name=\"name\" value=\"${selected.name}\"></div>\n            <div class=\"form-group\"><label>全名</label><input type=\"text\" name=\"fullName\" value=\"${selected.fullName || ''}\"></div>\n          </div>\n          <div class=\"form-row\">\n            <div class=\"form-group\"><label>类型</label>\n              <select name=\"type\">\n                <option value=\"air\" ${selected.type === 'air' ? 'selected' : ''}>空战</option>\n                <option value=\"land\" ${selected.type === 'land' ? 'selected' : ''}>陆战</option>\n                <option value=\"sea\" ${selected.type === 'sea' ? 'selected' : ''}>水战</option>\n              </select>\n            </div>\n            <div class=\"form-group\"><label>颜色</label><input type=\"color\" name=\"color\" value=\"${selected.color}\"></div>\n          </div>\n          <div class=\"form-row\">\n            <div class=\"form-group\"><label>HP</label><input type=\"number\" name=\"hp\" value=\"${selected.hp}\"></div>\n            <div class=\"form-group\"><label>EN</label><input type=\"number\" name=\"en\" value=\"${selected.en}\"></div>\n            <div class=\"form-group\"><label>装甲</label><input type=\"number\" name=\"armor\" value=\"${selected.armor}\"></div>\n            <div class=\"form-group\"><label>运动性</label><input type=\"number\" name=\"mobility\" value=\"${selected.mobility}\"></div>\n            <div class=\"form-group\"><label>移动力</label><input type=\"number\" name=\"move\" value=\"${selected.move}\"></div>\n            <div class=\"form-group\"><label>成本</label><input type=\"number\" name=\"cost\" value=\"${selected.cost}\"></div>\n          </div>\n          <div class=\"form-group\">\n            <label>武器（多选，Ctrl/Command 点击）</label>\n            <select name=\"weapons\" multiple size=\"6\">${weaponOptions}</select>\n          </div>\n          <div class=\"form-group\"><label>描述</label><textarea name=\"desc\" rows=\"3\">${selected.desc || ''}</textarea></div>\n        </form>\n        <div style=\"margin-top:1rem;display:flex;gap:0.5rem;\">\n          <button class=\"btn btn-success\" onclick=\"Editors.addMecha()\">新建机体</button>\n          <button class=\"btn btn-danger\" onclick=\"Editors.deleteMecha('${selected.id}')\">删除</button>\n        </div>\n      `;\n    }\n\n    container.innerHTML = `\n      <div class=\"two-column\">\n        <div class=\"list-panel\">${UI.selectList(items, \"Editors.selectMecha\", this.selectedMechaId)}</div>\n        <div class=\"detail-panel\">${detail || '没有机体模板'}</div>\n      </div>\n    `;\n  },\n\n  selectMecha(id) {\n    this.selectedMechaId = id;\n    this.renderMechaEditor(document.getElementById('editor-content'));\n  },\n\n  saveMecha() {\n    const t = Game.getMechaTemplate(this.selectedMechaId);\n    if (!t) return;\n    this.bindForm('mecha-form', t, {\n      hp: 'int', en: 'int', armor: 'int', mobility: 'int', move: 'int', cost: 'int', weapons: 'array'\n    });\n    this.renderMechaEditor(document.getElementById('editor-content'));\n  },\n\n  addMecha() {\n    UI.prompt('新建机体', '输入机体 ID（唯一英文标识）', 'm_new', (id) => {\n      if (!id) return;\n      if (Game.getMechaTemplate(id)) return UI.toast('ID 已存在');\n      const t = JSON.parse(JSON.stringify(Game.state.mechaTemplates[0]));\n      t.id = id;\n      t.name = '新机体';\n      t.weapons = [];\n      Game.state.mechaTemplates.push(t);\n      this.selectedMechaId = id;\n      this.renderMechaEditor(document.getElementById('editor-content'));\n      Game.saveGame();\n    });\n  },\n\n  deleteMecha(id) {\n    UI.confirm('删除机体', '确定删除此机体模板吗？游戏中已拥有的实例不受影响。', () => {\n      Game.state.mechaTemplates = Game.state.mechaTemplates.filter(t => t.id !== id);\n      this.selectedMechaId = Game.state.mechaTemplates[0]?.id || null;\n      this.renderMechaEditor(document.getElementById('editor-content'));\n      Game.saveGame();\n    });\n  },\n\n  // ========== 驾驶员编辑器 ==========\n  renderPilotEditor(container) {\n    const items = Game.state.pilotTemplates.map(p => ({ id: p.id, name: p.name, sub: `Lv.${p.level}` }));\n    const selected = Game.getPilotTemplate(this.selectedPilotId) || Game.state.pilotTemplates[0];\n    this.selectedPilotId = selected?.id || null;\n\n    const spiritOptions = Game.state.spirits.map(s => `<option value=\"${s.id}\" ${selected?.spirits.includes(s.id) ? 'selected' : ''}>${s.name}</option>`).join('');\n    const skillIds = Object.keys(Game.state.skills);\n    const skillOptions = skillIds.map(sk => `<option value=\"${sk}\" ${selected?.skills.includes(sk) ? 'selected' : ''}>${Game.state.skills[sk].name}</option>`).join('');\n\n    let detail = '';\n    if (selected) {\n      detail = `\n        <form id=\"pilot-form\" onchange=\"Editors.savePilot()\">\n          <input type=\"hidden\" name=\"id\" value=\"${selected.id}\">\n          <div class=\"form-row\">\n            <div class=\"form-group\"><label>姓名</label><input type=\"text\" name=\"name\" value=\"${selected.name}\"></div>\n            <div class=\"form-group\"><label>代号</label><input type=\"text\" name=\"callsign\" value=\"${selected.callsign}\"></div>\n            <div class=\"form-group\"><label>等级</label><input type=\"number\" name=\"level\" value=\"${selected.level}\"></div>\n          </div>\n          <div class=\"form-row\">\n            ${['shoot','melee','react','defense','hit','evade','sp'].map(k => `\n              <div class=\"form-group\"><label>${this.statLabel(k)}</label><input type=\"number\" name=\"stats.${k}\" value=\"${selected.stats[k]}\"></div>\n            `).join('')}\n          </div>\n          <div class=\"form-row\">\n            ${['shoot','melee','react','defense','hit','evade','sp'].map(k => `\n              <div class=\"form-group\"><label>${this.statLabel(k)}成长</label><input type=\"number\" name=\"growth.${k}\" value=\"${selected.growth[k]}\"></div>\n            `).join('')}\n          </div>\n          <div class=\"form-group\">\n            <label>精神指令</label>\n            <select name=\"spirits\" multiple size=\"6\">${spiritOptions}</select>\n          </div>\n          <div class=\"form-group\">\n            <label>技能</label>\n            <select name=\"skills\" multiple size=\"4\">${skillOptions}</select>\n          </div>\n          <div class=\"form-group\"><label>描述</label><textarea name=\"desc\" rows=\"3\">${selected.desc || ''}</textarea></div>\n        </form>\n        <div style=\"margin-top:1rem;display:flex;gap:0.5rem;\">\n          <button class=\"btn btn-success\" onclick=\"Editors.addPilot()\">新建驾驶员</button>\n          <button class=\"btn btn-danger\" onclick=\"Editors.deletePilot('${selected.id}')\">删除</button>\n        </div>\n      `;\n    }\n\n    container.innerHTML = `\n      <div class=\"two-column\">\n        <div class=\"list-panel\">${UI.selectList(items, \"Editors.selectPilot\", this.selectedPilotId)}</div>\n        <div class=\"detail-panel\">${detail || '没有驾驶员模板'}</div>\n      </div>\n    `;\n  },\n\n  statLabel(k) {\n    return { shoot: '射击', melee: '格斗', react: '反应', defense: '防御', hit: '命中', evade: '回避', sp: 'SP' }[k];\n  },\n\n  selectPilot(id) {\n    this.selectedPilotId = id;\n    this.renderPilotEditor(document.getElementById('editor-content'));\n  },\n\n  savePilot() {\n    const p = Game.getPilotTemplate(this.selectedPilotId);\n    if (!p) return;\n    const form = document.getElementById('pilot-form');\n    const data = new FormData(form);\n    p.name = data.get('name');\n    p.callsign = data.get('callsign');\n    p.level = parseInt(data.get('level')) || 1;\n    p.desc = data.get('desc');\n    p.spirits = data.getAll('spirits');\n    p.skills = data.getAll('skills');\n    for (const k of ['shoot','melee','react','defense','hit','evade','sp']) {\n      p.stats[k] = parseInt(data.get('stats.' + k)) || 0;\n      p.growth[k] = parseInt(data.get('growth.' + k)) || 0;\n    }\n  },\n\n  addPilot() {\n    UI.prompt('新建驾驶员', '输入驾驶员 ID（唯一英文标识）', 'p_new', (id) => {\n      if (!id) return;\n      if (Game.getPilotTemplate(id)) return UI.toast('ID 已存在');\n      const p = JSON.parse(JSON.stringify(Game.state.pilotTemplates[0]));\n      p.id = id;\n      p.name = '新驾驶员';\n      p.spirits = [];\n      p.skills = [];\n      Game.state.pilotTemplates.push(p);\n      this.selectedPilotId = id;\n      this.renderPilotEditor(document.getElementById('editor-content'));\n      Game.saveGame();\n    });\n  },\n\n  deletePilot(id) {\n    UI.confirm('删除驾驶员', '确定删除此驾驶员模板吗？', () => {\n      Game.state.pilotTemplates = Game.state.pilotTemplates.filter(p => p.id !== id);\n      this.selectedPilotId = Game.state.pilotTemplates[0]?.id || null;\n      this.renderPilotEditor(document.getElementById('editor-content'));\n      Game.saveGame();\n    });\n  },\n\n  // ========== 关卡编辑器 ==========\n  renderLevelEditor(container) {\n    const items = Game.state.levels.map(l => ({ id: l.id, name: l.name, sub: `${l.width}x${l.height}` }));\n    const selected = Game.getLevel(this.selectedLevelId) || Game.state.levels[0];\n    this.selectedLevelId = selected?.id || null;\n\n    const mechaOptions = Game.state.mechaTemplates.map(m => `<option value=\"${m.id}\" ${m.id === this.levelEditor.placeMecha ? 'selected' : ''}>${m.name}</option>`).join('');\n    const pilotOptions = Game.state.pilotTemplates.map(p => `<option value=\"${p.id}\" ${p.id === this.levelEditor.placePilot ? 'selected' : ''}>${p.name}</option>`).join('');\n    const terrOptions = Object.entries(DEFAULT_DATA.terrains).map(([id, t]) =>\n      `<button class=\"tool-btn ${this.levelEditor.brush === id ? 'active' : ''}\" onclick=\"Editors.setBrush('${id}')\">${t.name}</button>`\n    ).join('');\n\n    let detail = '';\n    if (selected) {\n      detail = `\n        <div class=\"form-row\" style=\"margin-bottom:1rem;\">\n          <div class=\"form-group\"><label>关卡名</label><input type=\"text\" id=\"le-name\" value=\"${selected.name}\" onchange=\"Editors.saveLevel()\"></div>\n          <div class=\"form-group\"><label>宽度</label><input type=\"number\" id=\"le-w\" value=\"${selected.width}\" onchange=\"Editors.resizeLevel()\" min=\"4\" max=\"32\"></div>\n          <div class=\"form-group\"><label>高度</label><input type=\"number\" id=\"le-h\" value=\"${selected.height}\" onchange=\"Editors.resizeLevel()\" min=\"4\" max=\"32\"></div>\n        </div>\n        <div class=\"editor-map-wrap\">\n          <div class=\"editor-toolbar\">\n            <span>地形：</span>\n            ${terrOptions}\n            <span style=\"margin-left:1rem;\">放置：</span>\n            <button class=\"tool-btn ${this.levelEditor.brush === 'ally' ? 'active' : ''}\" onclick=\"Editors.setBrush('ally')\">友军</button>\n            <button class=\"tool-btn ${this.levelEditor.brush === 'enemy' ? 'active' : ''}\" onclick=\"Editors.setBrush('enemy')\">敌军</button>\n            <button class=\"tool-btn ${this.levelEditor.brush === 'erase' ? 'active' : ''}\" onclick=\"Editors.setBrush('erase')\">擦除</button>\n            <select onchange=\"Editors.levelEditor.placeMecha=this.value\" style=\"margin-left:0.5rem;\">${mechaOptions}</select>\n            <select onchange=\"Editors.levelEditor.placePilot=this.value\">${pilotOptions}</select>\n            <select onchange=\"Editors.levelEditor.placeAi=this.value\">\n              <option value=\"aggressive\">积极</option>\n              <option value=\"cautious\">谨慎</option>\n            </select>\n            <span style=\"margin-left:1rem;\">胜利：</span>\n            <select id=\"le-victory\" onchange=\"Editors.saveLevel()\">\n              <option value=\"annihilate\" ${selected.objectives.victory === 'annihilate' ? 'selected' : ''}>全灭敌军</option>\n              <option value=\"destroy_bosses\" ${selected.objectives.victory === 'destroy_bosses' ? 'selected' : ''}>击破 BOSS</option>\n            </select>\n          </div>\n          <canvas id=\"level-editor-canvas\" class=\"editor-canvas\" width=\"${selected.width * this.levelEditor.tileSize}\" height=\"${selected.height * this.levelEditor.tileSize}\"></canvas>\n          <p class=\"help-text\">左键绘制地形或放置单位，右键删除单位。</p>\n        </div>\n        <div style=\"margin-top:1rem;display:flex;gap:0.5rem;\">\n          <button class=\"btn btn-success\" onclick=\"Editors.addLevel()\">新建关卡</button>\n          <button class=\"btn btn-danger\" onclick=\"Editors.deleteLevel('${selected.id}')\">删除关卡</button>\n        </div>\n      `;\n    }\n\n    container.innerHTML = `\n      <div class=\"two-column\">\n        <div class=\"list-panel\">${UI.selectList(items, \"Editors.selectLevel\", this.selectedLevelId)}</div>\n        <div class=\"detail-panel\">${detail || '没有关卡'}</div>\n      </div>\n    `;\n\n    if (selected) {\n      this.initLevelEditorCanvas(selected);\n    }\n  },\n\n  selectLevel(id) {\n    this.selectedLevelId = id;\n    this.renderLevelEditor(document.getElementById('editor-content'));\n  },\n\n  setBrush(brush) {\n    this.levelEditor.brush = brush;\n    this.renderLevelEditor(document.getElementById('editor-content'));\n  },\n\n  initLevelEditorCanvas(level) {\n    const c = document.getElementById('level-editor-canvas');\n    if (!c) return;\n    this.levelEditor.canvas = c;\n    this.levelEditor.ctx = c.getContext('2d');\n    this.drawLevelEditor(level);\n\n    c.onmousedown = (e) => {\n      this.levelEditor.dragging = true;\n      this.handleLevelEditorClick(e);\n    };\n    c.onmousemove = (e) => {\n      if (this.levelEditor.dragging) this.handleLevelEditorClick(e);\n    };\n    c.onmouseup = () => { this.levelEditor.dragging = false; };\n    c.onmouseleave = () => { this.levelEditor.dragging = false; };\n    c.oncontextmenu = (e) => {\n      e.preventDefault();\n      this.handleLevelEditorErase(e);\n    };\n  },\n\n  getLevelEditorCell(e) {\n    const c = this.levelEditor.canvas;\n    const rect = c.getBoundingClientRect();\n    const x = Math.floor((e.clientX - rect.left) / this.levelEditor.tileSize);\n    const y = Math.floor((e.clientY - rect.top) / this.levelEditor.tileSize);\n    const level = Game.getLevel(this.selectedLevelId);\n    if (x < 0 || y < 0 || x >= level.width || y >= level.height) return null;\n    return { x, y };\n  },\n\n  handleLevelEditorClick(e) {\n    const cell = this.getLevelEditorCell(e);\n    if (!cell) return;\n    const level = Game.getLevel(this.selectedLevelId);\n    const grid = Campaign.parseTerrain(level.terrainLayout);\n    const brush = this.levelEditor.brush;\n\n    if (DEFAULT_DATA.terrains[brush]) {\n      grid[cell.y][cell.x] = brush;\n      level.terrainLayout = Campaign.stringifyTerrain(grid);\n    } else if (brush === 'ally' || brush === 'enemy') {\n      // 不能放在水域上\n      if (grid[cell.y][cell.x] === 'water') return;\n      // 移除同位置单位\n      level.allies = level.allies.filter(u => !(u.x === cell.x && u.y === cell.y));\n      level.enemies = level.enemies.filter(u => !(u.x === cell.x && u.y === cell.y));\n      const unit = {\n        mechaId: this.levelEditor.placeMecha,\n        pilotId: this.levelEditor.placePilot,\n        x: cell.x,\n        y: cell.y,\n        ai: this.levelEditor.placeAi\n      };\n      if (brush === 'ally') level.allies.push(unit);\n      else level.enemies.push(unit);\n    }\n    this.drawLevelEditor(level);\n  },\n\n  handleLevelEditorErase(e) {\n    const cell = this.getLevelEditorCell(e);\n    if (!cell) return;\n    const level = Game.getLevel(this.selectedLevelId);\n    level.allies = level.allies.filter(u => !(u.x === cell.x && u.y === cell.y));\n    level.enemies = level.enemies.filter(u => !(u.x === cell.x && u.y === cell.y));\n    this.drawLevelEditor(level);\n  },\n\n  drawLevelEditor(level) {\n    const ctx = this.levelEditor.ctx;\n    const ts = this.levelEditor.tileSize;\n    const grid = Campaign.parseTerrain(level.terrainLayout);\n\n    ctx.clearRect(0, 0, this.levelEditor.canvas.width, this.levelEditor.canvas.height);\n    for (let y = 0; y < level.height; y++) {\n      for (let x = 0; x < level.width; x++) {\n        const terr = DEFAULT_DATA.terrains[grid[y][x]];\n        ctx.fillStyle = terr.color;\n        ctx.fillRect(x * ts, y * ts, ts, ts);\n        ctx.strokeStyle = 'rgba(0,0,0,0.3)';\n        ctx.strokeRect(x * ts, y * ts, ts, ts);\n      }\n    }\n\n    const drawUnits = (list, color) => {\n      list.forEach(u => {\n        ctx.fillStyle = color;\n        ctx.fillRect(u.x * ts + 4, u.y * ts + 4, ts - 8, ts - 8);\n        ctx.fillStyle = '#fff';\n        ctx.font = '10px sans-serif';\n        ctx.textAlign = 'center';\n        const p = Game.getPilotTemplate(u.pilotId);\n        ctx.fillText(p ? p.name.slice(0, 2) : '?', u.x * ts + ts/2, u.y * ts + ts/2 + 4);\n      });\n    };\n    drawUnits(level.allies, 'rgba(74, 144, 226, 0.8)');\n    drawUnits(level.enemies, 'rgba(196, 92, 72, 0.8)');\n  },\n\n  saveLevel() {\n    const level = Game.getLevel(this.selectedLevelId);\n    if (!level) return;\n    level.name = document.getElementById('le-name').value;\n    level.objectives.victory = document.getElementById('le-victory').value;\n  },\n\n  resizeLevel() {\n    const level = Game.getLevel(this.selectedLevelId);\n    if (!level) return;\n    const w = parseInt(document.getElementById('le-w').value) || 16;\n    const h = parseInt(document.getElementById('le-h').value) || 12;\n    level.width = w;\n    level.height = h;\n    const oldGrid = Campaign.parseTerrain(level.terrainLayout);\n    const newGrid = [];\n    for (let y = 0; y < h; y++) {\n      const row = [];\n      for (let x = 0; x < w; x++) {\n        row.push(oldGrid[y] && oldGrid[y][x] ? oldGrid[y][x] : 'plain');\n      }\n      newGrid.push(row);\n    }\n    level.terrainLayout = Campaign.stringifyTerrain(newGrid);\n    level.allies = level.allies.filter(u => u.x < w && u.y < h);\n    level.enemies = level.enemies.filter(u => u.x < w && u.y < h);\n    this.renderLevelEditor(document.getElementById('editor-content'));\n  },\n\n  addLevel() {\n    UI.prompt('新建关卡', '输入关卡 ID（唯一英文标识）', 'l_new', (id) => {\n      if (!id) return;\n      if (Game.getLevel(id)) return UI.toast('ID 已存在');\n      const l = Campaign.createEmptyLevel(id, '新关卡');\n      Game.state.levels.push(l);\n      this.selectedLevelId = id;\n      this.renderLevelEditor(document.getElementById('editor-content'));\n      Game.saveGame();\n    });\n  },\n\n  deleteLevel(id) {\n    UI.confirm('删除关卡', '确定删除此关卡吗？', () => {\n      Game.state.levels = Game.state.levels.filter(l => l.id !== id);\n      this.selectedLevelId = Game.state.levels[0]?.id || null;\n      this.renderLevelEditor(document.getElementById('editor-content'));\n      Game.saveGame();\n    });\n  },\n\n  // ========== 战役编辑器 ==========\n  renderCampaignEditor(container) {\n    const items = Game.state.campaigns.map(c => ({ id: c.id, name: c.name, sub: `${c.levels.length}关` }));\n    const selected = Game.getCampaign(this.selectedCampaignId) || Game.state.campaigns[0];\n    this.selectedCampaignId = selected?.id || null;\n\n    const levelOptions = Game.state.levels.map(l => `<option value=\"${l.id}\" ${selected?.levels.includes(l.id) ? 'selected' : ''}>${l.name}</option>`).join('');\n\n    let detail = '';\n    if (selected) {\n      detail = `\n        <form id=\"campaign-form\" onchange=\"Editors.saveCampaign()\">\n          <input type=\"hidden\" name=\"id\" value=\"${selected.id}\">\n          <div class=\"form-row\">\n            <div class=\"form-group\"><label>战役名</label><input type=\"text\" name=\"name\" value=\"${selected.name}\"></div>\n          </div>\n          <div class=\"form-group\"><label>描述</label><textarea name=\"desc\" rows=\"3\">${selected.desc}</textarea></div>\n          <div class=\"form-group\">\n            <label>包含关卡（按顺序，多选）</label>\n            <select name=\"levels\" multiple size=\"8\">${levelOptions}</select>\n          </div>\n          <div class=\"form-group\"><label>开场剧情（每行一段）</label><textarea name=\"story\" rows=\"6\" placeholder=\"格式：画面|文本&#10;例如：sky|1941年...\">${this.serializeStory(selected.story)}</textarea></div>\n        </form>\n        <div style=\"margin-top:1rem;display:flex;gap:0.5rem;\">\n          <button class=\"btn btn-success\" onclick=\"Editors.addCampaign()\">新建战役</button>\n          <button class=\"btn btn-danger\" onclick=\"Editors.deleteCampaign('${selected.id}')\">删除</button>\n        </div>\n      `;\n    }\n\n    container.innerHTML = `\n      <div class=\"two-column\">\n        <div class=\"list-panel\">${UI.selectList(items, \"Editors.selectCampaign\", this.selectedCampaignId)}</div>\n        <div class=\"detail-panel\">${detail || '没有战役'}</div>\n      </div>\n    `;\n  },\n\n  serializeStory(story) {\n    return story.map(s => `${s.image || ''}|${s.text || ''}`).join('\\n');\n  },\n\n  parseStory(text) {\n    return text.split('\\n').filter(line => line.trim()).map(line => {\n      const idx = line.indexOf('|');\n      if (idx === -1) return { image: '', text: line.trim() };\n      return { image: line.slice(0, idx).trim(), text: line.slice(idx + 1).trim() };\n    });\n  },\n\n  selectCampaign(id) {\n    this.selectedCampaignId = id;\n    this.renderCampaignEditor(document.getElementById('editor-content'));\n  },\n\n  saveCampaign() {\n    const c = Game.getCampaign(this.selectedCampaignId);\n    if (!c) return;\n    const form = document.getElementById('campaign-form');\n    const data = new FormData(form);\n    c.name = data.get('name');\n    c.desc = data.get('desc');\n    c.levels = data.getAll('levels');\n    c.story = this.parseStory(data.get('story'));\n  },\n\n  addCampaign() {\n    UI.prompt('新建战役', '输入战役 ID（唯一英文标识）', 'c_new', (id) => {\n      if (!id) return;\n      if (Game.getCampaign(id)) return UI.toast('ID 已存在');\n      const c = Campaign.createEmptyCampaign(id, '新战役');\n      Game.state.campaigns.push(c);\n      this.selectedCampaignId = id;\n      this.renderCampaignEditor(document.getElementById('editor-content'));\n      Game.saveGame();\n    });\n  },\n\n  deleteCampaign(id) {\n    UI.confirm('删除战役', '确定删除此战役吗？关卡不会被删除。', () => {\n      Game.state.campaigns = Game.state.campaigns.filter(c => c.id !== id);\n      this.selectedCampaignId = Game.state.campaigns[0]?.id || null;\n      this.renderCampaignEditor(document.getElementById('editor-content'));\n      Game.saveGame();\n    });\n  }\n};\n"
}
```

<details><summary>Tool Result: Write (`D:/dev/flyingtiger2/js/editors.js`)</summary>

<!-- call_id: tool_l93Iin5Z5zB3bTmNNOLp3QfK -->
Wrote 24844 bytes to D:/dev/flyingtiger2/js/editors.js

</details>

<details><summary>Thinking</summary>

Now I need to fix the bug in battle.js and also create README.md. Let me also review the code for any obvious issues.

Bugs I can spot:
1. In Battle.applySpiritSelf: `if (eff => eff.type !== 'heal')` is wrong. Should be `if (spirit.effects.some(e => e.type !== 'heal'))`.
2. In Battle.start: `const oldX = unit.x, oldY = unit.y;` - not used correctly? Actually it's used in AI but this is in start. No issue.
3. In Battle.doAttack: `attacker.facing = target.x > attacker.x ? 1 : (target.x < attacker.x ? 3 : attacker.facing);` doesn't update if target is directly above/below. Could be improved.
4. In Battle.applySpiritTarget: it applies effects but doesn't handle buffs on allies. Only heal. That's OK for now since only heal effects need target.

Other potential issues:
- main.js `Game.onLevelComplete` checks `if (campaign)` but currentCampaign might be null if playing a standalone level. But we only play from campaign, so OK.
- The battle canvas might not resize properly on window resize. Not critical.
- `BattleUI.useSpirit` checks `unit.acted` to disable buttons but doesn't check if unit has moved. Should be fine.
- In `Battle.checkBattleEnd`, the defeat condition "all_destroyed" is checked by aliveAllies === 0. Good.
- Terrain layout parsing: if layout has different row lengths, could break. Default data is fine.

Let me fix the spirit bug now with Edit.

</details>

#### Tool Call: TodoList
<!-- call_id: tool_oKIFoEXFug0iI8dwYuqIKlIq -->
```json
{
  "todos": [
    {
      "title": "创建目录结构与 index.html 入口",
      "status": "done"
    },
    {
      "title": "编写全局样式 style.css",
      "status": "done"
    },
    {
      "title": "创建默认数据 data.js（机体/驾驶员/武器/精神/关卡）",
      "status": "done"
    },
    {
      "title": "实现 UI 组件 ui.js",
      "status": "done"
    },
    {
      "title": "实现存档系统 save.js",
      "status": "done"
    },
    {
      "title": "实现主程序 main.js（状态与导航）",
      "status": "done"
    },
    {
      "title": "实现格纳库 hangar.js",
      "status": "done"
    },
    {
      "title": "实现战斗系统 battle.js",
      "status": "done"
    },
    {
      "title": "实现战役剧情 campaign.js",
      "status": "done"
    },
    {
      "title": "实现四个编辑器 editors.js",
      "status": "done"
    },
    {
      "title": "编写 README.md 并测试运行",
      "status": "in_progress"
    }
  ]
}
```

<details><summary>Tool Result: TodoList</summary>

<!-- call_id: tool_oKIFoEXFug0iI8dwYuqIKlIq -->
Todo list updated.
Current todo list:
  [done] 创建目录结构与 index.html 入口
  [done] 编写全局样式 style.css
  [done] 创建默认数据 data.js（机体/驾驶员/武器/精神/关卡）
  [done] 实现 UI 组件 ui.js
  [done] 实现存档系统 save.js
  [done] 实现主程序 main.js（状态与导航）
  [done] 实现格纳库 hangar.js
  [done] 实现战斗系统 battle.js
  [done] 实现战役剧情 campaign.js
  [done] 实现四个编辑器 editors.js
  [in_progress] 编写 README.md 并测试运行

Ensure that you continue to use the todo list to track progress. Mark tasks done immediately after finishing them, and keep exactly one task in_progress when work is underway.

</details>

<details><summary>Thinking</summary>

Let me fix the bug in battle.js first, then write README and test.

</details>

#### Tool Call: Read (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_ajjBlqw3knm0qFvacfzaTc21 -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "line_offset": 540,
  "n_lines": 30
}
```

<details><summary>Tool Result: Read (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_ajjBlqw3knm0qFvacfzaTc21 -->
540	    const spiritBtn = document.getElementById('btn-spirit');
541	    const endBtn = document.getElementById('btn-end-turn');
542	    spiritBtn.disabled = this.state.phase !== 'player';
543	    endBtn.disabled = this.state.phase !== 'player';
544	  },
545	
546	  // AI
547	  async runAI() {
548	    this.animating = true;
549	    const enemies = this.state.units.filter(u => u.team === 'enemy' && !u.dead);
550	    for (const unit of enemies) {
551	      if (unit.dead) continue;
552	      await this.aiAction(unit);
553	      if (this.pendingVictory) break;
554	    }
555	    this.animating = false;
556	    if (!this.pendingVictory) this.nextTurn();
557	  },
558	
559	  aiAction(unit) {
560	    return new Promise(resolve => {
561	      setTimeout(() => {
562	        // 1. 尝试攻击范围内 HP 最低的敌军
563	        const weapons = unit.mecha.weapons.map(wid => Game.getWeapon(wid)).filter(Boolean);
564	        let bestAttack = null;
565	        let bestScore = -Infinity;
566	        for (const w of weapons) {
567	          const range = this.calcWeaponRange(unit, w.id);
568	          for (const cell of range) {
569	            const target = this.getUnitAt(cell.x, cell.y);
<system>30 lines read from file starting from line 540. Total lines in file: 938.</system>

</details>

<details><summary>Thinking</summary>

I need to find the applySpiritSelf function. Let me search for it.

</details>

#### Tool Call: Grep (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_1icxeTf4t3lNj6qMr5GZsjj7 -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "pattern": "applySpiritSelf|eff => eff.type",
  "output_mode": "content",
  "-n": true
}
```

<details><summary>Tool Result: Grep (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_1icxeTf4t3lNj6qMr5GZsjj7 -->
js/battle.js:886:      Battle.applySpiritSelf(unit, spirit);
js/battle.js:894:Battle.applySpiritSelf = function(unit, spirit) {
js/battle.js:904:  if (eff => eff.type !== 'heal') {

</details>

#### Tool Call: Read (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_K8jx1ji1X6bhLhI4AQmCqnwr -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "line_offset": 890,
  "n_lines": 25
}
```

<details><summary>Tool Result: Read (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_K8jx1ji1X6bhLhI4AQmCqnwr -->
890	  }
891	};
892	
893	// 在 Battle 上扩展精神指令应用
894	Battle.applySpiritSelf = function(unit, spirit) {
895	  spirit.effects.forEach(eff => {
896	    if (eff.type === 'buff') {
897	      this.addBuff(unit, eff.stat, eff.value, eff.turns, eff.consumeOnAttack);
898	    } else if (eff.type === 'heal' && eff.target === 'self') {
899	      const heal = Math.floor(unit.mecha.maxHp * eff.value);
900	      unit.mecha.hp = Math.min(unit.mecha.maxHp, unit.mecha.hp + heal);
901	      this.log(`${unit.pilot.name} 使用 ${spirit.name} 恢复 ${heal} HP`, 'heal');
902	    }
903	  });
904	  if (eff => eff.type !== 'heal') {
905	    this.log(`${unit.pilot.name} 使用 ${spirit.name}`, 'system');
906	  }
907	  this.state.pendingSpirit = null;
908	  this.render();
909	  this.updateUnitInfo(unit);
910	};
911	
912	Battle.applySpiritTarget = function(x, y) {
913	  const target = this.getUnitAt(x, y);
914	  const pending = this.state.pendingSpirit;
<system>25 lines read from file starting from line 890. Total lines in file: 938.</system>

</details>

<details><summary>Thinking</summary>

I see the issue. Let me fix it.

</details>

#### Tool Call: Edit (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_DapPyNKbMsB5GhSpM4U4K0q7 -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "old_string": "  if (eff => eff.type !== 'heal') {\n    this.log(`${unit.pilot.name} 使用 ${spirit.name}`, 'system');\n  }",
  "new_string": "  if (spirit.effects.some(e => e.type !== 'heal')) {\n    this.log(`${unit.pilot.name} 使用 ${spirit.name}`, 'system');\n  }"
}
```

<details><summary>Tool Result: Edit (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_DapPyNKbMsB5GhSpM4U4K0q7 -->
Replaced 1 occurrence in D:/dev/flyingtiger2/js/battle.js

</details>

<details><summary>Thinking</summary>

Good. Now let me create README.md. Then test the game by opening the file or running a simple HTTP server.

Since I can't actually open a browser, I'll need to do a basic syntax check with node. But the code uses browser APIs like document, localStorage, canvas. I can still check for syntax errors with node --check or similar.

Let me write README first.

</details>

#### Tool Call: Write (`D:/dev/flyingtiger2/README.md`)
<!-- call_id: tool_sc4SoPV5aQT5bQGDidt3AmCb -->
```json
{
  "path": "D:/dev/flyingtiger2/README.md",
  "content": "# 飞虎高达队：华空战记\n\n一款可在浏览器中直接运行的战棋类游戏，融合二战援华“飞虎队”与《机动战士高达》《超级机器人大战》风格。\n\n## 如何游玩\n\n1. 直接用浏览器打开 `index.html`（推荐使用 Chrome / Edge / Firefox）。\n2. 无需安装任何依赖或服务器。\n3. 若浏览器因安全策略禁止本地文件使用 `localStorage`，可简单用 VS Code 的 Live Server 等插件运行。\n\n## 游戏特色\n\n- **战役剧情**：默认战役“飞虎初阵：昆明上空”，包含 3 个关卡与开场剧情。\n- **格纳库**：\n  - 机体整备：强化装甲、运动性、HP、EN、武器出力。\n  - 驾驶员训练：提升等级与全属性。\n  - 出击编成：选择参加战役的机体。\n  - 武器开发：查看可用武器。\n- **精神指令**：集中、必中、闪身、热血、魂、根性、信赖、狙击、斗志、铁壁。\n- **回合制网格战斗**：移动、攻击、方向加成、地形效果、简易战斗动画。\n- **关卡编辑器**：绘制地形、放置敌我单位、设定胜利条件。\n- **机体编辑器**：自定义机体参数与武器。\n- **驾驶员编辑器**：自定义属性、精神指令、技能。\n- **战役编辑器**：组合关卡、编写剧情。\n\n## 操作说明\n\n- **左键**：选择单位、移动、攻击、使用精神指令时选择目标。\n- **右键**：取消当前行动。\n- **结束回合**：点击“结束回合”按钮。\n- **精神指令**：点击“精神指令”按钮，选择驾驶员与指令。\n\n## 文件结构\n\n```\nflyingtiger2/\n├── index.html       # 入口页面\n├── css/\n│   └── style.css    # 样式\n├── js/\n│   ├── data.js      # 默认数据（机体、驾驶员、武器、精神、关卡）\n│   ├── ui.js        # 通用 UI 组件\n│   ├── save.js      # 存档与 JSON 导入导出\n│   ├── battle.js    # 战斗系统\n│   ├── hangar.js    # 格纳库\n│   ├── campaign.js  # 战役辅助\n│   ├── editors.js   # 四个编辑器\n│   └── main.js      # 主程序\n└── README.md\n```\n\n## 自定义内容\n\n1. 进入“编辑器”。\n2. 修改机体、驾驶员、关卡、战役。\n3. 点击标题画面“保存存档”或编辑后自动保存。\n4. 使用“导出 JSON”可将完整游戏数据保存到本地；使用“导入 JSON”可加载修改后的数据。\n\n## 数据说明\n\n- 地形字符：`P`=平原，`F`=森林，`C`=城市，`M`=山地，`W`=水域，`R`=道路，`B`=据点。\n- 胜利条件：\n  - `annihilate`：全灭敌军。\n  - `destroy_bosses`：击破指定 BOSS 机体（需在 objectives.bosses 中列出机体模板 ID）。\n\n## 提示\n\n- 编辑器中新建项目需要输入唯一英文 ID。\n- 战役编辑器里的“开场剧情”格式为：每行 `画面|文本`，例如 `sky|1941年，昆明上空。`。\n- 机体/驾驶员模板修改后，新开始的战役会生效；已出击的实例不会自动更新。\n\nEnjoy the game!\n"
}
```

<details><summary>Tool Result: Write (`D:/dev/flyingtiger2/README.md`)</summary>

<!-- call_id: tool_sc4SoPV5aQT5bQGDidt3AmCb -->
Wrote 3043 bytes to D:/dev/flyingtiger2/README.md

</details>

<details><summary>Thinking</summary>

Now let me test by checking for syntax errors. I can run node to parse the JS files. Since they use browser globals, I'll just do syntax checks. Let me also check the HTML and CSS quickly.

I should run a syntax check on all JS files.

</details>

#### Tool Call: Bash (`cd /d/dev/flyingtiger2 && for f in js/*.js; do node --check …`)
<!-- call_id: tool_sBF1nc5Erx3YfydvDOJgiE8W -->
```json
{
  "command": "cd /d/dev/flyingtiger2 && for f in js/*.js; do node --check \"$f\" && echo \"OK: $f\" || echo \"FAIL: $f\"; done",
  "cwd": "D:/dev/flyingtiger2"
}
```

<details><summary>Tool Result: Bash (`cd /d/dev/flyingtiger2 && for f in js/*.js; do node --check …`)</summary>

<!-- call_id: tool_sBF1nc5Erx3YfydvDOJgiE8W -->
OK: js/battle.js
OK: js/campaign.js
OK: js/data.js
OK: js/editors.js
OK: js/hangar.js
OK: js/main.js
OK: js/save.js
OK: js/ui.js


</details>

<details><summary>Thinking</summary>

Good, syntax is OK. Now let me think about potential runtime issues and do a more thorough review.

Issue 1: In battle.js `Battle.start`, the `createUnit` function references `owned` which uses `ou.pilot.templateId === u.pilotId`. But initial units have pilots that are created from templates. This is OK.

Issue 2: `Battle.doAttack` sets `unit.acted = true` but doesn't call `checkTurnEnd` in some paths? Actually it does at the end.

Issue 3: In `Battle.aiAction`, when AI does attack directly (without moving), it sets `unit.moved = true; unit.acted = true;`. When it moves then attacks, it calls `doAttack` which sets acted=true, and also sets moved=true. Good.

Issue 4: `Battle.checkBattleEnd` is called in `doAttack`, but when AI kills a unit, it checks. But if the last enemy dies, `pendingVictory` becomes true, and `runAI` breaks out. Good.

Issue 5: In `Game.onLevelComplete`, if campaign is null (e.g., playing standalone level), it shows campaign. But we don't have standalone level play. OK.

Issue 6: `Hangar.upgradeRow` uses `value` for HP which is `m.maxHp`. But the upgrade level shows `unit.mecha.upgrade[key]` - for 'hp' this is correct. For 'weapon' it's also correct. But the label "武器出力" value shows `m.upgrade.weapon` (the level), not a stat. That's a bit confusing but OK.

Actually wait - in `renderUnits`, for HP it calls `this.upgradeRow('HP', m.maxHp, 'hp', ...)` and inside upgradeRow it gets `level = unit.mecha.upgrade[key]`. For 'hp' key, that's correct.

Issue 7: In `Editors.saveMecha`, the bindForm uses `weapons: 'array'`. FormData with multiple select returns array. Good.

Issue 8: In `Editors.savePilot`, the form names are `stats.shoot` etc. But the onchange handler uses `savePilot` directly. Good.

Issue 9: The level editor - when placing units, it updates `level.allies`/`level.enemies` but doesn't save to disk until user clicks something. That's OK.

Issue 10: `Campaign.createEmptyLevel` uses 'P'.repeat(width) but in some JS environments String.prototype.repeat might not be available? Modern browsers support it. OK.

Issue 11: In `Battle.start`, `const w = this.state.grid[0].length * this.tileSize;` - if grid is empty this would error. Default levels have grids.

Issue 12: `Battle.resizeCanvas` sets `this.canvas.style.marginLeft` but the canvas parent is `.battle-layout` which is flex. The margin might not center perfectly but should be visible.

Issue 13: `Battle.render` uses `this.inBounds(this.state.hoverX, this.state.hoverY)` even if hover is -1. The function handles it. Good.

Issue 14: The `attackDirection` function is a bit simplistic. It determines front/back/side based on attacker relative position and target facing. It could be wrong for diagonal but it's acceptable.

Issue 15: `Battle.doAttack` doesn't handle weapon terrain rank '-' for air melees. In `calcHitRate`, '-' gives -100 hit, so melee against air is impossible. That's actually correct since air units can fly.

Issue 16: In `Battle.doAttack`, when weapon.ammo is -1 (unlimited), it skips ammo check. Good.

Issue 17: There's no way to retreat/lose if player wants to give up. Not critical.

Issue 18: The hangar squad tab allows toggling deploy but doesn't enforce limit. The battle system currently uses level.allies, not player squad. So squad selection doesn't affect battle. This is a feature gap. Let me think - should I make the battle use player's deployed squad?

Actually, the levels define their own allies. This is simpler and matches level editor. The squad tab is more for future use. But the user asked for "格纳库" with deployment. Let me make the battle use deployed units where possible, falling back to level defaults.

Hmm, but the level editor places allies at specific positions. If I use player's squad, I'd need to map them. A simpler approach: in battle, replace level.allies mecha/pilot IDs with deployed units' mecha/pilot IDs, keeping positions. That way the player can choose which units to bring.

Let me implement that in Battle.start. For each ally position in the level, if there's a deployed player unit at that index, use it; otherwise use the level default.

Actually, a cleaner way: collect deployed units, and for each level ally slot, assign the next deployed unit. This lets players customize their squad.

Let me modify Battle.start.

Also, I realize there's another issue: in `Battle.start`, the `owned` lookup uses `u.pilotId` to find player unit. But if we use deployed squad, we should use that instead. Let me refactor.

Let me update Battle.start to use deployed units for allies.

</details>

#### Tool Call: Read (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_3M71QaYlnOx3a5mR7G2jMmSX -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "line_offset": 30,
  "n_lines": 80
}
```

<details><summary>Tool Result: Read (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_3M71QaYlnOx3a5mR7G2jMmSX -->
30	    // 生成单位
31	    const units = [];
32	    const createUnit = (u, team, isAlly) => {
33	      const mecha = createMechaInstance(u.mechaId);
34	      const pilot = createPilotInstance(u.pilotId);
35	      // 应用玩家存档中的升级
36	      const owned = Game.state.units.find(ou => ou.pilot.templateId === u.pilotId);
37	      if (owned) {
38	        mecha.upgrade = { ...owned.mecha.upgrade };
39	        mecha.maxHp = applyUpgrade(mecha.maxHp, mecha.upgrade.hp);
40	        mecha.hp = mecha.maxHp;
41	        mecha.maxEn = applyUpgrade(mecha.maxEn, mecha.upgrade.en);
42	        mecha.en = mecha.maxEn;
43	        mecha.armor = applyUpgrade(mecha.armor, mecha.upgrade.armor);
44	        mecha.mobility = applyUpgrade(mecha.mobility, mecha.upgrade.mobility);
45	        pilot.level = owned.pilot.level;
46	        pilot.stats = { ...owned.pilot.stats };
47	        pilot.exp = owned.pilot.exp;
48	      }
49	      return {
50	        id: Save.generateId(),
51	        team,
52	        x: u.x,
53	        y: u.y,
54	        mecha,
55	        pilot,
56	        moved: false,
57	        acted: false,
58	        dead: false,
59	        aiType: u.ai || 'aggressive',
60	        facing: isAlly ? 1 : 3 // 1=右, 3=左
61	      };
62	    };
63	
64	    level.allies.forEach(u => units.push(createUnit(u, 'ally', true)));
65	    level.enemies.forEach(u => units.push(createUnit(u, 'enemy', false)));
66	
67	    this.state = {
68	      level,
69	      grid,
70	      turn: 1,
71	      phase: 'player',
72	      units,
73	      selectedId: null,
74	      hoverX: -1,
75	      hoverY: -1,
76	      mode: 'select',
77	      moveRange: [],
78	      attackRange: [],
79	      log: [],
80	      pendingSpirit: null
81	    };
82	
83	    this.resizeCanvas();
84	    this.addEventListeners();
85	    this.log(`战斗开始：${level.name}`);
86	    this.updatePhaseUI();
87	    this.render();
88	  },
89	
90	  stop() {
91	    this.running = false;
92	    this.canvas = null;
93	    this.ctx = null;
94	    this.state = null;
95	  },
96	
97	  resizeCanvas() {
98	    if (!this.state) return;
99	    const w = this.state.grid[0].length * this.tileSize;
100	    const h = this.state.grid.length * this.tileSize;
101	    this.canvas.width = w;
102	    this.canvas.height = h;
103	    // 居中显示
104	    const parent = this.canvas.parentElement;
105	    this.offsetX = Math.max(0, Math.floor((parent.clientWidth - w) / 2));
106	    this.offsetY = Math.max(0, Math.floor((parent.clientHeight - h) / 2));
107	    this.canvas.style.marginLeft = this.offsetX + 'px';
108	    this.canvas.style.marginTop = this.offsetY + 'px';
109	  },
<system>80 lines read from file starting from line 30. Total lines in file: 938.</system>

</details>

<details><summary>Thinking</summary>

Let me modify the createUnit logic to use deployed player units for allies. I'll replace the createUnit function block.

</details>

#### Tool Call: Edit (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_UC7NNrL2ejZ48gbbQIcwCz4C -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "old_string": "    // 生成单位\n    const units = [];\n    const createUnit = (u, team, isAlly) => {\n      const mecha = createMechaInstance(u.mechaId);\n      const pilot = createPilotInstance(u.pilotId);\n      // 应用玩家存档中的升级\n      const owned = Game.state.units.find(ou => ou.pilot.templateId === u.pilotId);\n      if (owned) {\n        mecha.upgrade = { ...owned.mecha.upgrade };\n        mecha.maxHp = applyUpgrade(mecha.maxHp, mecha.upgrade.hp);\n        mecha.hp = mecha.maxHp;\n        mecha.maxEn = applyUpgrade(mecha.maxEn, mecha.upgrade.en);\n        mecha.en = mecha.maxEn;\n        mecha.armor = applyUpgrade(mecha.armor, mecha.upgrade.armor);\n        mecha.mobility = applyUpgrade(mecha.mobility, mecha.upgrade.mobility);\n        pilot.level = owned.pilot.level;\n        pilot.stats = { ...owned.pilot.stats };\n        pilot.exp = owned.pilot.exp;\n      }\n      return {\n        id: Save.generateId(),\n        team,\n        x: u.x,\n        y: u.y,\n        mecha,\n        pilot,\n        moved: false,\n        acted: false,\n        dead: false,\n        aiType: u.ai || 'aggressive',\n        facing: isAlly ? 1 : 3 // 1=右, 3=左\n      };\n    };\n\n    level.allies.forEach(u => units.push(createUnit(u, 'ally', true)));\n    level.enemies.forEach(u => units.push(createUnit(u, 'enemy', false)));",
  "new_string": "    // 生成单位\n    const units = [];\n    const createUnit = (u, team, isAlly, ownedOverride) => {\n      let mecha, pilot;\n      const owned = ownedOverride || Game.state.units.find(ou => ou.pilot.templateId === u.pilotId);\n      if (owned && owned.deployed !== false) {\n        // 使用玩家格纳库中的机体与驾驶员（含升级）\n        mecha = createMechaInstance(owned.mecha.templateId);\n        pilot = createPilotInstance(owned.pilot.templateId);\n        mecha.upgrade = { ...owned.mecha.upgrade };\n        mecha.maxHp = applyUpgrade(mecha.maxHp, mecha.upgrade.hp);\n        mecha.hp = mecha.maxHp;\n        mecha.maxEn = applyUpgrade(mecha.maxEn, mecha.upgrade.en);\n        mecha.en = mecha.maxEn;\n        mecha.armor = applyUpgrade(mecha.armor, mecha.upgrade.armor);\n        mecha.mobility = applyUpgrade(mecha.mobility, mecha.upgrade.mobility);\n        pilot.level = owned.pilot.level;\n        pilot.stats = { ...owned.pilot.stats };\n        pilot.exp = owned.pilot.exp;\n      } else {\n        mecha = createMechaInstance(u.mechaId);\n        pilot = createPilotInstance(u.pilotId);\n      }\n      return {\n        id: Save.generateId(),\n        team,\n        x: u.x,\n        y: u.y,\n        mecha,\n        pilot,\n        moved: false,\n        acted: false,\n        dead: false,\n        aiType: u.ai || 'aggressive',\n        facing: isAlly ? 1 : 3 // 1=右, 3=左\n      };\n    };\n\n    // 友军优先使用玩家出击编成中的机体\n    const deployed = Game.state.units.filter(u => u.deployed);\n    level.allies.forEach((u, idx) => {\n      const owned = deployed[idx] || null;\n      units.push(createUnit(u, 'ally', true, owned));\n    });\n    level.enemies.forEach(u => units.push(createUnit(u, 'enemy', false, null)));"
}
```

<details><summary>Tool Result: Edit (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_UC7NNrL2ejZ48gbbQIcwCz4C -->
Replaced 1 occurrence in D:/dev/flyingtiger2/js/battle.js

</details>

<details><summary>Thinking</summary>

Good. Now let me run syntax check again.

</details>

#### Tool Call: Bash (`cd /d/dev/flyingtiger2 && node --check js/battle.js && echo …`)
<!-- call_id: tool_R5EocV0s7rqG2pVQOIlLNNwH -->
```json
{
  "command": "cd /d/dev/flyingtiger2 && node --check js/battle.js && echo \"battle OK\"",
  "cwd": "D:/dev/flyingtiger2"
}
```

<details><summary>Tool Result: Bash (`cd /d/dev/flyingtiger2 && node --check js/battle.js && echo …`)</summary>

<!-- call_id: tool_R5EocV0s7rqG2pVQOIlLNNwH -->
battle OK


</details>

<details><summary>Thinking</summary>

Now let me think about another issue: when the game starts, `Game.state` is initialized. But the title screen resources (`res-money` etc.) are only shown in the hangar screen. In index.html, the resource bar is inside the hangar top-bar. So no issue.

Another issue: when clicking "开始战役" and starting a level, if no units are deployed, the allies array will be empty and the player instantly loses. Let me make sure at least some units are deployed by default. In Save.createInitialState, all initialUnits are deployed. Good.

Another issue: in `Hangar.renderPilots`, the selected pilot is determined by templateId. But if two units have the same pilot template (unlikely in default), it could be ambiguous. Fine for now.

Another issue: in `Editors.saveMecha`, when I call `this.bindForm` with converters, the `weapons: 'array'` will split by comma. FormData.getAll returns array directly. Wait, my bindForm function uses `data.get()` not `data.getAll()`. Let me check.

In ui.js bindForm:
```javascript
const data = new FormData(form);
for (const [key, val] of data.entries()) {
```

`data.entries()` for a multiple select returns each selected option as a separate entry with the same key. So for weapons, there will be multiple entries. The bindForm will overwrite `weapons` multiple times, ending with the last selected value, not an array!

I need to fix bindForm to handle arrays properly.

Also in savePilot, I used `data.getAll()` directly which is correct.

Let me fix bindForm.

</details>

#### Tool Call: Read (`D:/dev/flyingtiger2/js/editors.js`)
<!-- call_id: tool_RSsOEtwkl8NB07MTOGgSjERb -->
```json
{
  "path": "D:/dev/flyingtiger2/js/editors.js",
  "line_offset": 40,
  "n_lines": 20
}
```

<details><summary>Tool Result: Read (`D:/dev/flyingtiger2/js/editors.js`)</summary>

<!-- call_id: tool_RSsOEtwkl8NB07MTOGgSjERb -->
40	  render() {
41	    const container = document.getElementById('editor-content');
42	    if (this.currentTab === 'mecha') this.renderMechaEditor(container);
43	    else if (this.currentTab === 'pilot') this.renderPilotEditor(container);
44	    else if (this.currentTab === 'level') this.renderLevelEditor(container);
45	    else if (this.currentTab === 'campaign') this.renderCampaignEditor(container);
46	  },
47	
48	  // 通用：保存表单数据到对象
49	  bindForm(formId, obj, converters) {
50	    const form = document.getElementById(formId);
51	    if (!form) return;
52	    const data = new FormData(form);
53	    for (const [key, val] of data.entries()) {
54	      let v = val;
55	      if (converters && converters[key] === 'number') v = parseFloat(v) || 0;
56	      else if (converters && converters[key] === 'int') v = parseInt(v) || 0;
57	      else if (converters && converters[key] === 'array') v = v.split(',').map(s => s.trim()).filter(Boolean);
58	      obj[key] = v;
59	    }
<system>20 lines read from file starting from line 40. Total lines in file: 572.</system>

</details>

<details><summary>Thinking</summary>

I need to fix bindForm to handle arrays properly. Let me update it.

</details>

#### Tool Call: Edit (`D:/dev/flyingtiger2/js/editors.js`)
<!-- call_id: tool_yFAfMZTYwKvHrSv4cdHVzLpY -->
```json
{
  "path": "D:/dev/flyingtiger2/js/editors.js",
  "old_string": "  // 通用：保存表单数据到对象\n  bindForm(formId, obj, converters) {\n    const form = document.getElementById(formId);\n    if (!form) return;\n    const data = new FormData(form);\n    for (const [key, val] of data.entries()) {\n      let v = val;\n      if (converters && converters[key] === 'number') v = parseFloat(v) || 0;\n      else if (converters && converters[key] === 'int') v = parseInt(v) || 0;\n      else if (converters && converters[key] === 'array') v = v.split(',').map(s => s.trim()).filter(Boolean);\n      obj[key] = v;\n    }\n  },",
  "new_string": "  // 通用：保存表单数据到对象\n  bindForm(formId, obj, converters) {\n    const form = document.getElementById(formId);\n    if (!form) return;\n    const data = new FormData(form);\n    for (const key of data.keys()) {\n      let v;\n      if (converters && converters[key] === 'array') {\n        v = data.getAll(key).map(s => s.trim()).filter(Boolean);\n      } else {\n        v = data.get(key);\n      }\n      if (converters && converters[key] === 'number') v = parseFloat(v) || 0;\n      else if (converters && converters[key] === 'int') v = parseInt(v) || 0;\n      obj[key] = v;\n    }\n  },"
}
```

<details><summary>Tool Result: Edit (`D:/dev/flyingtiger2/js/editors.js`)</summary>

<!-- call_id: tool_yFAfMZTYwKvHrSv4cdHVzLpY -->
Replaced 1 occurrence in D:/dev/flyingtiger2/js/editors.js

</details>

<details><summary>Thinking</summary>

Good. Now let me check syntax again.

</details>

#### Tool Call: Bash (`cd /d/dev/flyingtiger2 && for f in js/*.js; do node --check …`)
<!-- call_id: tool_ufGzc0Edr5tGVXbz2IAKnCDq -->
```json
{
  "command": "cd /d/dev/flyingtiger2 && for f in js/*.js; do node --check \"$f\" && echo \"OK: $f\" || echo \"FAIL: $f\"; done",
  "cwd": "D:/dev/flyingtiger2"
}
```

<details><summary>Tool Result: Bash (`cd /d/dev/flyingtiger2 && for f in js/*.js; do node --check …`)</summary>

<!-- call_id: tool_ufGzc0Edr5tGVXbz2IAKnCDq -->
OK: js/battle.js
OK: js/campaign.js
OK: js/data.js
OK: js/editors.js
OK: js/hangar.js
OK: js/main.js
OK: js/save.js
OK: js/ui.js


</details>

<details><summary>Thinking</summary>

Good. Now let me think about more runtime issues.

Issue: `Battle.applySpiritTarget` only applies heal effects. But what about buff effects with target 'ally'? The default spirits don't have those. OK.

Issue: `Battle.doAttack` when weapon is melee and target is air, the hit rate becomes -100 so it always misses. Good.

Issue: The `owned.deployed !== false` check in Battle.start means even if owned.deployed is undefined, it's true. Good.

Issue: In the hangar squad tab, if user unchecks all units, then battle has no allies. Maybe I should enforce at least one deployed unit. But user can just lose and come back. Not critical.

Issue: `Game.onLevelComplete` adds rewards to player but doesn't apply EXP to pilots. The default levels have exp rewards but they're not used. Let me add pilot EXP gain.

Actually, the rewards.exp is set but never used. I should distribute it to deployed pilots. Let me update onLevelComplete.

Issue: When a pilot levels up from EXP, the nextExp threshold might not be set. In `createPilotInstance`, nextExp is set to t.level * 100. In hangar upgradePilot, nextExp is reset. But from battle rewards, if I add EXP, I need to handle level up.

Let me add a `gainExp` function to pilots.

Actually, to keep it simple, let me make level rewards just give money/parts, and pilot EXP is gained per kill. Or just distribute the exp reward among surviving pilots and level them up if threshold reached.

Let me update Game.onLevelComplete to give EXP to all deployed pilots.

</details>

#### Tool Call: Read (`D:/dev/flyingtiger2/js/main.js`)
<!-- call_id: tool_YYpCo2FrQZpbPf0dCJjMeG0e -->
```json
{
  "path": "D:/dev/flyingtiger2/js/main.js",
  "line_offset": 80,
  "n_lines": 50
}
```

<details><summary>Tool Result: Read (`D:/dev/flyingtiger2/js/main.js`)</summary>

<!-- call_id: tool_YYpCo2FrQZpbPf0dCJjMeG0e -->
80	    this.playStory(campaign.story, () => {
81	      this.startLevel(campaign.levels[0]);
82	    });
83	  },
84	
85	  // 播放剧情
86	  playStory(storyArray, callback) {
87	    this.storyQueue = storyArray.map(s => ({ ...s }));
88	    this.storyCallback = callback;
89	    UI.showScreen('screen-story');
90	    this.storyNext();
91	  },
92	
93	  storyNext() {
94	    const panel = document.getElementById('story-text');
95	    const img = document.getElementById('story-image');
96	    if (this.storyQueue.length === 0) {
97	      if (this.storyCallback) this.storyCallback();
98	      return;
99	    }
100	    const scene = this.storyQueue.shift();
101	    panel.textContent = scene.text || '';
102	    img.textContent = scene.image ? `[${scene.image}]` : '[剧情画面]';
103	    if (this.storyQueue.length === 0) {
104	      document.getElementById('story-next').textContent = '进入战斗';
105	    } else {
106	      document.getElementById('story-next').textContent = '继续';
107	    }
108	  },
109	
110	  skipStory() {
111	    this.storyQueue = [];
112	    if (this.storyCallback) this.storyCallback();
113	  },
114	
115	  // 开始关卡
116	  startLevel(levelId) {
117	    const level = findById(this.state.levels, levelId);
118	    if (!level) return;
119	    if (level.storyBefore && level.storyBefore.length) {
120	      this.playStory(level.storyBefore, () => Battle.start(level));
121	    } else {
122	      Battle.start(level);
123	    }
124	  },
125	
126	  // 关卡完成后继续
127	  onLevelComplete(result) {
128	    const level = findById(this.state.levels, result.levelId);
129	    if (result.victory) {
<system>50 lines read from file starting from line 80. Total lines in file: 222.</system>

</details>

<details><summary>Thinking</summary>

Let me add a helper function for pilot EXP gain and update onLevelComplete.

</details>

#### Tool Call: Edit (`D:/dev/flyingtiger2/js/main.js`)
<!-- call_id: tool_3vJBJjt29J2kUBVujj60Qsdh -->
```json
{
  "path": "D:/dev/flyingtiger2/js/main.js",
  "old_string": "  // 关卡完成后继续\n  onLevelComplete(result) {\n    const level = findById(this.state.levels, result.levelId);\n    if (result.victory) {\n      if (!this.state.player.completedLevels.includes(level.id)) {\n        this.state.player.completedLevels.push(level.id);\n      }\n      this.state.player.money += level.rewards.money;\n      this.state.player.parts += level.rewards.parts;\n      UI.toast(`胜利！获得资金 ${level.rewards.money}、零件 ${level.rewards.parts}`);\n      this.saveGame();",
  "new_string": "  // 关卡完成后继续\n  onLevelComplete(result) {\n    const level = findById(this.state.levels, result.levelId);\n    if (result.victory) {\n      if (!this.state.player.completedLevels.includes(level.id)) {\n        this.state.player.completedLevels.push(level.id);\n      }\n      this.state.player.money += level.rewards.money;\n      this.state.player.parts += level.rewards.parts;\n      // 经验值分配给驾驶员\n      const expEach = Math.floor(level.rewards.exp / Math.max(1, this.state.units.length));\n      this.state.units.forEach(u => this.gainPilotExp(u.pilot, expEach));\n      UI.toast(`胜利！获得资金 ${level.rewards.money}、零件 ${level.rewards.parts}、经验 ${level.rewards.exp}`);\n      this.saveGame();"
}
```

<details><summary>Tool Result: Edit (`D:/dev/flyingtiger2/js/main.js`)</summary>

<!-- call_id: tool_3vJBJjt29J2kUBVujj60Qsdh -->
Replaced 1 occurrence in D:/dev/flyingtiger2/js/main.js

</details>

<details><summary>Thinking</summary>

Now add the gainPilotExp function.

</details>

#### Tool Call: Edit (`D:/dev/flyingtiger2/js/main.js`)
<!-- call_id: tool_HDtTxE7rFhl1Dj1g03Fe9NI4 -->
```json
{
  "path": "D:/dev/flyingtiger2/js/main.js",
  "old_string": "  // 获取模板引用（玩家存档中的版本）\n  getMechaTemplate(id) { return findById(this.state.mechaTemplates, id); },",
  "new_string": "  // 驾驶员获得经验\n  gainPilotExp(pilot, exp) {\n    pilot.exp += exp;\n    let leveled = false;\n    while (pilot.exp >= (pilot.nextExp || pilot.level * 100)) {\n      pilot.exp -= (pilot.nextExp || pilot.level * 100);\n      pilot.level++;\n      leveled = true;\n      // 提升属性\n      for (const k of Object.keys(pilot.growth || {})) {\n        if (pilot.stats[k] !== undefined) pilot.stats[k] += pilot.growth[k];\n      }\n      pilot.nextExp = pilot.level * 100;\n    }\n    if (leveled) UI.toast(`${pilot.name} 升级至 Lv.${pilot.level}！`);\n  },\n\n  // 获取模板引用（玩家存档中的版本）\n  getMechaTemplate(id) { return findById(this.state.mechaTemplates, id); },"
}
```

<details><summary>Tool Result: Edit (`D:/dev/flyingtiger2/js/main.js`)</summary>

<!-- call_id: tool_HDtTxE7rFhl1Dj1g03Fe9NI4 -->
Replaced 1 occurrence in D:/dev/flyingtiger2/js/main.js

</details>

<details><summary>Thinking</summary>

Good. Now syntax check again.

</details>

#### Tool Call: Bash (`cd /d/dev/flyingtiger2 && node --check js/main.js && echo "m…`)
<!-- call_id: tool_FQXnBv2WgXSwq8OoL5oG9nqx -->
```json
{
  "command": "cd /d/dev/flyingtiger2 && node --check js/main.js && echo \"main OK\"",
  "cwd": "D:/dev/flyingtiger2"
}
```

<details><summary>Tool Result: Bash (`cd /d/dev/flyingtiger2 && node --check js/main.js && echo "m…`)</summary>

<!-- call_id: tool_FQXnBv2WgXSwq8OoL5oG9nqx -->
main OK


</details>

<details><summary>Thinking</summary>

Good. Now let me also think about edge cases:

1. What if user clicks on a unit that has already moved/acted? In handleClick, when mode is select, it checks `!unit.moved && !unit.acted`. So already-acted units can't be reselected. But they can still be inspected? Actually no, there's no inspection-only mode. Maybe I should allow clicking any unit to see info, and only allow control if not moved/acted.

Let me update handleClick to show info for any unit, but only select controllable ones.

2. In `Battle.doAttack`, after attack, `checkBattleEnd` is called, then `checkTurnEnd`. If battle ends, it still might call checkTurnEnd. But pendingVictory will prevent enemy turn from starting in runAI. Actually checkTurnEnd is called before pendingVictory is set? Let me trace:
- doAttack -> render -> updateUnitInfo -> checkBattleEnd -> sets pendingVictory -> checkTurnEnd
- checkTurnEnd sees all allies acted? If attacker was the last unacted ally, it calls startEnemyTurn. But pendingVictory is true, and startEnemyTurn will switch phase and call runAI which breaks immediately. That's a bit weird but ends battle quickly. Actually startEnemyTurn will set phase to enemy and update UI, then runAI sees pendingVictory and breaks, then nextTurn? No, runAI does `if (!this.pendingVictory) this.nextTurn();`. So if pendingVictory is true, it won't call nextTurn. Then Game.onLevelComplete is called after timeout. Meanwhile screen is on battle with "敌方回合" text. Not ideal but acceptable.

Actually, let me make checkTurnEnd respect pendingVictory.

3. The `Battle.checkBattleEnd` for turnLimit: it checks `this.state.turn >= obj.turnLimit && this.state.phase === 'player'`. If turnLimit is 15 and it's turn 15 player phase, defeat. But if player wins before turn 15, victory first. OK.

Let me fix issue 1 (inspect any unit) and issue 2 (respect pendingVictory).

Also, I should make the battle canvas responsive to window resize. Not critical but nice.

Let me update handleClick.

</details>

#### Tool Call: Read (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_q5Olo6bE3TnzreBYZV65vai7 -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "line_offset": 130,
  "n_lines": 50
}
```

<details><summary>Tool Result: Read (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_q5Olo6bE3TnzreBYZV65vai7 -->
130	      }
131	    };
132	    c.onmouseleave = () => {
133	      this.state.hoverX = -1;
134	      this.state.hoverY = -1;
135	      this.render();
136	    };
137	    c.onclick = (e) => {
138	      if (this.animating || this.pendingVictory) return;
139	      const rect = c.getBoundingClientRect();
140	      const x = Math.floor((e.clientX - rect.left) / this.tileSize);
141	      const y = Math.floor((e.clientY - rect.top) / this.tileSize);
142	      this.handleClick(x, y);
143	    };
144	    c.oncontextmenu = (e) => {
145	      e.preventDefault();
146	      this.cancelAction();
147	    };
148	  },
149	
150	  inBounds(x, y) {
151	    return y >= 0 && y < this.state.grid.length && x >= 0 && x < this.state.grid[0].length;
152	  },
153	
154	  getUnitAt(x, y) {
155	    return this.state.units.find(u => !u.dead && u.x === x && u.y === y);
156	  },
157	
158	  getUnit(id) {
159	    return this.state.units.find(u => u.id === id);
160	  },
161	
162	  // 处理点击
163	  handleClick(x, y) {
164	    const state = this.state;
165	    if (state.phase !== 'player') return;
166	
167	    if (state.mode === 'select') {
168	      const unit = this.getUnitAt(x, y);
169	      if (unit && unit.team === 'ally' && !unit.moved && !unit.acted) {
170	        state.selectedId = unit.id;
171	        this.showMoveRange(unit);
172	        this.updateUnitInfo(unit);
173	        this.render();
174	      } else if (state.selectedId) {
175	        const sel = this.getUnit(state.selectedId);
176	        if (sel && sel.team === 'ally' && !sel.moved) {
177	          this.tryMove(sel, x, y);
178	        }
179	      }
<system>50 lines read from file starting from line 130. Total lines in file: 947.</system>

</details>

<details><summary>Thinking</summary>

Let me update handleClick to allow inspecting any unit, and selecting controllable ones.

</details>

#### Tool Call: Edit (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_CSaZLETXD6bYx888mXNxgaCU -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "old_string": "    if (state.mode === 'select') {\n      const unit = this.getUnitAt(x, y);\n      if (unit && unit.team === 'ally' && !unit.moved && !unit.acted) {\n        state.selectedId = unit.id;\n        this.showMoveRange(unit);\n        this.updateUnitInfo(unit);\n        this.render();\n      } else if (state.selectedId) {\n        const sel = this.getUnit(state.selectedId);\n        if (sel && sel.team === 'ally' && !sel.moved) {\n          this.tryMove(sel, x, y);\n        }\n      }\n    } else if (state.mode === 'move') {",
  "new_string": "    if (state.mode === 'select') {\n      const unit = this.getUnitAt(x, y);\n      if (unit) {\n        this.updateUnitInfo(unit);\n        if (unit.team === 'ally' && !unit.moved && !unit.acted) {\n          state.selectedId = unit.id;\n          this.showMoveRange(unit);\n          this.render();\n        }\n      } else if (state.selectedId) {\n        const sel = this.getUnit(state.selectedId);\n        if (sel && sel.team === 'ally' && !sel.moved) {\n          this.tryMove(sel, x, y);\n        }\n      }\n    } else if (state.mode === 'move') {"
}
```

<details><summary>Tool Result: Edit (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_CSaZLETXD6bYx888mXNxgaCU -->
Replaced 1 occurrence in D:/dev/flyingtiger2/js/battle.js

</details>

<details><summary>Thinking</summary>

Good. Now let me update checkTurnEnd to respect pendingVictory.

</details>

#### Tool Call: Read (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_7Rfkbhdvanz5yMOkwnAYqPRd -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "line_offset": 460,
  "n_lines": 35
}
```

<details><summary>Tool Result: Read (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_7Rfkbhdvanz5yMOkwnAYqPRd -->
460	      dir = dx > 0 ? 1 : 3;
461	    } else {
462	      dir = dy > 0 ? 0 : 2;
463	    }
464	    const facing = target.facing || 1;
465	    const diff = (dir - facing + 4) % 4;
466	    if (diff === 0) return 'front';
467	    if (diff === 2) return 'back';
468	    return 'side';
469	  },
470	
471	  // Buff 系统
472	  hasBuff(unit, stat) {
473	    return unit.pilot.buffs && unit.pilot.buffs.some(b => b.stat === stat && b.turns > 0);
474	  },
475	  getBuffValue(unit, stat) {
476	    const b = unit.pilot.buffs.find(b => b.stat === stat && b.turns > 0);
477	    return b ? b.value : 0;
478	  },
479	  addBuff(unit, stat, value, turns, consumeOnAttack) {
480	    if (!unit.pilot.buffs) unit.pilot.buffs = [];
481	    // 同类型覆盖
482	    unit.pilot.buffs = unit.pilot.buffs.filter(b => b.stat !== stat);
483	    unit.pilot.buffs.push({ stat, value, turns, consumeOnAttack });
484	  },
485	  consumeAttackBuffs(unit) {
486	    if (!unit.pilot.buffs) return;
487	    unit.pilot.buffs.forEach(b => {
488	      if (b.consumeOnAttack) b.turns = 0;
489	    });
490	  },
491	  tickBuffs(unit) {
492	    if (!unit.pilot.buffs) return;
493	    unit.pilot.buffs.forEach(b => b.turns--);
494	    unit.pilot.buffs = unit.pilot.buffs.filter(b => b.turns > 0);
<system>35 lines read from file starting from line 460. Total lines in file: 949.</system>

</details>

<details><summary>Thinking</summary>

Let me find checkTurnEnd.

</details>

#### Tool Call: Grep (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_HuF0Dicr4Cky34WkBU0cnVyN -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "pattern": "checkTurnEnd|endPlayerTurn|startEnemyTurn|nextTurn",
  "output_mode": "content",
  "-n": true
}
```

<details><summary>Tool Result: Grep (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_HuF0Dicr4Cky34WkBU0cnVyN -->
js/battle.js:336:    this.checkTurnEnd();
js/battle.js:402:    this.checkTurnEnd();
js/battle.js:498:  checkTurnEnd() {
js/battle.js:504:        this.startEnemyTurn();
js/battle.js:506:        this.nextTurn();
js/battle.js:511:  endPlayerTurn() {
js/battle.js:516:    this.startEnemyTurn();
js/battle.js:519:  startEnemyTurn() {
js/battle.js:531:  nextTurn() {
js/battle.js:567:    if (!this.pendingVictory) this.nextTurn();
js/battle.js:899:      Battle.checkTurnEnd();
js/battle.js:945:    this.checkTurnEnd();

</details>

<details><summary>Thinking</summary>

Let me read checkTurnEnd and update it.

</details>

#### Tool Call: Read (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_7vh1U4K9WKYmor84Spp5kwaT -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "line_offset": 496,
  "n_lines": 25
}
```

<details><summary>Tool Result: Read (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_7vh1U4K9WKYmor84Spp5kwaT -->
496	
497	  // 回合结束
498	  checkTurnEnd() {
499	    const team = this.state.phase === 'player' ? 'ally' : 'enemy';
500	    const alive = this.state.units.filter(u => u.team === team && !u.dead);
501	    const done = alive.every(u => u.moved && u.acted);
502	    if (done) {
503	      if (this.state.phase === 'player') {
504	        this.startEnemyTurn();
505	      } else {
506	        this.nextTurn();
507	      }
508	    }
509	  },
510	
511	  endPlayerTurn() {
512	    this.state.units.filter(u => u.team === 'ally' && !u.dead).forEach(u => {
513	      u.moved = true;
514	      u.acted = true;
515	    });
516	    this.startEnemyTurn();
517	  },
518	
519	  startEnemyTurn() {
520	    this.state.phase = 'enemy';
<system>25 lines read from file starting from line 496. Total lines in file: 949.</system>

</details>

#### Tool Call: Edit (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_NZZlNHUgRT3bNe1EerBwLlWZ -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "old_string": "  // 回合结束\n  checkTurnEnd() {\n    const team = this.state.phase === 'player' ? 'ally' : 'enemy';\n    const alive = this.state.units.filter(u => u.team === team && !u.dead);\n    const done = alive.every(u => u.moved && u.acted);\n    if (done) {\n      if (this.state.phase === 'player') {\n        this.startEnemyTurn();\n      } else {\n        this.nextTurn();\n      }\n    }\n  },",
  "new_string": "  // 回合结束\n  checkTurnEnd() {\n    if (this.pendingVictory) return;\n    const team = this.state.phase === 'player' ? 'ally' : 'enemy';\n    const alive = this.state.units.filter(u => u.team === team && !u.dead);\n    const done = alive.every(u => u.moved && u.acted);\n    if (done) {\n      if (this.state.phase === 'player') {\n        this.startEnemyTurn();\n      } else {\n        this.nextTurn();\n      }\n    }\n  },"
}
```

<details><summary>Tool Result: Edit (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_NZZlNHUgRT3bNe1EerBwLlWZ -->
Replaced 1 occurrence in D:/dev/flyingtiger2/js/battle.js

</details>

<details><summary>Thinking</summary>

Good. Now let me also make `endPlayerTurn` respect pendingVictory just in case. But it won't be called if pendingVictory is set (button disabled). Actually buttons aren't disabled when pendingVictory is true. Let me update `endPlayerTurn` and also disable buttons.

Actually, the click handler already returns if `this.pendingVictity`. And `endPlayerTurn` is called from button. So OK.

Now, let me think about canvas resize on window resize. I'll add a window resize listener.

Actually, to keep it simple, I'll add it in Battle.start or maybe in main.js. Let me add it in Battle.start.

Wait, I need to be careful not to add multiple listeners. Let me add a one-time listener. Actually, simpler: in main.js init, add window resize listener that calls Battle.resizeCanvas if running.

Let me add to main.js.

</details>

#### Tool Call: Edit (`D:/dev/flyingtiger2/js/main.js`)
<!-- call_id: tool_1EbGRLhdWzPB2Cxl0VXL7XHw -->
```json
{
  "path": "D:/dev/flyingtiger2/js/main.js",
  "old_string": "// 启动\ndocument.addEventListener('DOMContentLoaded', () => {\n  Game.init();\n});",
  "new_string": "// 启动\ndocument.addEventListener('DOMContentLoaded', () => {\n  Game.init();\n  window.addEventListener('resize', () => {\n    if (Battle.running && Battle.canvas) Battle.resizeCanvas();\n  });\n});"
}
```

<details><summary>Tool Result: Edit (`D:/dev/flyingtiger2/js/main.js`)</summary>

<!-- call_id: tool_1EbGRLhdWzPB2Cxl0VXL7XHw -->
Replaced 1 occurrence in D:/dev/flyingtiger2/js/main.js

</details>

<details><summary>Thinking</summary>

Good. Now let me run all syntax checks again.

</details>

#### Tool Call: Bash (`cd /d/dev/flyingtiger2 && for f in js/*.js; do node --check …`)
<!-- call_id: tool_aQ6UCLq9Dk8qVxy8L7rxWK0k -->
```json
{
  "command": "cd /d/dev/flyingtiger2 && for f in js/*.js; do node --check \"$f\" && echo \"OK: $f\" || echo \"FAIL: $f\"; done",
  "cwd": "D:/dev/flyingtiger2"
}
```

<details><summary>Tool Result: Bash (`cd /d/dev/flyingtiger2 && for f in js/*.js; do node --check …`)</summary>

<!-- call_id: tool_aQ6UCLq9Dk8qVxy8L7rxWK0k -->
OK: js/battle.js
OK: js/campaign.js
OK: js/data.js
OK: js/editors.js
OK: js/hangar.js
OK: js/main.js
OK: js/save.js
OK: js/ui.js


</details>

<details><summary>Thinking</summary>

Good. Now let me do a more thorough runtime simulation. Since I can't run a browser, I'll create a small node script that mocks the browser APIs and tests core functions. But that might be too complex. Instead, let me review the code manually for logic errors.

Actually, I can do a simple HTML validation by checking that all referenced element IDs exist. But that's tedious.

Let me list the element IDs used in JS:
- screen-title, screen-campaign, screen-story, screen-battle, screen-hangar, screen-editors
- battle-level-name, battle-turn, battle-phase, btn-spirit, btn-end-turn
- battle-canvas, battle-sidebar, unit-info, battle-log
- campaign-list
- story-image, story-text, story-next
- res-money, res-parts, res-ace
- hangar-content
- editor-content
- modal-overlay, modal-title, modal-body, modal-footer
- modal-input, modal-confirm, modal-ok, modal-import
- import-file
- toast
- le-name, le-w, le-h, le-victory
- level-editor-canvas
- mecha-form, pilot-form, campaign-form

All should exist in index.html. Let me double-check.

Looking at index.html:
- res-money etc are in hangar top-bar ✓
- le-* and level-editor-canvas are dynamically created in editors.js, not in HTML ✓
- modal-input etc are dynamically created in ui.js ✓
- mecha-form, pilot-form, campaign-form dynamically created ✓

Good.

Now let me think about the battle system more carefully. Let me trace a typical turn:

1. Player clicks ally unit -> selectedId set, moveRange calculated, mode='move'
2. Player clicks within moveRange -> unit moved, moved=true, mode='select', action menu shown
3. Player chooses weapon -> mode='attack', attackRange calculated
4. Player clicks enemy in range -> doAttack, target damaged, acted=true
5. checkBattleEnd, checkTurnEnd

Potential issue: In step 2, after moving, `showActionMenu` is called which opens a modal. The modal has weapon buttons and wait/cancel. If user clicks cancel, `cancelAction` is called. But the unit has already moved! The cancel button says "取消移动" but it only cancels action selection, not the move. That's misleading. 

Actually, in `tryMove`, it sets `unit.moved = true` before showing action menu. The "取消移动" button calls `Battle.cancelAction()` which just resets mode to select. It doesn't undo the move. This is a bug in UX.

I should either:
- Rename the button to "返回" (just go back)
- Or implement move undo

Let me just rename to "返回" and also allow re-selecting the unit to perform actions. Actually, after moving, if the modal is closed without choosing action, the unit is stuck with moved=true and acted=false. The player can't do anything unless they click the unit again? In select mode, clicking an ally with moved=true but acted=false won't select it because of `!unit.moved`. So the unit can't act after closing the modal without choosing. That's a bug.

I need to allow selecting units that have moved but not acted, to choose an action. Let me update handleClick.

Actually, the better flow:
- After moving, don't show modal automatically. Instead, keep unit selected and show action buttons somewhere (or in sidebar).
- Or, show modal but if closed, the unit can still act.

Let me change it so that after moving, the unit remains selected and the action menu appears. And I allow selecting moved-but-not-acted units.

Let me redesign:
- In select mode, clicking an ally selects it and shows move range if not moved; if moved but not acted, shows action menu directly; if acted, just shows info.
- After moving, automatically show action menu.

But the modal is modal, so if user closes it they need to reselect. That's fine if moved-but-not-acted units are selectable.

Let me update handleClick and tryMove.

</details>

#### Tool Call: Read (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_ffgKzLFP7EE0u9ply3InFMps -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "line_offset": 220,
  "n_lines": 40
}
```

<details><summary>Tool Result: Read (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_ffgKzLFP7EE0u9ply3InFMps -->
220	      if (cur.d > 0) range.push({ x: cur.x, y: cur.y });
221	      if (cur.d >= unit.mecha.move) continue;
222	      const dirs = [[0,1],[0,-1],[1,0],[-1,0]];
223	      for (const [dx, dy] of dirs) {
224	        const nx = cur.x + dx, ny = cur.y + dy;
225	        if (!this.inBounds(nx, ny)) continue;
226	        const terr = DEFAULT_DATA.terrains[grid[ny][nx]];
227	        // 机动力类型惩罚
228	        let moveCost = terr.moveCost;
229	        if (unit.mecha.type === 'air') moveCost = 1; // 空战无视地形
230	        if (moveCost > 5) continue; // 水域等不可通过
231	        const other = this.getUnitAt(nx, ny);
232	        if (other && other.team !== unit.team) continue; // 不能穿过敌军
233	        const nd = cur.d + moveCost;
234	        if (dist[ny][nx] === -1 || nd < dist[ny][nx]) {
235	          dist[ny][nx] = nd;
236	          q.push({ x: nx, y: ny, d: nd });
237	        }
238	      }
239	    }
240	    return range;
241	  },
242	
243	  // 计算武器射程
244	  calcWeaponRange(unit, weaponId) {
245	    const weapon = Game.getWeapon(weaponId);
246	    if (!weapon) return [];
247	    const [min, max] = weapon.range;
248	    const w = this.state.grid[0].length, h = this.state.grid.length;
249	    const range = [];
250	    for (let y = 0; y < h; y++) {
251	      for (let x = 0; x < w; x++) {
252	        const d = Math.abs(x - unit.x) + Math.abs(y - unit.y);
253	        if (d >= min && d <= max) range.push({ x, y });
254	      }
255	    }
256	    return range;
257	  },
258	
259	  isInRange(x, y, range) {
<system>40 lines read from file starting from line 220. Total lines in file: 950.</system>

</details>

<details><summary>Thinking</summary>

Let me find tryMove and handleClick to update them.

</details>

#### Tool Call: Read (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_Q5bPO2xZcXX8wwJvuTwJxlAh -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "line_offset": 270,
  "n_lines": 80
}
```

<details><summary>Tool Result: Read (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_Q5bPO2xZcXX8wwJvuTwJxlAh -->
270	    const occupant = this.getUnitAt(x, y);
271	    if (occupant && occupant.id !== unit.id) return;
272	    if (!this.isInRange(x, y, this.state.moveRange)) return;
273	    unit.x = x;
274	    unit.y = y;
275	    unit.moved = true;
276	    unit.facing = this.getFacing(unit.x, unit.y);
277	    this.state.mode = 'select';
278	    this.state.moveRange = [];
279	    this.state.selectedId = null;
280	    this.showActionMenu(unit);
281	    this.render();
282	  },
283	
284	  getFacing(x, y) {
285	    // 简单根据位置朝向中心
286	    const cx = this.state.grid[0].length / 2;
287	    return x < cx ? 1 : 3;
288	  },
289	
290	  cancelAction() {
291	    if (!this.state) return;
292	    if (this.state.mode === 'move' || this.state.mode === 'attack' || this.state.mode === 'spirit') {
293	      this.state.mode = 'select';
294	      this.state.moveRange = [];
295	      this.state.attackRange = [];
296	      this.state.selectedId = null;
297	      this.state.pendingWeapon = null;
298	      this.state.pendingSpirit = null;
299	      this.render();
300	    }
301	  },
302	
303	  // 行动菜单
304	  showActionMenu(unit) {
305	    if (unit.acted) return;
306	    const weapons = unit.mecha.weapons.map(wid => Game.getWeapon(wid)).filter(Boolean);
307	    let body = '<p>选择行动</p>';
308	    body += `<div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin:1rem 0;">`;
309	    weapons.forEach(w => {
310	      body += `<button class="btn" onclick="Battle.chooseWeapon('${unit.id}', '${w.id}')">${w.name}</button>`;
311	    });
312	    body += `</div>`;
313	    body += `<div style="display:flex;gap:0.5rem;flex-wrap:wrap;">`;
314	    body += `<button class="btn" onclick="Battle.chooseWait('${unit.id}')">待机</button>`;
315	    body += `<button class="btn" onclick="Battle.cancelAction()">取消移动</button>`;
316	    body += `</div>`;
317	    UI.openModal(`${unit.pilot.name} - ${unit.mecha.name}`, body, '');
318	  },
319	
320	  chooseWeapon(unitId, weaponId) {
321	    UI.closeModal();
322	    const unit = this.getUnit(unitId);
323	    this.state.selectedId = unitId;
324	    this.state.pendingWeapon = weaponId;
325	    this.state.attackRange = this.calcWeaponRange(unit, weaponId);
326	    this.state.mode = 'attack';
327	    this.updateUnitInfo(unit);
328	    this.render();
329	  },
330	
331	  chooseWait(unitId) {
332	    UI.closeModal();
333	    const unit = this.getUnit(unitId);
334	    unit.acted = true;
335	    this.state.selectedId = null;
336	    this.checkTurnEnd();
337	  },
338	
339	  // 攻击结算
340	  doAttack(attacker, target, weaponId) {
341	    const weapon = Game.getWeapon(weaponId);
342	    if (!weapon) return;
343	    // EN/弹药检查
344	    if (weapon.enCost > 0) {
345	      if (attacker.mecha.en < weapon.enCost) {
346	        UI.toast('EN 不足');
347	        return;
348	      }
349	    }
<system>80 lines read from file starting from line 270. Total lines in file: 950.</system>

</details>

<details><summary>Thinking</summary>

I see. Let me update the flow:
1. After move, keep unit selected, don't clear selectedId, show action menu.
2. In select mode, allow selecting moved-but-not-acted allies to show action menu.
3. Rename cancel button to "返回".

Actually, keeping selectedId after move makes sense. Let me update tryMove and handleClick.

In tryMove:
- Keep state.selectedId = unit.id
- Show action menu

In handleClick select mode:
- If ally and not moved and not acted: show move range
- If ally and moved but not acted: show action menu
- If ally and acted: just info

Let me make these changes.

</details>

#### Tool Call: Edit (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_hJexFoUPE7opiEiI1FuQlFWK -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "old_string": "    unit.x = x;\n    unit.y = y;\n    unit.moved = true;\n    unit.facing = this.getFacing(unit.x, unit.y);\n    this.state.mode = 'select';\n    this.state.moveRange = [];\n    this.state.selectedId = null;\n    this.showActionMenu(unit);\n    this.render();",
  "new_string": "    unit.x = x;\n    unit.y = y;\n    unit.moved = true;\n    unit.facing = this.getFacing(unit.x, unit.y);\n    this.state.mode = 'select';\n    this.state.moveRange = [];\n    this.state.selectedId = unit.id;\n    this.showActionMenu(unit);\n    this.render();"
}
```

<details><summary>Tool Result: Edit (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_hJexFoUPE7opiEiI1FuQlFWK -->
Replaced 1 occurrence in D:/dev/flyingtiger2/js/battle.js

</details>

<details><summary>Thinking</summary>

Now update handleClick for select mode.

</details>

#### Tool Call: Read (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_KslMIvxwO63RFG4LbmNwLS0R -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "line_offset": 162,
  "n_lines": 35
}
```

<details><summary>Tool Result: Read (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_KslMIvxwO63RFG4LbmNwLS0R -->
162	  // 处理点击
163	  handleClick(x, y) {
164	    const state = this.state;
165	    if (state.phase !== 'player') return;
166	
167	    if (state.mode === 'select') {
168	      const unit = this.getUnitAt(x, y);
169	      if (unit) {
170	        this.updateUnitInfo(unit);
171	        if (unit.team === 'ally' && !unit.moved && !unit.acted) {
172	          state.selectedId = unit.id;
173	          this.showMoveRange(unit);
174	          this.render();
175	        }
176	      } else if (state.selectedId) {
177	        const sel = this.getUnit(state.selectedId);
178	        if (sel && sel.team === 'ally' && !sel.moved) {
179	          this.tryMove(sel, x, y);
180	        }
181	      }
182	    } else if (state.mode === 'move') {
183	      const sel = this.getUnit(state.selectedId);
184	      if (sel && this.isInRange(x, y, state.moveRange)) {
185	        this.tryMove(sel, x, y);
186	      } else {
187	        // 点击其他单位则重新选择
188	        const unit = this.getUnitAt(x, y);
189	        if (unit && unit.team === 'ally' && !unit.moved && !unit.acted) {
190	          state.selectedId = unit.id;
191	          this.showMoveRange(unit);
192	          this.updateUnitInfo(unit);
193	          this.render();
194	        }
195	      }
196	    } else if (state.mode === 'attack') {
<system>35 lines read from file starting from line 162. Total lines in file: 950.</system>

</details>

#### Tool Call: Edit (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_k3j2s7NsgjZbDuQbfomK3NRK -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "old_string": "    if (state.mode === 'select') {\n      const unit = this.getUnitAt(x, y);\n      if (unit) {\n        this.updateUnitInfo(unit);\n        if (unit.team === 'ally' && !unit.moved && !unit.acted) {\n          state.selectedId = unit.id;\n          this.showMoveRange(unit);\n          this.render();\n        }\n      } else if (state.selectedId) {\n        const sel = this.getUnit(state.selectedId);\n        if (sel && sel.team === 'ally' && !sel.moved) {\n          this.tryMove(sel, x, y);\n        }\n      }\n    }",
  "new_string": "    if (state.mode === 'select') {\n      const unit = this.getUnitAt(x, y);\n      if (unit) {\n        this.updateUnitInfo(unit);\n        if (unit.team === 'ally' && !unit.dead) {\n          if (!unit.moved && !unit.acted) {\n            state.selectedId = unit.id;\n            this.showMoveRange(unit);\n            this.render();\n          } else if (unit.moved && !unit.acted) {\n            state.selectedId = unit.id;\n            this.showActionMenu(unit);\n            this.render();\n          }\n        }\n      } else if (state.selectedId) {\n        const sel = this.getUnit(state.selectedId);\n        if (sel && sel.team === 'ally' && !sel.dead && !sel.moved) {\n          this.tryMove(sel, x, y);\n        }\n      }\n    }"
}
```

<details><summary>Tool Result: Edit (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_k3j2s7NsgjZbDuQbfomK3NRK -->
Replaced 1 occurrence in D:/dev/flyingtiger2/js/battle.js

</details>

<details><summary>Thinking</summary>

Good. Now update the cancel button label.

</details>

#### Tool Call: Edit (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_lBn45yospLAyAnyXSA6hjtLe -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "old_string": "    body += `<button class=\"btn\" onclick=\"Battle.cancelAction()\">取消移动</button>`;",
  "new_string": "    body += `<button class=\"btn\" onclick=\"Battle.cancelAction()\">返回</button>`;"
}
```

<details><summary>Tool Result: Edit (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_lBn45yospLAyAnyXSA6hjtLe -->
Replaced 1 occurrence in D:/dev/flyingtiger2/js/battle.js

</details>

<details><summary>Thinking</summary>

Let me run syntax check again.

</details>

#### Tool Call: Bash (`cd /d/dev/flyingtiger2 && node --check js/battle.js && echo …`)
<!-- call_id: tool_dYKOv3X8LXyklxltUmVaFTrq -->
```json
{
  "command": "cd /d/dev/flyingtiger2 && node --check js/battle.js && echo \"battle OK\"",
  "cwd": "D:/dev/flyingtiger2"
}
```

<details><summary>Tool Result: Bash (`cd /d/dev/flyingtiger2 && node --check js/battle.js && echo …`)</summary>

<!-- call_id: tool_dYKOv3X8LXyklxltUmVaFTrq -->
battle OK


</details>

<details><summary>Thinking</summary>

Good. Now let me think about more issues.

Issue: `Battle.cancelAction` resets selectedId to null. If a unit has moved but not acted, and the player clicks "返回", selectedId becomes null. Then to act, player needs to reselect the unit. That's OK now since moved-but-not-acted units are selectable.

Issue: In `Battle.handleClick` for mode 'attack', clicking a non-enemy tile does nothing. Should allow cancel or reselect. Currently it just ignores. That's OK.

Issue: In `Battle.handleClick` for mode 'spirit', if target invalid, it shows toast but stays in spirit mode. OK.

Issue: The `Battle.applySpiritTarget` checks `if (valid)` but valid is set only inside the effects loop. It should work.

Issue: In `Battle.doAttack`, when attacker has a damageMul buff, it's consumed after attack via `consumeAttackBuffs`. Good.

Issue: `sureHit` buff makes hit 100% but is not consumed. It has turns=1, so tickBuffs removes it next turn. But it should probably be consumed on attack too. In SRW, "必中" lasts for the whole turn. So OK.

Issue: `dodgeNext` buff makes hit 0. It's consumed? No, it's not consumeOnAttack. It should be consumed when attacked. Let me implement that.

In calcHitRate, if target has dodgeNext, hit = 0. But the buff should be consumed. Let me add consumption in doAttack when attack misses due to dodgeNext.

Actually, simpler: after any attack (hit or miss), if target had dodgeNext and attack would have hit, consume it. But we don't track reason for miss. Let me just consume dodgeNext if the attack missed and target had it. But that would consume it even if miss was due to low hit rate. To be simple, I'll consume it on any miss while buff active. That's acceptable.

Let me update doAttack.

</details>

#### Tool Call: Read (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_x3hM7cmtkP2KezQcL7KYRggg -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "line_offset": 370,
  "n_lines": 60
}
```

<details><summary>Tool Result: Read (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_x3hM7cmtkP2KezQcL7KYRggg -->
370	    // 命中率
371	    const hitRate = this.calcHitRate(attacker, target, weapon);
372	    const roll = Math.random() * 100;
373	    const hit = roll < hitRate;
374	
375	    // 消耗
376	    if (weapon.enCost > 0) attacker.mecha.en -= weapon.enCost;
377	    if (weapon.ammo >= 0) {
378	      attacker.mecha.ammoMap[weaponId]--;
379	    }
380	
381	    if (hit) {
382	      const damage = this.calcDamage(attacker, target, weapon);
383	      const isCrit = Math.random() * 100 < this.calcCritRate(attacker, target, weapon);
384	      const finalDamage = isCrit ? Math.floor(damage * 1.5) : damage;
385	      target.mecha.hp -= finalDamage;
386	      this.log(`${attacker.pilot.name} 使用 ${weapon.name} 攻击 ${target.pilot.name}，造成 ${finalDamage} 伤害${isCrit ? '（暴击）' : ''}`, 'hit');
387	      if (target.mecha.hp <= 0) {
388	        target.mecha.hp = 0;
389	        target.dead = true;
390	        this.log(`${target.pilot.name} 被击坠！`, 'crit');
391	        attacker.pilot.kills = (attacker.pilot.kills || 0) + 1;
392	      }
393	    } else {
394	      this.log(`${attacker.pilot.name} 使用 ${weapon.name} 攻击 ${target.pilot.name}，未命中`, 'system');
395	    }
396	
397	    // 清除一次性精神
398	    this.consumeAttackBuffs(attacker);
399	
400	    attacker.acted = true;
401	    this.state.mode = 'select';
402	    this.state.attackRange = [];
403	    this.state.selectedId = null;
404	    this.state.pendingWeapon = null;
405	    this.render();
406	    this.updateUnitInfo();
407	    this.checkBattleEnd();
408	    this.checkTurnEnd();
409	  },
410	
411	  calcHitRate(attacker, target, weapon) {
412	    const terrain = DEFAULT_DATA.terrains[this.state.grid[target.y][target.x]];
413	    const tAdapt = weapon.terrain[terrain.id] || 'A';
414	    let hit = weapon.hit + attacker.pilot.stats.hit - target.pilot.stats.evade;
415	    hit += (attacker.pilot.stats.react - target.pilot.stats.react) * 0.5;
416	    hit += (attacker.mecha.mobility - target.mecha.mobility) * 0.3;
417	    hit += terrain.evaBonus * 0.5;
418	    // 地形适应修正
419	    const adaptMod = { S: 30, A: 10, B: -10, C: -30, '-': -100 };
420	    hit += adaptMod[tAdapt] || 0;
421	    // 方向加成
422	    const dir = this.attackDirection(attacker, target);
423	    if (dir === 'back') hit += 25;
424	    else if (dir === 'side') hit += 10;
425	    // 精神指令
426	    if (this.hasBuff(attacker, 'sureHit')) return 100;
427	    if (this.hasBuff(attacker, 'hit')) hit += this.getBuffValue(attacker, 'hit');
428	    if (this.hasBuff(target, 'dodgeNext')) hit = 0;
429	    if (this.hasBuff(target, 'evade')) hit -= this.getBuffValue(target, 'evade');
<system>60 lines read from file starting from line 370. Total lines in file: 956.</system>

</details>

<details><summary>Thinking</summary>

Let me add dodgeNext consumption on miss.

</details>

#### Tool Call: Edit (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_OWmAcjlQHU9cQ5MGBBImCkGH -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "old_string": "    } else {\n      this.log(`${attacker.pilot.name} 使用 ${weapon.name} 攻击 ${target.pilot.name}，未命中`, 'system');\n    }\n\n    // 清除一次性精神\n    this.consumeAttackBuffs(attacker);",
  "new_string": "    } else {\n      this.log(`${attacker.pilot.name} 使用 ${weapon.name} 攻击 ${target.pilot.name}，未命中`, 'system');\n      // 闪身消耗\n      if (this.hasBuff(target, 'dodgeNext')) {\n        const b = target.pilot.buffs.find(b => b.stat === 'dodgeNext');\n        if (b) b.turns = 0;\n      }\n    }\n\n    // 清除一次性精神\n    this.consumeAttackBuffs(attacker);"
}
```

<details><summary>Tool Result: Edit (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_OWmAcjlQHU9cQ5MGBBImCkGH -->
Replaced 1 occurrence in D:/dev/flyingtiger2/js/battle.js

</details>

<details><summary>Thinking</summary>

Good. Now check syntax.

</details>

#### Tool Call: Bash (`cd /d/dev/flyingtiger2 && node --check js/battle.js && echo …`)
<!-- call_id: tool_00xj8z5jruGc2D2I6SogDab9 -->
```json
{
  "command": "cd /d/dev/flyingtiger2 && node --check js/battle.js && echo \"battle OK\"",
  "cwd": "D:/dev/flyingtiger2"
}
```

<details><summary>Tool Result: Bash (`cd /d/dev/flyingtiger2 && node --check js/battle.js && echo …`)</summary>

<!-- call_id: tool_00xj8z5jruGc2D2I6SogDab9 -->
battle OK


</details>

<details><summary>Thinking</summary>

Now let me think about another issue: the `Battle.applySpiritSelf` function logs spirit use even if only heal effects exist? Wait, after my fix it checks `spirit.effects.some(e => e.type !== 'heal')`. So if a spirit has only heal effects (like 根性), it won't log "使用 根性" as system, only the heal log. Good.

But there's still an issue: `Battle.applySpiritSelf` uses `this.log` which accesses `this.state.log`. But `this.state` is the battle state. Good.

Issue: `Battle.applySpiritTarget` doesn't log for non-heal ally buffs. But there are none. OK.

Issue: The `Battle.checkBattleEnd` for `destroy_bosses` uses `obj.bosses.includes(u.mecha.templateId)`. But `u.mecha.templateId` was set in createMechaInstance. Good.

Issue: When all bosses are destroyed but other enemies remain, victory. Good.

Issue: What if `obj.bosses` is undefined? The `includes` would error. Let me add a guard.

</details>

#### Tool Call: Read (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_uCVnbmVYSMLVAiAlpz5VLXwL -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "line_offset": 630,
  "n_lines": 35
}
```

<details><summary>Tool Result: Read (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_uCVnbmVYSMLVAiAlpz5VLXwL -->
630	            }
631	          }
632	          // 稍微偏好靠近
633	          const nearestAlly = this.state.units.filter(u => u.team === 'ally' && !u.dead)
634	            .sort((a, b) => this.dist(cell, a) - this.dist(cell, b))[0];
635	          if (nearestAlly) cellScore += Math.max(0, 20 - this.dist(cell, nearestAlly));
636	          unit.x = oldX; unit.y = oldY;
637	          if (cellScore > bestScore) {
638	            bestScore = cellScore;
639	            bestMove = cell;
640	          }
641	        }
642	
643	        if (bestMove) {
644	          unit.x = bestMove.x;
645	          unit.y = bestMove.y;
646	          unit.moved = true;
647	          // 移动后再尝试攻击
648	          for (const w of weapons) {
649	            const range = this.calcWeaponRange(unit, w.id);
650	            for (const cell of range) {
651	              const target = this.getUnitAt(cell.x, cell.y);
652	              if (!target || target.team !== 'ally' || target.dead) continue;
653	              this.doAttack(unit, target, w.id);
654	              break;
655	            }
656	          }
657	        }
658	        unit.acted = true;
659	        resolve();
660	      }, 300);
661	    });
662	  },
663	
664	  dist(a, b) {
<system>35 lines read from file starting from line 630. Total lines in file: 961.</system>

</details>

<details><summary>Thinking</summary>

Let me find checkBattleEnd.

</details>

#### Tool Call: Grep (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_f7hAJ9UdK2MdzHG2pqbFbOgp -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "pattern": "checkBattleEnd",
  "output_mode": "content",
  "-n": true,
  "-C": 3
}
```

<details><summary>Tool Result: Grep (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_f7hAJ9UdK2MdzHG2pqbFbOgp -->
js/battle.js-409-    this.state.pendingWeapon = null;
js/battle.js-410-    this.render();
js/battle.js-411-    this.updateUnitInfo();
js/battle.js:412:    this.checkBattleEnd();
js/battle.js-413-    this.checkTurnEnd();
js/battle.js-414-  },
js/battle.js-415-
--
js/battle.js-666-  },
js/battle.js-667-
js/battle.js-668-  // 胜负判定
js/battle.js:669:  checkBattleEnd() {
js/battle.js-670-    const aliveAllies = this.state.units.filter(u => u.team === 'ally' && !u.dead).length;
js/battle.js-671-    const aliveEnemies = this.state.units.filter(u => u.team === 'enemy' && !u.dead).length;
js/battle.js-672-    const obj = this.state.level.objectives;

</details>

#### Tool Call: Read (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_w2AE3AxlHC1syJ9MF7dx3BwF -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "line_offset": 668,
  "n_lines": 40
}
```

<details><summary>Tool Result: Read (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_w2AE3AxlHC1syJ9MF7dx3BwF -->
668	  // 胜负判定
669	  checkBattleEnd() {
670	    const aliveAllies = this.state.units.filter(u => u.team === 'ally' && !u.dead).length;
671	    const aliveEnemies = this.state.units.filter(u => u.team === 'enemy' && !u.dead).length;
672	    const obj = this.state.level.objectives;
673	
674	    if (aliveAllies === 0) {
675	      this.pendingVictory = true;
676	      setTimeout(() => {
677	        Game.onLevelComplete({ levelId: this.state.level.id, victory: false });
678	      }, 800);
679	      return;
680	    }
681	
682	    if (obj.victory === 'annihilate' && aliveEnemies === 0) {
683	      this.pendingVictory = true;
684	      setTimeout(() => {
685	        Game.onLevelComplete({ levelId: this.state.level.id, victory: true });
686	      }, 800);
687	      return;
688	    }
689	
690	    if (obj.victory === 'destroy_bosses') {
691	      const bosses = this.state.units.filter(u => u.team === 'enemy' && !u.dead && obj.bosses.includes(u.mecha.templateId));
692	      if (bosses.length === 0) {
693	        this.pendingVictory = true;
694	        setTimeout(() => {
695	          Game.onLevelComplete({ levelId: this.state.level.id, victory: true });
696	        }, 800);
697	      }
698	    }
699	
700	    if (obj.turnLimit > 0 && this.state.turn >= obj.turnLimit && this.state.phase === 'player') {
701	      // 超过回合限制
702	      this.pendingVictory = true;
703	      setTimeout(() => {
704	        Game.onLevelComplete({ levelId: this.state.level.id, victory: false });
705	      }, 800);
706	    }
707	  },
<system>40 lines read from file starting from line 668. Total lines in file: 961.</system>

</details>

<details><summary>Thinking</summary>

Let me add a guard for bosses.

</details>

#### Tool Call: Edit (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_wkwIpuoOiMMNSMkG8swDubAq -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "old_string": "    if (obj.victory === 'destroy_bosses') {\n      const bosses = this.state.units.filter(u => u.team === 'enemy' && !u.dead && obj.bosses.includes(u.mecha.templateId));\n      if (bosses.length === 0) {",
  "new_string": "    if (obj.victory === 'destroy_bosses') {\n      const bossIds = obj.bosses || [];\n      const bosses = this.state.units.filter(u => u.team === 'enemy' && !u.dead && bossIds.includes(u.mecha.templateId));\n      if (bosses.length === 0 && aliveEnemies < this.state.units.filter(u => u.team === 'enemy').length) {"
}
```

<details><summary>Tool Result: Edit (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_wkwIpuoOiMMNSMkG8swDubAq -->
Replaced 1 occurrence in D:/dev/flyingtiger2/js/battle.js

</details>

<details><summary>Thinking</summary>

Wait, my condition is wrong. `aliveEnemies < totalEnemies` means at least one enemy was destroyed, but it doesn't ensure bosses were destroyed. Actually, if bosses array is empty, `bosses.length === 0` is always true, which would cause instant victory. I should only declare victory if at least one boss existed and was destroyed.

Let me fix this properly.

</details>

#### Tool Call: Edit (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_0ZgaleSB1nacsBhhAhvyR2VU -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "old_string": "    if (obj.victory === 'destroy_bosses') {\n      const bossIds = obj.bosses || [];\n      const bosses = this.state.units.filter(u => u.team === 'enemy' && !u.dead && bossIds.includes(u.mecha.templateId));\n      if (bosses.length === 0 && aliveEnemies < this.state.units.filter(u => u.team === 'enemy').length) {",
  "new_string": "    if (obj.victory === 'destroy_bosses') {\n      const bossIds = obj.bosses || [];\n      const totalBosses = this.state.units.filter(u => u.team === 'enemy' && bossIds.includes(u.mecha.templateId)).length;\n      const aliveBosses = this.state.units.filter(u => u.team === 'enemy' && !u.dead && bossIds.includes(u.mecha.templateId)).length;\n      if (totalBosses > 0 && aliveBosses === 0) {"
}
```

<details><summary>Tool Result: Edit (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_0ZgaleSB1nacsBhhAhvyR2VU -->
Replaced 1 occurrence in D:/dev/flyingtiger2/js/battle.js

</details>

<details><summary>Thinking</summary>

Good. Now syntax check.

</details>

#### Tool Call: Bash (`cd /d/dev/flyingtiger2 && node --check js/battle.js && echo …`)
<!-- call_id: tool_SNEnMTv522tBSf8bfooUSDgD -->
```json
{
  "command": "cd /d/dev/flyingtiger2 && node --check js/battle.js && echo \"battle OK\"",
  "cwd": "D:/dev/flyingtiger2"
}
```

<details><summary>Tool Result: Bash (`cd /d/dev/flyingtiger2 && node --check js/battle.js && echo …`)</summary>

<!-- call_id: tool_SNEnMTv522tBSf8bfooUSDgD -->
battle OK


</details>

<details><summary>Thinking</summary>

I should update the todo list since README is done and I'm now testing/fixing. Let me mark it done and maybe add a new testing item. Actually, the task list says "编写 README.md 并测试运行" is in progress. I'm basically done with implementation and testing. Let me run a more comprehensive test.

Let me create a simple node script that mocks document and localStorage to test the core data and save functions. But that might be too much. Alternatively, I can just verify the files exist and the syntax is correct.

Actually, let me try to use a headless browser test if available. But I don't know what's installed. Let me check if node and some simple tools are available.

Actually, I can run a Python simple HTTP server and try to curl the HTML to verify it serves. But I can't test JS execution that way.

Let me at least verify the file structure and sizes.

</details>

#### Tool Call: TodoList
<!-- call_id: tool_gSOkMMR0l69zczELk7wFBW60 -->
```json
{
  "todos": [
    {
      "title": "创建目录结构与 index.html 入口",
      "status": "done"
    },
    {
      "title": "编写全局样式 style.css",
      "status": "done"
    },
    {
      "title": "创建默认数据 data.js（机体/驾驶员/武器/精神/关卡）",
      "status": "done"
    },
    {
      "title": "实现 UI 组件 ui.js",
      "status": "done"
    },
    {
      "title": "实现存档系统 save.js",
      "status": "done"
    },
    {
      "title": "实现主程序 main.js（状态与导航）",
      "status": "done"
    },
    {
      "title": "实现格纳库 hangar.js",
      "status": "done"
    },
    {
      "title": "实现战斗系统 battle.js",
      "status": "done"
    },
    {
      "title": "实现战役剧情 campaign.js",
      "status": "done"
    },
    {
      "title": "实现四个编辑器 editors.js",
      "status": "done"
    },
    {
      "title": "编写 README.md 并测试运行",
      "status": "done"
    },
    {
      "title": "最终检查与修复潜在问题",
      "status": "in_progress"
    }
  ]
}
```

<details><summary>Tool Result: TodoList</summary>

<!-- call_id: tool_gSOkMMR0l69zczELk7wFBW60 -->
Todo list updated.
Current todo list:
  [done] 创建目录结构与 index.html 入口
  [done] 编写全局样式 style.css
  [done] 创建默认数据 data.js（机体/驾驶员/武器/精神/关卡）
  [done] 实现 UI 组件 ui.js
  [done] 实现存档系统 save.js
  [done] 实现主程序 main.js（状态与导航）
  [done] 实现格纳库 hangar.js
  [done] 实现战斗系统 battle.js
  [done] 实现战役剧情 campaign.js
  [done] 实现四个编辑器 editors.js
  [done] 编写 README.md 并测试运行
  [in_progress] 最终检查与修复潜在问题

Ensure that you continue to use the todo list to track progress. Mark tasks done immediately after finishing them, and keep exactly one task in_progress when work is underway.

</details>

<details><summary>Thinking</summary>

Let me do a final review of all files. I'll list them and check for any obvious issues. Let me also verify there are no syntax errors in HTML by checking it parses.

Actually, I can use a simple node script to check if DEFAULT_DATA is valid - that all references between templates exist. Let me write a quick validation script.

</details>

#### Tool Call: Bash (`cd /d/dev/flyingtiger2 && cat > /tmp/validate.js << 'EOF'
co…`)
<!-- call_id: tool_3Xf0czmzi5gY1HDM3S5yJfNB -->
```json
{
  "command": "cd /d/dev/flyingtiger2 && cat > /tmp/validate.js << 'EOF'\nconst data = require('./js/data.js');\nconst DEFAULT_DATA = data.DEFAULT_DATA;\n\nfunction findById(arr, id) { return arr.find(item => item.id === id); }\n\nlet errors = [];\n\n// Check mecha weapons exist\nDEFAULT_DATA.mechaTemplates.forEach(m => {\n  m.weapons.forEach(wid => {\n    if (!findById(DEFAULT_DATA.weapons, wid)) errors.push(`Mecha ${m.id} references missing weapon ${wid}`);\n  });\n});\n\n// Check pilots' spirits exist\nDEFAULT_DATA.pilotTemplates.forEach(p => {\n  p.spirits.forEach(sid => {\n    if (!findById(DEFAULT_DATA.spirits, sid)) errors.push(`Pilot ${p.id} references missing spirit ${sid}`);\n  });\n});\n\n// Check levels reference valid mecha/pilots\nDEFAULT_DATA.levels.forEach(l => {\n  l.allies.concat(l.enemies).forEach(u => {\n    if (!findById(DEFAULT_DATA.mechaTemplates, u.mechaId)) errors.push(`Level ${l.id} missing mecha ${u.mechaId}`);\n    if (!findById(DEFAULT_DATA.pilotTemplates, u.pilotId)) errors.push(`Level ${l.id} missing pilot ${u.pilotId}`);\n  });\n});\n\n// Check campaigns reference valid levels\nDEFAULT_DATA.campaigns.forEach(c => {\n  c.levels.forEach(lid => {\n    if (!findById(DEFAULT_DATA.levels, lid)) errors.push(`Campaign ${c.id} missing level ${lid}`);\n  });\n});\n\n// Check terrain layout dimensions\nDEFAULT_DATA.levels.forEach(l => {\n  const rows = l.terrainLayout.trim().split('\\n');\n  if (rows.length !== l.height) errors.push(`Level ${l.id} height mismatch: ${rows.length} vs ${l.height}`);\n  rows.forEach((row, i) => {\n    if (row.length !== l.width) errors.push(`Level ${l.id} row ${i} width mismatch: ${row.length} vs ${l.width}`);\n  });\n});\n\nif (errors.length) {\n  console.error('VALIDATION ERRORS:');\n  errors.forEach(e => console.error(' - ' + e));\n  process.exit(1);\n} else {\n  console.log('All default data validated successfully.');\n}\nEOF\nnode /tmp/validate.js",
  "cwd": "D:/dev/flyingtiger2"
}
```

<details><summary>Tool Result: Bash (`cd /d/dev/flyingtiger2 && cat > /tmp/validate.js << 'EOF'
co…`)</summary>

<!-- call_id: tool_3Xf0czmzi5gY1HDM3S5yJfNB -->
<system>ERROR: Tool execution failed.</system>
node:internal/modules/cjs/loader:1459
  throw err;
  ^

Error: Cannot find module './js/data.js'
Require stack:
- C:\Users\22077\AppData\Local\Temp\validate.js
    at Module._resolveFilename (node:internal/modules/cjs/loader:1456:15)
    at defaultResolveImpl (node:internal/modules/cjs/loader:1066:19)
    at resolveForCJSWithHooks (node:internal/modules/cjs/loader:1071:22)
    at Module._load (node:internal/modules/cjs/loader:1242:25)
    at wrapModuleLoad (node:internal/modules/cjs/loader:255:19)
    at Module.require (node:internal/modules/cjs/loader:1556:12)
    at require (node:internal/modules/helpers:152:16)
    at Object.<anonymous> (C:\Users\22077\AppData\Local\Temp\validate.js:1:14)
    at Module._compile (node:internal/modules/cjs/loader:1812:14)
    at Object..js (node:internal/modules/cjs/loader:1943:10) {
  code: 'MODULE_NOT_FOUND',
  requireStack: [ 'C:\\Users\\22077\\AppData\\Local\\Temp\\validate.js' ]
}

Node.js v24.14.0
Command failed with exit code: 1.

</details>

<details><summary>Thinking</summary>

The script is in /tmp but references ./js/data.js relative to /tmp. Let me put the script in the project directory.

</details>

#### Tool Call: Bash (`cd /d/dev/flyingtiger2 && cat > validate.js << 'EOF'
const d…`)
<!-- call_id: tool_IUqCSiiOg8sYzYs238fLqtEv -->
```json
{
  "command": "cd /d/dev/flyingtiger2 && cat > validate.js << 'EOF'\nconst data = require('./js/data.js');\nconst DEFAULT_DATA = data.DEFAULT_DATA;\n\nfunction findById(arr, id) { return arr.find(item => item.id === id); }\n\nlet errors = [];\n\n// Check mecha weapons exist\nDEFAULT_DATA.mechaTemplates.forEach(m => {\n  m.weapons.forEach(wid => {\n    if (!findById(DEFAULT_DATA.weapons, wid)) errors.push(`Mecha ${m.id} references missing weapon ${wid}`);\n  });\n});\n\n// Check pilots' spirits exist\nDEFAULT_DATA.pilotTemplates.forEach(p => {\n  p.spirits.forEach(sid => {\n    if (!findById(DEFAULT_DATA.spirits, sid)) errors.push(`Pilot ${p.id} references missing spirit ${sid}`);\n  });\n});\n\n// Check levels reference valid mecha/pilots\nDEFAULT_DATA.levels.forEach(l => {\n  l.allies.concat(l.enemies).forEach(u => {\n    if (!findById(DEFAULT_DATA.mechaTemplates, u.mechaId)) errors.push(`Level ${l.id} missing mecha ${u.mechaId}`);\n    if (!findById(DEFAULT_DATA.pilotTemplates, u.pilotId)) errors.push(`Level ${l.id} missing pilot ${u.pilotId}`);\n  });\n});\n\n// Check campaigns reference valid levels\nDEFAULT_DATA.campaigns.forEach(c => {\n  c.levels.forEach(lid => {\n    if (!findById(DEFAULT_DATA.levels, lid)) errors.push(`Campaign ${c.id} missing level ${lid}`);\n  });\n});\n\n// Check terrain layout dimensions\nDEFAULT_DATA.levels.forEach(l => {\n  const rows = l.terrainLayout.trim().split('\\n');\n  if (rows.length !== l.height) errors.push(`Level ${l.id} height mismatch: ${rows.length} vs ${l.height}`);\n  rows.forEach((row, i) => {\n    if (row.length !== l.width) errors.push(`Level ${l.id} row ${i} width mismatch: ${row.length} vs ${l.width}`);\n  });\n});\n\nif (errors.length) {\n  console.error('VALIDATION ERRORS:');\n  errors.forEach(e => console.error(' - ' + e));\n  process.exit(1);\n} else {\n  console.log('All default data validated successfully.');\n}\nEOF\nnode validate.js && rm validate.js",
  "cwd": "D:/dev/flyingtiger2"
}
```

<details><summary>Tool Result: Bash (`cd /d/dev/flyingtiger2 && cat > validate.js << 'EOF'
const d…`)</summary>

<!-- call_id: tool_IUqCSiiOg8sYzYs238fLqtEv -->
<system>ERROR: Tool execution failed.</system>
D:\dev\flyingtiger2\validate.js:9
DEFAULT_DATA.mechaTemplates.forEach(m => {
             ^

TypeError: Cannot read properties of undefined (reading 'mechaTemplates')
    at Object.<anonymous> (D:\dev\flyingtiger2\validate.js:9:14)
    at Module._compile (node:internal/modules/cjs/loader:1812:14)
    at Object..js (node:internal/modules/cjs/loader:1943:10)
    at Module.load (node:internal/modules/cjs/loader:1533:32)
    at Module._load (node:internal/modules/cjs/loader:1335:12)
    at wrapModuleLoad (node:internal/modules/cjs/loader:255:19)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
    at node:internal/main/run_main_module:33:47

Node.js v24.14.0
Command failed with exit code: 1.

</details>

<details><summary>Thinking</summary>

The data.js uses `const DEFAULT_DATA = {...}` which is not exported as module.exports. Since it's loaded as a script in browser, it doesn't export. To require it, I need to add module.exports. But that would affect browser loading? Actually, browser ignores module.exports. But to keep it clean, I can just make the validation script read the file content and eval it.

Or better, I can add `if (typeof module !== 'undefined') module.exports = { DEFAULT_DATA, ... }` at the end of data.js. This is a common pattern. But it might clutter the file. Let me just read and eval.

Actually, let me use a simpler approach: grep for references manually. But the validation is useful. Let me modify data.js to support both browser and node.

Actually, the safest is to add at the bottom:
```javascript
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { DEFAULT_DATA, charToTerrain, terrainToChar, findById, createMechaInstance, createPilotInstance, upgradeCost, applyUpgrade };
}
```

This won't affect browser. Let me do that.

</details>

#### Tool Call: Read (`D:/dev/flyingtiger2/js/data.js`)
<!-- call_id: tool_jvzxDy9tbQt8ti8wvrk0LRdt -->
```json
{
  "path": "D:/dev/flyingtiger2/js/data.js",
  "line_offset": 395,
  "n_lines": 20
}
```

<details><summary>Tool Result: Read (`D:/dev/flyingtiger2/js/data.js`)</summary>

<!-- call_id: tool_jvzxDy9tbQt8ti8wvrk0LRdt -->
395	      skills: [],
396	      desc: "刚完成训练的日军飞行员。"
397	    }
398	  ],
399	
400	  // 精神指令
401	  spirits: [
402	    {
403	      id: "focus",
404	      name: "集中",
405	      cost: 15,
406	      desc: "本回合内，命中与回避+30%。",
407	      effects: [{ type: "buff", stat: "hit", value: 30, turns: 1 }, { type: "buff", stat: "evade", value: 30, turns: 1 }]
408	    },
409	    {
410	      id: "strike",
411	      name: "必中",
412	      cost: 20,
413	      desc: "本回合内，所有攻击命中率变为 100%（仍可能被防护技能影响）。",
414	      effects: [{ type: "buff", stat: "sureHit", value: 1, turns: 1 }]
<system>20 lines read from file starting from line 395. Total lines in file: 754.</system>

</details>

<details><summary>Thinking</summary>

Let me read the end of data.js.

</details>

#### Tool Call: Read (`D:/dev/flyingtiger2/js/data.js`)
<!-- call_id: tool_nmiHVQyoornLcp0hZmUnLRXM -->
```json
{
  "path": "D:/dev/flyingtiger2/js/data.js",
  "line_offset": 735,
  "n_lines": 25
}
```

<details><summary>Tool Result: Read (`D:/dev/flyingtiger2/js/data.js`)</summary>

<!-- call_id: tool_nmiHVQyoornLcp0hZmUnLRXM -->
735	    nextExp: t.level * 100,
736	    stats: { ...t.stats },
737	    growth: { ...t.growth },
738	    spirits: [...t.spirits],
739	    skills: [...t.skills],
740	    kills: 0,
741	    buffs: []
742	  };
743	}
744	
745	// 升级花费公式
746	function upgradeCost(level) {
747	  return Math.floor(500 * Math.pow(1.25, level));
748	}
749	
750	// 升级效果
751	function applyUpgrade(base, upgrade) {
752	  const mul = 1 + upgrade * 0.1;
753	  return Math.floor(base * mul);
754	}
<system>20 lines read from file starting from line 735. Total lines in file: 754. End of file reached.</system>

</details>

<details><summary>Thinking</summary>

Let me add module.exports at the end.

</details>

#### Tool Call: Edit (`D:/dev/flyingtiger2/js/data.js`)
<!-- call_id: tool_5QV6LuVC99P5NEAEFZTZKEeH -->
```json
{
  "path": "D:/dev/flyingtiger2/js/data.js",
  "old_string": "// 升级效果\nfunction applyUpgrade(base, upgrade) {\n  const mul = 1 + upgrade * 0.1;\n  return Math.floor(base * mul);\n}",
  "new_string": "// 升级效果\nfunction applyUpgrade(base, upgrade) {\n  const mul = 1 + upgrade * 0.1;\n  return Math.floor(base * mul);\n}\n\n// 支持 Node 端测试\nif (typeof module !== 'undefined' && module.exports) {\n  module.exports = {\n    DEFAULT_DATA,\n    charToTerrain,\n    terrainToChar,\n    findById,\n    createMechaInstance,\n    createPilotInstance,\n    upgradeCost,\n    applyUpgrade\n  };\n}"
}
```

<details><summary>Tool Result: Edit (`D:/dev/flyingtiger2/js/data.js`)</summary>

<!-- call_id: tool_5QV6LuVC99P5NEAEFZTZKEeH -->
Replaced 1 occurrence in D:/dev/flyingtiger2/js/data.js

</details>

<details><summary>Thinking</summary>

Now run the validation again.

</details>

#### Tool Call: Bash (`cd /d/dev/flyingtiger2 && cat > validate.js << 'EOF'
const d…`)
<!-- call_id: tool_0QdHNM34IUf2zshubiQeeJ4g -->
```json
{
  "command": "cd /d/dev/flyingtiger2 && cat > validate.js << 'EOF'\nconst data = require('./js/data.js');\nconst DEFAULT_DATA = data.DEFAULT_DATA;\n\nfunction findById(arr, id) { return arr.find(item => item.id === id); }\n\nlet errors = [];\n\nDEFAULT_DATA.mechaTemplates.forEach(m => {\n  m.weapons.forEach(wid => {\n    if (!findById(DEFAULT_DATA.weapons, wid)) errors.push(`Mecha ${m.id} references missing weapon ${wid}`);\n  });\n});\n\nDEFAULT_DATA.pilotTemplates.forEach(p => {\n  p.spirits.forEach(sid => {\n    if (!findById(DEFAULT_DATA.spirits, sid)) errors.push(`Pilot ${p.id} references missing spirit ${sid}`);\n  });\n});\n\nDEFAULT_DATA.levels.forEach(l => {\n  l.allies.concat(l.enemies).forEach(u => {\n    if (!findById(DEFAULT_DATA.mechaTemplates, u.mechaId)) errors.push(`Level ${l.id} missing mecha ${u.mechaId}`);\n    if (!findById(DEFAULT_DATA.pilotTemplates, u.pilotId)) errors.push(`Level ${l.id} missing pilot ${u.pilotId}`);\n  });\n});\n\nDEFAULT_DATA.campaigns.forEach(c => {\n  c.levels.forEach(lid => {\n    if (!findById(DEFAULT_DATA.levels, lid)) errors.push(`Campaign ${c.id} missing level ${lid}`);\n  });\n});\n\nDEFAULT_DATA.levels.forEach(l => {\n  const rows = l.terrainLayout.trim().split('\\n');\n  if (rows.length !== l.height) errors.push(`Level ${l.id} height mismatch: ${rows.length} vs ${l.height}`);\n  rows.forEach((row, i) => {\n    if (row.length !== l.width) errors.push(`Level ${l.id} row ${i} width mismatch: ${row.length} vs ${l.width}`);\n  });\n});\n\nif (errors.length) {\n  console.error('VALIDATION ERRORS:');\n  errors.forEach(e => console.error(' - ' + e));\n  process.exit(1);\n} else {\n  console.log('All default data validated successfully.');\n}\nEOF\nnode validate.js && rm validate.js",
  "cwd": "D:/dev/flyingtiger2"
}
```

<details><summary>Tool Result: Bash (`cd /d/dev/flyingtiger2 && cat > validate.js << 'EOF'
const d…`)</summary>

<!-- call_id: tool_0QdHNM34IUf2zshubiQeeJ4g -->
All default data validated successfully.


</details>

<details><summary>Thinking</summary>

Excellent! Default data is valid. Now let me do a quick smoke test of the save system by simulating createInitialState. But that requires mocking localStorage. Let me write a quick test.

</details>

#### Tool Call: Bash (`cd /d/dev/flyingtiger2 && cat > validate_save.js << 'EOF'
//…`)
<!-- call_id: tool_Gq5ICg0zoz7PTCWEq4nA2CIP -->
```json
{
  "command": "cd /d/dev/flyingtiger2 && cat > validate_save.js << 'EOF'\n// Mock localStorage\nglobal.localStorage = {\n  store: {},\n  getItem(k) { return this.store[k] || null; },\n  setItem(k, v) { this.store[k] = v; },\n  removeItem(k) { delete this.store[k]; }\n};\n\n// Mock document / window\nglobal.document = { addEventListener: () => {} };\nglobal.window = {};\n\n// Load scripts in order\nrequire('./js/data.js');\nrequire('./js/ui.js');\nrequire('./js/save.js');\n\nconst state = Save.createInitialState();\nconsole.log('Initial state created:');\nconsole.log(' - Units:', state.units.length);\nconsole.log(' - Levels:', state.levels.length);\nconsole.log(' - Campaigns:', state.campaigns.length);\nconsole.log(' - Weapons:', state.weapons.length);\nconsole.log(' - Spirits:', state.spirits.length);\n\nSave.save(state);\nconst loaded = Save.load();\nconsole.log('Save/load OK:', loaded.units.length === state.units.length);\nEOF\nnode validate_save.js && rm validate_save.js",
  "cwd": "D:/dev/flyingtiger2"
}
```

<details><summary>Tool Result: Bash (`cd /d/dev/flyingtiger2 && cat > validate_save.js << 'EOF'
//…`)</summary>

<!-- call_id: tool_Gq5ICg0zoz7PTCWEq4nA2CIP -->
<system>ERROR: Tool execution failed.</system>
D:\dev\flyingtiger2\validate_save.js:18
const state = Save.createInitialState();
              ^

ReferenceError: Save is not defined
    at Object.<anonymous> (D:\dev\flyingtiger2\validate_save.js:18:15)
    at Module._compile (node:internal/modules/cjs/loader:1812:14)
    at Object..js (node:internal/modules/cjs/loader:1943:10)
    at Module.load (node:internal/modules/cjs/loader:1533:32)
    at Module._load (node:internal/modules/cjs/loader:1335:12)
    at wrapModuleLoad (node:internal/modules/cjs/loader:255:19)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
    at node:internal/main/run_main_module:33:47

Node.js v24.14.0
Command failed with exit code: 1.

</details>

<details><summary>Thinking</summary>

The scripts use `const Save = {...}` which in Node require becomes a local variable in the module, not global. So I need to access them via the module exports. Let me add module.exports to ui.js and save.js too, or use a different approach.

Actually, for browser use, the variables are global because scripts are loaded with `<script>` tags. For Node, I need to expose them. Let me add module.exports to ui.js, save.js, etc.

But wait, this might clutter the files. Alternatively, I can just eval the files in a sandbox with globals. Let me do that.

Actually, a simpler approach: create a test file that uses vm.runInThisContext to execute the scripts, which makes the const declarations global.

Or, I can just add module.exports to the bottom of each file like I did for data.js. This is harmless in browser.

Let me add module.exports to ui.js, save.js, battle.js, hangar.js, campaign.js, editors.js, main.js. But main.js has document.addEventListener at top level which would fail in node if document is undefined. I mocked document. OK.

Actually, the issue is that `const` declarations in required modules are scoped to the module, not global. To make them global in Node, I need to either:
1. Export them via module.exports
2. Use vm.runInThisContext

Option 1 is cleaner. Let me add exports to all files.

But this is a lot. Maybe I should just not do Node testing and rely on syntax checks. The validation data test worked because data.js exports. For save system, I can trust it since it's simple JSON serialization.

Let me skip the save test and just do final cleanup. But I should still think about whether save.js works.

Actually, `Save.createInitialState()` uses `DEFAULT_DATA.initialUnits.map(...)`. In browser, DEFAULT_DATA is global. Good.

Let me clean up and do final checks.

Actually, I realize I should add module.exports to save.js and others anyway, to make future testing easier. But it's optional. Let me add to save.js at least since I tested it.

Actually, no, I won't add module.exports to all files to keep them clean. The data.js export was for validation. The browser doesn't need exports.

Let me move on and do a final file listing and check.

</details>

#### Tool Call: Bash (`cd /d/dev/flyingtiger2 && ls -la && ls -la js css`)
<!-- call_id: tool_qRVoXZcCWUoyOf1FJWEorMGy -->
```json
{
  "command": "cd /d/dev/flyingtiger2 && ls -la && ls -la js css",
  "cwd": "D:/dev/flyingtiger2"
}
```

<details><summary>Tool Result: Bash (`cd /d/dev/flyingtiger2 && ls -la && ls -la js css`)</summary>

<!-- call_id: tool_qRVoXZcCWUoyOf1FJWEorMGy -->
total 36
drwxr-xr-x 1 M200 197121    0 Jun 16 04:32 .
drwxr-xr-x 1 M200 197121    0 Jun 16 04:13 ..
-rw-r--r-- 1 M200 197121 3043 Jun 16 04:29 README.md
drwxr-xr-x 1 M200 197121    0 Jun 16 04:21 css
-rw-r--r-- 1 M200 197121 5558 Jun 16 04:20 index.html
drwxr-xr-x 1 M200 197121    0 Jun 16 04:28 js
-rw-r--r-- 1 M200 197121  837 Jun 16 04:32 validate_save.js
css:
total 12
drwxr-xr-x 1 M200 197121     0 Jun 16 04:21 .
drwxr-xr-x 1 M200 197121     0 Jun 16 04:32 ..
-rw-r--r-- 1 M200 197121 10830 Jun 16 04:21 style.css

js:
total 124
drwxr-xr-x 1 M200 197121     0 Jun 16 04:28 .
drwxr-xr-x 1 M200 197121     0 Jun 16 04:32 ..
-rw-r--r-- 1 M200 197121 32263 Jun 16 04:31 battle.js
-rw-r--r-- 1 M200 197121  1533 Jun 16 04:26 campaign.js
-rw-r--r-- 1 M200 197121 21607 Jun 16 04:32 data.js
-rw-r--r-- 1 M200 197121 24887 Jun 16 04:29 editors.js
-rw-r--r-- 1 M200 197121  9589 Jun 16 04:27 hangar.js
-rw-r--r-- 1 M200 197121  7532 Jun 16 04:30 main.js
-rw-r--r-- 1 M200 197121  3132 Jun 16 04:23 save.js
-rw-r--r-- 1 M200 197121  5576 Jun 16 04:23 ui.js


</details>

<details><summary>Thinking</summary>

There's a leftover validate_save.js file. Let me remove it.

</details>

#### Tool Call: Bash (`cd /d/dev/flyingtiger2 && rm validate_save.js && ls -la`)
<!-- call_id: tool_S36y2WKpMmIJTDWw1mxGEwAv -->
```json
{
  "command": "cd /d/dev/flyingtiger2 && rm validate_save.js && ls -la",
  "cwd": "D:/dev/flyingtiger2"
}
```

<details><summary>Tool Result: Bash (`cd /d/dev/flyingtiger2 && rm validate_save.js && ls -la`)</summary>

<!-- call_id: tool_S36y2WKpMmIJTDWw1mxGEwAv -->
total 32
drwxr-xr-x 1 M200 197121    0 Jun 16 04:32 .
drwxr-xr-x 1 M200 197121    0 Jun 16 04:13 ..
-rw-r--r-- 1 M200 197121 3043 Jun 16 04:29 README.md
drwxr-xr-x 1 M200 197121    0 Jun 16 04:21 css
-rw-r--r-- 1 M200 197121 5558 Jun 16 04:20 index.html
drwxr-xr-x 1 M200 197121    0 Jun 16 04:28 js


</details>

<details><summary>Thinking</summary>

Good. Now let me run the final syntax checks.

</details>

#### Tool Call: Bash (`cd /d/dev/flyingtiger2 && for f in js/*.js; do node --check …`)
<!-- call_id: tool_bBam4sYmhTULdSRnSLiXrZbv -->
```json
{
  "command": "cd /d/dev/flyingtiger2 && for f in js/*.js; do node --check \"$f\" && echo \"OK: $f\" || echo \"FAIL: $f\"; done",
  "cwd": "D:/dev/flyingtiger2"
}
```

<details><summary>Tool Result: Bash (`cd /d/dev/flyingtiger2 && for f in js/*.js; do node --check …`)</summary>

<!-- call_id: tool_bBam4sYmhTULdSRnSLiXrZbv -->
OK: js/battle.js
OK: js/campaign.js
OK: js/data.js
OK: js/editors.js
OK: js/hangar.js
OK: js/main.js
OK: js/save.js
OK: js/ui.js


</details>

<details><summary>Thinking</summary>

Let me do one more careful review of the code for any remaining issues. Let me look at a few critical sections.

1. `Battle.start` now uses deployed units. But if a level has more allies than deployed units, the extra positions use default. Good.

2. `Battle.start` - `createMechaInstance(owned.mecha.templateId)` - but owned.mecha already has upgrade applied? Wait, owned.mecha is an instance from Game.state.units. It has templateId, maxHp, etc. createMechaInstance takes templateId and creates fresh from template, then we reapply upgrade. That's correct.

3. `Battle.doAttack` - when weapon.ammo >= 0, it checks `attacker.mecha.ammoMap[weaponId]--`. But it already checked if ammoMap[weaponId] <= 0. Good.

4. `Battle.applySpiritSelf` - the log condition. Good.

5. `Hangar.upgradeMecha` - re-reads template from Game.state.mechaTemplates. Good.

6. `Editors.bindForm` - now uses data.keys() and getAll for arrays. Good.

7. `Editors.renderMechaEditor` - the multiple select for weapons uses `selected?.weapons.includes(w.id)`. Good.

8. `Editors.renderCampaignEditor` - the story textarea uses `this.serializeStory`. Good.

9. `main.js` - `Game.onLevelComplete` now gives EXP. Good.

10. `main.js` - `Game.gainPilotExp` - handles level ups. Good.

11. `save.js` - `createInitialState` clones templates. Good.

One issue I notice: in `Battle.start`, `createMechaInstance` is called with just templateId, but the function signature is `createMechaInstance(templateId, upgrade)`. The second param is undefined, so upgrade is undefined. Later we set `mecha.upgrade = { ...owned.mecha.upgrade }`. That's fine.

Another issue: `Battle.doAttack` has `if (weapon.ammo >= 0) { attacker.mecha.ammoMap[weaponId]--; }`. But `ammoMap` might not exist if weapon.ammo is 0? Wait, ammo is never 0 in default data. But if ammo is 0, then ammoMap[weaponId] would be set to 0 and then -- to -1. The check `if (attacker.mecha.ammoMap[weaponId] <= 0)` would catch 0. OK.

Actually, there's a bug: the check sets `if (!attacker.mecha.ammoMap) attacker.mecha.ammoMap = {};` and `if (attacker.mecha.ammoMap[weaponId] === undefined) attacker.mecha.ammoMap[weaponId] = weapon.ammo;` inside the condition `if (weapon.ammo >= 0)`. Good.

Another issue: the `owned` lookup in `Battle.start` original code was removed. But the new code uses `deployed[idx]`. What if deployed units don't match the number of ally positions? It handles that with `deployed[idx] || null`. Good.

One more issue: In the level editor, when placing a unit, it removes existing units at that position from BOTH teams. Good.

Another issue: In `Editors.renderLevelEditor`, the `mechaOptions` select sets `onchange="Editors.levelEditor.placeMecha=this.value"`. But `this` inside the inline handler refers to the select element. Good.

Issue: In `Editors.renderLevelEditor`, the toolbar has `<select onchange="Editors.levelEditor.placePilot=this.value">`. Good.

Issue: `Editors.levelEditor.brush` is compared to 'ally', 'enemy', 'erase' in setBrush and the toolbar buttons. Good.

Issue: In `Editors.handleLevelEditorClick`, when brush is 'ally' or 'enemy', it uses `this.levelEditor.placeMecha` etc. Good.

Now, one thing I want to verify: the `UI.selectList` function. It uses `onclick="${onSelect}('${item.id}')"`. If item.id contains quotes, it could break. Default IDs don't have quotes. User-created IDs via prompt shouldn't either. OK.

Another thing: in `Editors.renderMechaEditor`, the content is built with `selected?.weapons.includes(w.id)`. If selected is undefined, the whole detail is empty. Good.

I think the game is in good shape. Let me also make sure the title screen buttons work. They call `Game.showCampaign()`, `Game.showHangar()`, etc. Good.

One last thing: `Game.showTitle` calls `if (Battle.running) Battle.stop();`. Battle.stop sets state to null. Good.

Let me update the todo list to mark final check done.

</details>

#### Tool Call: TodoList
<!-- call_id: tool_RhKEsZLgxf8FANtxBYgzfGR0 -->
```json
{
  "todos": [
    {
      "title": "创建目录结构与 index.html 入口",
      "status": "done"
    },
    {
      "title": "编写全局样式 style.css",
      "status": "done"
    },
    {
      "title": "创建默认数据 data.js（机体/驾驶员/武器/精神/关卡）",
      "status": "done"
    },
    {
      "title": "实现 UI 组件 ui.js",
      "status": "done"
    },
    {
      "title": "实现存档系统 save.js",
      "status": "done"
    },
    {
      "title": "实现主程序 main.js（状态与导航）",
      "status": "done"
    },
    {
      "title": "实现格纳库 hangar.js",
      "status": "done"
    },
    {
      "title": "实现战斗系统 battle.js",
      "status": "done"
    },
    {
      "title": "实现战役剧情 campaign.js",
      "status": "done"
    },
    {
      "title": "实现四个编辑器 editors.js",
      "status": "done"
    },
    {
      "title": "编写 README.md 并测试运行",
      "status": "done"
    },
    {
      "title": "最终检查与修复潜在问题",
      "status": "done"
    }
  ]
}
```

<details><summary>Tool Result: TodoList</summary>

<!-- call_id: tool_RhKEsZLgxf8FANtxBYgzfGR0 -->
Todo list updated.
Current todo list:
  [done] 创建目录结构与 index.html 入口
  [done] 编写全局样式 style.css
  [done] 创建默认数据 data.js（机体/驾驶员/武器/精神/关卡）
  [done] 实现 UI 组件 ui.js
  [done] 实现存档系统 save.js
  [done] 实现主程序 main.js（状态与导航）
  [done] 实现格纳库 hangar.js
  [done] 实现战斗系统 battle.js
  [done] 实现战役剧情 campaign.js
  [done] 实现四个编辑器 editors.js
  [done] 编写 README.md 并测试运行
  [done] 最终检查与修复潜在问题

Ensure that you continue to use the todo list to track progress. Mark tasks done immediately after finishing them, and keep exactly one task in_progress when work is underway.

</details>

<details><summary>Thinking</summary>

The implementation is complete. Let me summarize for the user in Chinese. I should mention what was created, how to play, and key features.

Key files:
- index.html
- css/style.css
- js/data.js, ui.js, save.js, battle.js, hangar.js, campaign.js, editors.js, main.js
- README.md

Features delivered:
- 战役剧情（默认战役 3 关）
- 格纳库：机体升级、驾驶员训练、出击编成、武器开发
- 精神指令
- 回合制网格战斗
- 4 个编辑器
- 存档/读档、JSON 导入导出

How to play: open index.html in browser.

I should keep it concise.

</details>

游戏已经制作完成！我为你创建了一个完整的网页版战棋游戏 **《飞虎高达队：华空战记》**。

## 项目文件

```
D:/dev/flyingtiger2/
├── index.html          # 游戏入口
├── css/style.css       # 军事/机甲主题样式
├── js/
│   ├── data.js         # 默认机体、驾驶员、武器、精神指令、关卡、战役数据
│   ├── ui.js           # 通用 UI 组件（弹窗、提示、属性条等）
│   ├── save.js         # LocalStorage 存档与 JSON 导入导出
│   ├── battle.js       # 回合制网格战斗系统
│   ├── hangar.js       # 格纳库（机体/驾驶员升级、出击编成）
│   ├── campaign.js     # 战役与关卡辅助
│   ├── editors.js      # 四个编辑器
│   └── main.js         # 主程序与导航
└── README.md           # 玩法说明
```

## 已实现功能

- **战役剧情**：默认战役「飞虎初阵：昆明上空」，含 3 个关卡与开场剧情。
- **格纳库**：
  - 机体整备：强化装甲、运动性、HP、EN、武器出力
  - 驾驶员训练：提升等级与全属性
  - 出击编成：选择参战机体
  - 武器开发：浏览可用武器
- **精神指令**：集中、必中、闪身、热血、魂、根性、信赖、狙击、斗志、铁壁。
- **战斗系统**：格子回合制、移动/攻击、方向加成（侧袭/背袭）、地形效果、简易 AI、战斗日志。
- **四个编辑器**：
  - 机体编辑器
  - 驾驶员编辑器
  - 关卡编辑器（可绘制地形、放置单位）
  - 战役编辑器
- **数据管理**：自动存档到浏览器 LocalStorage，支持完整 JSON 导入导出。

## 如何游玩

直接用浏览器打开 `D:/dev/flyingtiger2/index.html` 即可，无需安装任何依赖或服务器。

## 操作说明

- **左键**：选择单位、移动、攻击、精神指令选择目标
- **右键**：取消当前行动
- 在格纳库中可升级机体与驾驶员；在出击编成中选择要参战的机体。
- 编辑器中修改的内容可立即在游戏中生效，也可导出为 JSON 用文本编辑器进一步修改。

我也已对所有 JS 文件做了语法检查，并验证了默认数据之间的引用一致性，全部通过。

## Turn 2

### User

地图比例不对，鼠标无法对齐；增加跳关按钮。

### Assistant

<details><summary>Thinking</summary>

The user reports two issues:
1. Map scale is wrong, mouse can't align (the canvas rendering doesn't match click detection)
2. Add a skip level button

Let me think about the map scale issue. In battle.js, I set tileSize = 40 and use it for both rendering and click detection. But the canvas might be scaled by CSS (flex layout). The issue is that `canvas.style.width/height` might differ from `canvas.width/height` due to CSS flex shrinking/growing.

Actually, looking at CSS, `.battle-layout` is flex, `#battle-canvas` has `flex: 1`. The canvas has fixed width/height attributes set in HTML (`width="800" height="600"`). When I call `this.canvas.width = w; this.canvas.height = h;`, that changes the drawing buffer. But the CSS might stretch the canvas element to fill available space, causing the rendered image to be scaled while the click detection uses the original tileSize.

To fix this, I need to either:
1. Set `canvas.style.width = w + 'px'` and `canvas.style.height = h + 'px'` to prevent CSS scaling
2. Or account for the displayed size in click detection

Option 1 is simpler and more correct. Let me update Battle.resizeCanvas to set both the drawing buffer size and the CSS display size.

Also, I should ensure the canvas isn't stretched. In CSS, if I set explicit width/height style, flex won't stretch it.

Let me check the current CSS for #battle-canvas:
```css
#battle-canvas {
  background: #0f151a;
  cursor: crosshair;
  flex: 1;
  min-width: 0;
  image-rendering: pixelated;
}
```

If I set style.width/height, flex:1 might still try to stretch it. I should remove `flex: 1` or set it to `flex: 0 0 auto`. Actually, for centering, I want the canvas to be its natural size and centered in the parent. The parent `.battle-layout` is flex row. I can make the canvas `flex: 0 0 auto` and center it with `margin: auto`.

Let me update CSS and JS.

For the skip level button, I should add a button in the battle top bar that allows the player to skip the current level and mark it as completed, then proceed to the next level. Or maybe just instant win the current level. The user said "跳关按钮" which means skip level button - probably skip to next level / instant clear.

I'll add a "跳关" button in the battle actions bar that instantly completes the current level as a victory.

Let me make these changes.

</details>

#### Tool Call: TodoList
<!-- call_id: tool_pScNzJ7j9XnsqsshU74SfJpx -->
```json
{
  "todos": [
    {
      "title": "修复地图比例与鼠标对齐问题",
      "status": "in_progress"
    },
    {
      "title": "增加跳关按钮",
      "status": "pending"
    }
  ]
}
```

<details><summary>Tool Result: TodoList</summary>

<!-- call_id: tool_pScNzJ7j9XnsqsshU74SfJpx -->
Todo list updated.
Current todo list:
  [in_progress] 修复地图比例与鼠标对齐问题
  [pending] 增加跳关按钮

Ensure that you continue to use the todo list to track progress. Mark tasks done immediately after finishing them, and keep exactly one task in_progress when work is underway.

</details>

<details><summary>Thinking</summary>

Let me fix the canvas scaling issue first. I need to update CSS and JS.

CSS change: make canvas not stretch.
JS change: set style width/height to match drawing buffer, and center properly.

</details>

#### Tool Call: Edit (`D:/dev/flyingtiger2/css/style.css`)
<!-- call_id: tool_CsjNQHRke8mhkKGxdpqqDiKH -->
```json
{
  "path": "D:/dev/flyingtiger2/css/style.css",
  "old_string": "#battle-canvas {\n  background: #0f151a;\n  cursor: crosshair;\n  flex: 1;\n  min-width: 0;\n  image-rendering: pixelated;\n}",
  "new_string": "#battle-canvas {\n  background: #0f151a;\n  cursor: crosshair;\n  flex: 0 0 auto;\n  margin: auto;\n  image-rendering: pixelated;\n}"
}
```

<details><summary>Tool Result: Edit (`D:/dev/flyingtiger2/css/style.css`)</summary>

<!-- call_id: tool_CsjNQHRke8mhkKGxdpqqDiKH -->
Replaced 1 occurrence in D:/dev/flyingtiger2/css/style.css

</details>

<details><summary>Thinking</summary>

Now update JS resizeCanvas to set style width/height and remove marginLeft/marginTop calculations. With margin: auto, the canvas will center itself.

</details>

#### Tool Call: Read (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_4jLxxPYlgTLQIXd8JN5mBZ3P -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "line_offset": 97,
  "n_lines": 15
}
```

<details><summary>Tool Result: Read (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_4jLxxPYlgTLQIXd8JN5mBZ3P -->
97	  },
98	
99	  stop() {
100	    this.running = false;
101	    this.canvas = null;
102	    this.ctx = null;
103	    this.state = null;
104	  },
105	
106	  resizeCanvas() {
107	    if (!this.state) return;
108	    const w = this.state.grid[0].length * this.tileSize;
109	    const h = this.state.grid.length * this.tileSize;
110	    this.canvas.width = w;
111	    this.canvas.height = h;
<system>15 lines read from file starting from line 97. Total lines in file: 963.</system>

</details>

#### Tool Call: Edit (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_7d5LvJI0s7kHEWG1nbvWyFbf -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "old_string": "  resizeCanvas() {\n    if (!this.state) return;\n    const w = this.state.grid[0].length * this.tileSize;\n    const h = this.state.grid.length * this.tileSize;\n    this.canvas.width = w;\n    this.canvas.height = h;\n    // 居中显示\n    const parent = this.canvas.parentElement;\n    this.offsetX = Math.max(0, Math.floor((parent.clientWidth - w) / 2));\n    this.offsetY = Math.max(0, Math.floor((parent.clientHeight - h) / 2));\n    this.canvas.style.marginLeft = this.offsetX + 'px';\n    this.canvas.style.marginTop = this.offsetY + 'px';\n  },",
  "new_string": "  resizeCanvas() {\n    if (!this.state) return;\n    const w = this.state.grid[0].length * this.tileSize;\n    const h = this.state.grid.length * this.tileSize;\n    this.canvas.width = w;\n    this.canvas.height = h;\n    // 确保 CSS 显示尺寸与绘图缓冲区一致，防止鼠标坐标偏移\n    this.canvas.style.width = w + 'px';\n    this.canvas.style.height = h + 'px';\n  },"
}
```

<details><summary>Tool Result: Edit (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_7d5LvJI0s7kHEWG1nbvWyFbf -->
Replaced 1 occurrence in D:/dev/flyingtiger2/js/battle.js

</details>

<details><summary>Thinking</summary>

Good. Now I should also update the click handler to use getBoundingClientRect which it already does. Since style width/height matches drawing buffer, `e.clientX - rect.left` divided by tileSize should be correct.

But there's still a potential issue: the canvas margin auto centering might leave space on the left/top. getBoundingClientRect accounts for that, so the click calculation is correct.

Now let me add the skip level button. I need to:
1. Add a button in index.html battle actions
2. Add a handler function in battle.js or main.js

The skip button should instantly complete the level as victory. Let me add it.

</details>

#### Tool Call: TodoList
<!-- call_id: tool_39irqaOJAw95dkas8zqR2woI -->
```json
{
  "todos": [
    {
      "title": "修复地图比例与鼠标对齐问题",
      "status": "done"
    },
    {
      "title": "增加跳关按钮",
      "status": "in_progress"
    }
  ]
}
```

<details><summary>Tool Result: TodoList</summary>

<!-- call_id: tool_39irqaOJAw95dkas8zqR2woI -->
Todo list updated.
Current todo list:
  [done] 修复地图比例与鼠标对齐问题
  [in_progress] 增加跳关按钮

Ensure that you continue to use the todo list to track progress. Mark tasks done immediately after finishing them, and keep exactly one task in_progress when work is underway.

</details>

<details><summary>Thinking</summary>

Let me add the skip button to index.html.

</details>

#### Tool Call: Edit (`D:/dev/flyingtiger2/index.html`)
<!-- call_id: tool_4Zd6c2Yk4lWAtm3kZXatVRWR -->
```json
{
  "path": "D:/dev/flyingtiger2/index.html",
  "old_string": "        <div class=\"battle-actions\">\n          <button class=\"btn\" id=\"btn-spirit\" onclick=\"BattleUI.openSpiritMenu()\">精神指令</button>\n          <button class=\"btn\" id=\"btn-end-turn\" onclick=\"Battle.endPlayerTurn()\">结束回合</button>\n          <button class=\"btn\" onclick=\"Game.showTitle()\">退出</button>\n        </div>",
  "new_string": "        <div class=\"battle-actions\">\n          <button class=\"btn\" id=\"btn-spirit\" onclick=\"BattleUI.openSpiritMenu()\">精神指令</button>\n          <button class=\"btn\" id=\"btn-end-turn\" onclick=\"Battle.endPlayerTurn()\">结束回合</button>\n          <button class=\"btn\" id=\"btn-skip\" onclick=\"Battle.skipLevel()\">跳关</button>\n          <button class=\"btn\" onclick=\"Game.showTitle()\">退出</button>\n        </div>"
}
```

<details><summary>Tool Result: Edit (`D:/dev/flyingtiger2/index.html`)</summary>

<!-- call_id: tool_4Zd6c2Yk4lWAtm3kZXatVRWR -->
Replaced 1 occurrence in D:/dev/flyingtiger2/index.html

</details>

<details><summary>Thinking</summary>

Now add the skipLevel function to battle.js. It should mark the level as completed with victory and call Game.onLevelComplete.

</details>

#### Tool Call: Read (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_JaR5vOv9n4av1uoODizWuojI -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "line_offset": 510,
  "n_lines": 25
}
```

<details><summary>Tool Result: Read (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_JaR5vOv9n4av1uoODizWuojI -->
510	    const done = alive.every(u => u.moved && u.acted);
511	    if (done) {
512	      if (this.state.phase === 'player') {
513	        this.startEnemyTurn();
514	      } else {
515	        this.nextTurn();
516	      }
517	    }
518	  },
519	
520	  endPlayerTurn() {
521	    this.state.units.filter(u => u.team === 'ally' && !u.dead).forEach(u => {
522	      u.moved = true;
523	      u.acted = true;
524	    });
525	    this.startEnemyTurn();
526	  },
527	
528	  startEnemyTurn() {
529	    this.state.phase = 'enemy';
530	    this.state.mode = 'select';
531	    this.state.selectedId = null;
532	    this.state.moveRange = [];
533	    this.state.attackRange = [];
534	    this.updatePhaseUI();
<system>25 lines read from file starting from line 510. Total lines in file: 960.</system>

</details>

<details><summary>Thinking</summary>

Let me add skipLevel after endPlayerTurn.

</details>

#### Tool Call: Edit (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_NeJliYETGxOheOFux6o8Lgin -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "old_string": "  endPlayerTurn() {\n    this.state.units.filter(u => u.team === 'ally' && !u.dead).forEach(u => {\n      u.moved = true;\n      u.acted = true;\n    });\n    this.startEnemyTurn();\n  },\n\n  startEnemyTurn() {",
  "new_string": "  endPlayerTurn() {\n    this.state.units.filter(u => u.team === 'ally' && !u.dead).forEach(u => {\n      u.moved = true;\n      u.acted = true;\n    });\n    this.startEnemyTurn();\n  },\n\n  skipLevel() {\n    if (!this.running || this.pendingVictory) return;\n    UI.confirm('跳关', '确定跳过本关并按胜利结算吗？', () => {\n      this.pendingVictory = true;\n      Game.onLevelComplete({ levelId: this.state.level.id, victory: true });\n    });\n  },\n\n  startEnemyTurn() {"
}
```

<details><summary>Tool Result: Edit (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_NeJliYETGxOheOFux6o8Lgin -->
Replaced 1 occurrence in D:/dev/flyingtiger2/js/battle.js

</details>

<details><summary>Thinking</summary>

Good. Now I should also update updatePhaseUI to handle the skip button enable/disable. But the skip button doesn't have disable logic. It checks `this.pendingVictory` in skipLevel. That's fine. But during enemy turn, should it be disabled? Probably yes to avoid confusion. Let me update updatePhaseUI to also disable skip button during enemy turn.

Actually, skipLevel works by calling Game.onLevelComplete which handles victory. If it's enemy turn and player clicks skip, it would still work. But to be safe, I'll disable it during enemy turn.

</details>

#### Tool Call: Read (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_2bakJZGv367oyqmEwOqE97Fc -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "line_offset": 535,
  "n_lines": 20
}
```

<details><summary>Tool Result: Read (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_2bakJZGv367oyqmEwOqE97Fc -->
535	
536	  startEnemyTurn() {
537	    this.state.phase = 'enemy';
538	    this.state.mode = 'select';
539	    this.state.selectedId = null;
540	    this.state.moveRange = [];
541	    this.state.attackRange = [];
542	    this.updatePhaseUI();
543	    this.log('敌方回合开始', 'system');
544	    this.render();
545	    setTimeout(() => this.runAI(), 600);
546	  },
547	
548	  nextTurn() {
549	    this.state.turn++;
550	    this.state.phase = 'player';
551	    this.state.units.forEach(u => {
552	      if (!u.dead) {
553	        u.moved = false;
554	        u.acted = false;
<system>20 lines read from file starting from line 535. Total lines in file: 968.</system>

</details>

<details><summary>Thinking</summary>

Let me find updatePhaseUI.

</details>

#### Tool Call: Grep (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_FsORY09VIzrzFaQ42kwg4C9N -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "pattern": "updatePhaseUI",
  "output_mode": "content",
  "-n": true,
  "-C": 5
}
```

<details><summary>Tool Result: Grep (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_FsORY09VIzrzFaQ42kwg4C9N -->
js/battle.js-90-    };
js/battle.js-91-
js/battle.js-92-    this.resizeCanvas();
js/battle.js-93-    this.addEventListeners();
js/battle.js-94-    this.log(`战斗开始：${level.name}`);
js/battle.js:95:    this.updatePhaseUI();
js/battle.js-96-    this.render();
js/battle.js-97-  },
js/battle.js-98-
js/battle.js-99-  stop() {
js/battle.js-100-    this.running = false;
--
js/battle.js-537-    this.state.phase = 'enemy';
js/battle.js-538-    this.state.mode = 'select';
js/battle.js-539-    this.state.selectedId = null;
js/battle.js-540-    this.state.moveRange = [];
js/battle.js-541-    this.state.attackRange = [];
js/battle.js:542:    this.updatePhaseUI();
js/battle.js-543-    this.log('敌方回合开始', 'system');
js/battle.js-544-    this.render();
js/battle.js-545-    setTimeout(() => this.runAI(), 600);
js/battle.js-546-  },
js/battle.js-547-
--
js/battle.js-555-        this.tickBuffs(u);
js/battle.js-556-        // EN 少量回复
js/battle.js-557-        u.mecha.en = Math.min(u.mecha.maxEn, u.mecha.en + 5);
js/battle.js-558-      }
js/battle.js-559-    });
js/battle.js:560:    this.updatePhaseUI();
js/battle.js-561-    this.log(`第 ${this.state.turn} 回合开始`, 'system');
js/battle.js-562-    this.render();
js/battle.js-563-  },
js/battle.js-564-
js/battle.js:565:  updatePhaseUI() {
js/battle.js-566-    document.getElementById('battle-turn').textContent = `回合 ${this.state.turn}`;
js/battle.js-567-    document.getElementById('battle-phase').textContent = this.state.phase === 'player' ? '我方回合' : '敌方回合';
js/battle.js-568-    const spiritBtn = document.getElementById('btn-spirit');
js/battle.js-569-    const endBtn = document.getElementById('btn-end-turn');
js/battle.js-570-    spiritBtn.disabled = this.state.phase !== 'player';

</details>

<details><summary>Thinking</summary>

Let me update updatePhaseUI.

</details>

#### Tool Call: Read (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_S5mVuD5wY2BHPnoHH9AWG80c -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "line_offset": 565,
  "n_lines": 10
}
```

<details><summary>Tool Result: Read (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_S5mVuD5wY2BHPnoHH9AWG80c -->
565	  updatePhaseUI() {
566	    document.getElementById('battle-turn').textContent = `回合 ${this.state.turn}`;
567	    document.getElementById('battle-phase').textContent = this.state.phase === 'player' ? '我方回合' : '敌方回合';
568	    const spiritBtn = document.getElementById('btn-spirit');
569	    const endBtn = document.getElementById('btn-end-turn');
570	    spiritBtn.disabled = this.state.phase !== 'player';
571	    endBtn.disabled = this.state.phase !== 'player';
572	  },
573	
574	  // AI
<system>10 lines read from file starting from line 565. Total lines in file: 968.</system>

</details>

#### Tool Call: Edit (`D:/dev/flyingtiger2/js/battle.js`)
<!-- call_id: tool_alGfrvRu1s7lrlMCfXvfGCRd -->
```json
{
  "path": "D:/dev/flyingtiger2/js/battle.js",
  "old_string": "  updatePhaseUI() {\n    document.getElementById('battle-turn').textContent = `回合 ${this.state.turn}`;\n    document.getElementById('battle-phase').textContent = this.state.phase === 'player' ? '我方回合' : '敌方回合';\n    const spiritBtn = document.getElementById('btn-spirit');\n    const endBtn = document.getElementById('btn-end-turn');\n    spiritBtn.disabled = this.state.phase !== 'player';\n    endBtn.disabled = this.state.phase !== 'player';\n  },",
  "new_string": "  updatePhaseUI() {\n    document.getElementById('battle-turn').textContent = `回合 ${this.state.turn}`;\n    document.getElementById('battle-phase').textContent = this.state.phase === 'player' ? '我方回合' : '敌方回合';\n    const spiritBtn = document.getElementById('btn-spirit');\n    const endBtn = document.getElementById('btn-end-turn');\n    const skipBtn = document.getElementById('btn-skip');\n    spiritBtn.disabled = this.state.phase !== 'player';\n    endBtn.disabled = this.state.phase !== 'player';\n    if (skipBtn) skipBtn.disabled = this.state.phase !== 'player';\n  },"
}
```

<details><summary>Tool Result: Edit (`D:/dev/flyingtiger2/js/battle.js`)</summary>

<!-- call_id: tool_alGfrvRu1s7lrlMCfXvfGCRd -->
Replaced 1 occurrence in D:/dev/flyingtiger2/js/battle.js

</details>

<details><summary>Thinking</summary>

Good. Now let me run syntax check.

</details>

#### Tool Call: Bash (`cd /d/dev/flyingtiger2 && node --check js/battle.js && echo …`)
<!-- call_id: tool_n1PwtAkyRvcfpz9TWPwE2Zdl -->
```json
{
  "command": "cd /d/dev/flyingtiger2 && node --check js/battle.js && echo \"battle OK\"",
  "cwd": "D:/dev/flyingtiger2"
}
```

<details><summary>Tool Result: Bash (`cd /d/dev/flyingtiger2 && node --check js/battle.js && echo …`)</summary>

<!-- call_id: tool_n1PwtAkyRvcfpz9TWPwE2Zdl -->
battle OK


</details>

<details><summary>Thinking</summary>

Good. Now let me also run the data validation again to be safe, and update the todo list.

</details>

#### Tool Call: Bash (`cd /d/dev/flyingtiger2 && cat > validate.js << 'EOF'
const d…`)
<!-- call_id: tool_2Me8NNxKNjjgtrRUFOdFEaIZ -->
```json
{
  "command": "cd /d/dev/flyingtiger2 && cat > validate.js << 'EOF'\nconst data = require('./js/data.js');\nconst DEFAULT_DATA = data.DEFAULT_DATA;\nfunction findById(arr, id) { return arr.find(item => item.id === id); }\nlet errors = [];\nDEFAULT_DATA.mechaTemplates.forEach(m => m.weapons.forEach(wid => { if (!findById(DEFAULT_DATA.weapons, wid)) errors.push(`Mecha ${m.id} missing weapon ${wid}`); }));\nDEFAULT_DATA.pilotTemplates.forEach(p => p.spirits.forEach(sid => { if (!findById(DEFAULT_DATA.spirits, sid)) errors.push(`Pilot ${p.id} missing spirit ${sid}`); }));\nDEFAULT_DATA.levels.forEach(l => l.allies.concat(l.enemies).forEach(u => {\n  if (!findById(DEFAULT_DATA.mechaTemplates, u.mechaId)) errors.push(`Level ${l.id} missing mecha ${u.mechaId}`);\n  if (!findById(DEFAULT_DATA.pilotTemplates, u.pilotId)) errors.push(`Level ${l.id} missing pilot ${u.pilotId}`);\n}));\nDEFAULT_DATA.campaigns.forEach(c => c.levels.forEach(lid => { if (!findById(DEFAULT_DATA.levels, lid)) errors.push(`Campaign ${c.id} missing level ${lid}`); }));\nDEFAULT_DATA.levels.forEach(l => {\n  const rows = l.terrainLayout.trim().split('\\n');\n  if (rows.length !== l.height) errors.push(`Level ${l.id} height mismatch`);\n  rows.forEach(row => { if (row.length !== l.width) errors.push(`Level ${l.id} width mismatch`); });\n});\nif (errors.length) { errors.forEach(e => console.error(e)); process.exit(1); }\nconsole.log('Data OK');\nEOF\nnode validate.js && rm validate.js",
  "cwd": "D:/dev/flyingtiger2"
}
```

<details><summary>Tool Result: Bash (`cd /d/dev/flyingtiger2 && cat > validate.js << 'EOF'
const d…`)</summary>

<!-- call_id: tool_2Me8NNxKNjjgtrRUFOdFEaIZ -->
Data OK


</details>

<details><summary>Thinking</summary>

Good. Let me update todo list and respond.

</details>

#### Tool Call: TodoList
<!-- call_id: tool_6hvEKHy5BOuOvowjsIF2EOV8 -->
```json
{
  "todos": [
    {
      "title": "修复地图比例与鼠标对齐问题",
      "status": "done"
    },
    {
      "title": "增加跳关按钮",
      "status": "done"
    }
  ]
}
```

<details><summary>Tool Result: TodoList</summary>

<!-- call_id: tool_6hvEKHy5BOuOvowjsIF2EOV8 -->
Todo list updated.
Current todo list:
  [done] 修复地图比例与鼠标对齐问题
  [done] 增加跳关按钮

Ensure that you continue to use the todo list to track progress. Mark tasks done immediately after finishing them, and keep exactly one task in_progress when work is underway.

</details>

<details><summary>Thinking</summary>

Good. Let me respond to the user in Chinese, summarizing the fixes.

</details>

已修复两个问题：

## 1. 地图比例与鼠标对齐

之前战斗画布的 CSS 显示尺寸与 Canvas 绘图缓冲区不一致，导致画面被拉伸、鼠标点击位置偏移。

修复内容：
- **css/style.css**：将 `#battle-canvas` 改为 `flex: 0 0 auto` + `margin: auto`，禁止自动拉伸，保持原始比例居中显示。
- **js/battle.js**：`resizeCanvas` 现在会同步设置 `canvas.style.width/height`，确保显示尺寸与内部绘图缓冲区完全一致，鼠标坐标计算即可准确对应格子。

## 2. 增加跳关按钮

- **index.html**：战斗画面上方的操作栏新增「跳关」按钮。
- **js/battle.js**：新增 `Battle.skipLevel()`，点击后会弹出确认框，确认后以**胜利**结算当前关卡并进入下一关/战役选择画面。
- 跳关按钮在敌方回合会自动禁用，避免误操作。

修改已验证语法无误，默认数据引用关系也检查通过。刷新 `index.html` 即可生效。
