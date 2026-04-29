# 全站 UI 视觉规范与改造说明（首页 / 测试页 / 结果页）

> 基于当前静态页已存在的「暖色奶油底 + 橙色能量渐变 + 轻噪点胶片质感 + 大圆角卡片」风格进行规范化与可复用组件化，目标是在不改变气质的前提下：统一视觉语言、提升可读性与层级、补齐“扫描线”效果，并为后续新增页面提供可复制的设计系统。

---

## 1) 设计目标与原则

- **统一性**：把现有零散样式（如 hero-gradient / option-btn / card-hover / grain-overlay）收敛为「Token + 组件规范」。
- **可读性优先**：正文、说明文、小字、弱化信息都要有明确对比度与字号梯度。
- **“尖塔感”氛围**：保留橙红能量渐变与暖底；以“噪点 + 扫描线”营造复古屏幕/胶片观感。
- **桌面优先（Desktop-first）**：以 1200px 内容宽为主，移动端作为压缩布局而非重做。

---

## 2) 全局 Design Tokens（配色 / 字体 / 圆角 / 阴影 / 动效）

### 2.1 配色（Color System）

#### 基础色（来自现有实现）
- **背景底色**：`#fffbf5`（奶油暖白）
- **页面渐变背景**：`from #fffbf5 to #fff7ed`
- **正文主色**：`#1c1917`（stone-900）
- **主色（Primary Orange）**：`#f97316`
- **主色加深（Primary Dark）**：`#ea580c`
- **强调色（Accent Amber）**：`#fbbf24`
- **警示/能量尾焰（Red）**：`#dc2626`

#### 推荐补齐的语义色（新增 Token，便于复用）
- **Border / Divider**：`rgba(251, 146, 60, 0.25)`（接近 orange-200/25）
- **Surface-1（卡片底）**：`#ffffff`
- **Surface-2（轻底卡片）**：`rgba(255,255,255,0.70)`（用于 result 二级块）
- **Muted Text**：`rgba(28,25,23,0.55)`
- **Subtle Text**：`rgba(28,25,23,0.40)`

#### 渐变规范
- **Hero 能量渐变（沿用）**：`linear-gradient(135deg, #f97316 0%, #ea580c 40%, #dc2626 100%)`
- **进度/条形渐变（沿用）**：`linear-gradient(90deg, #fb923c 0%, #fbbf24 100%)`

### 2.2 字体（Typography）

#### 字体族
- **Sans**：`system-ui, -apple-system, sans-serif`（现状，适合中文 UI）
- **Mono**：`ui-monospace, "SF Mono", "Cascadia Mono", monospace`（用于数字/比例/代码感标记）

#### 字号与字重梯度（建议标准）
- **H1 站点标识（首页 SLJT）**：桌面 `96–120px / 900`，字距 `0.12–0.18em`
- **页面标题（结果页主标题、测试页标题）**：`20–24px / 800–900`
- **正文**：`14–16px / 500–700`（问句建议 600–700）
- **辅助信息**：`11–12px / 500`（使用 mono 更“数值感”）

#### 行高
- **正文/问句**：`1.6–1.8`
- **小字/说明**：`1.5–1.7`

### 2.3 圆角（Radius）

- **Pill（主 CTA）**：`9999px`（圆角胶囊）
- **Card（主卡片）**：`24–28px`（现状 result 主卡片为 28px，建议统一）
- **Button / Option**：`16–20px`（测试页选项 2xl 可保留）
- **Badge / Tag**：`10–12px`

### 2.4 阴影（Shadow）

- **Elev-1（轻）**：`0 8px 24px rgba(249,115,22,0.10)`
- **Elev-2（中，卡片 hover）**：`0 20px 40px rgba(249,115,22,0.15) + 0 0 0 1px rgba(249,115,22,0.08)`（沿用 card-hover 语义）
- **Glow（CTA 脉冲）**：`0 0 20px rgba(249,115,22,0.30) -> 0 0 40px rgba(249,115,22,0.50)`（沿用 pulse-glow 语义）

### 2.5 动效（Motion）

- **默认过渡**：`200ms cubic-bezier(0.34, 1.56, 0.64, 1)`（沿用 option-btn 的弹性手感）
- **入场**：fade-in / slide-up（现有 keyframes，可继续用于模块级出现）
- **强调文字**：shimmer-text（适合用于“匹配度”或活动 Banner，避免大面积滥用）

---

## 3) 噪点与扫描线（Grain / Scanlines）规范与改造

### 3.1 噪点（现状：grain-overlay）

- **现状**：固定定位全屏、`opacity: 0.03`、SVG fractalNoise。
- **问题**：
  - 在浅底页面（测试页/结果页）使用会降低文字清晰度；
  - z-index=9999 容易覆盖弹层/Toast（若后续加入）。

#### 改造建议
- **仅用于氛围页/顶层背景**：建议默认只在首页（或 hero 场景）启用；测试页/结果页默认关闭或降噪。
- **分级 Token**：
  - `--fx-grain-opacity-hero: 0.035`
  - `--fx-grain-opacity-page: 0.015`
- **层级建议**：把 grain 放在背景装饰层（低于交互层），避免覆盖交互反馈。

### 3.2 扫描线（新增）

#### 视觉目标
- 轻微 CRT/扫描线质感：**细、淡、慢**，不要像“故障风”。

#### 规范参数（建议）
- **线高**：2px（1px 实际上更像摩尔纹，2px更稳）
- **透明度**：`0.03–0.06`（浅底用低值、深底用高值）
- **模式**：`repeating-linear-gradient(180deg, rgba(0,0,0,0.05) 0 1px, rgba(0,0,0,0) 1px 3px)`
- **动画（可选）**：缓慢位移 `8–16s`，营造“屏幕刷新”错觉

#### 应用范围
- **首页**：推荐 “grain + scanlines” 同时开，但 scanlines 更轻。
- **测试页/结果页**：默认只开 scanlines（低透明度），grain 关闭或更低。

---

## 4) 组件级视觉规范（卡片 / 按钮 / 标签 / 列表项）

### 4.1 卡片 Card

#### 基础卡片（Surface Card）
- 背景：`#fff`
- 边框：`1px solid rgba(251,146,60,0.25)`（接近 orange-200/25）
- 圆角：`28px`
- 内边距：桌面 `32–40px`，移动 `20–28px`
- 阴影：Elev-1

#### 强调卡片（Result 主卡片）
- 左右两侧能量条：`#f97316`（现状实现非常识别）
- 顶部标题：`orange-500/black`
- 内部信息分区：使用 `border-orange-100/60` 的分割线

#### Hover（仅用于可点击卡片）
- 位移：`translateY(-6px) rotate(-0.5deg)`（沿用 card-hover 的俏皮感）
- 阴影：Elev-2

### 4.2 按钮 Button

#### 主按钮 Primary CTA（首页“开始测试”）
- 形态：Pill
- 背景：`#fff`
- 文本：`#ea580c` 或 `#f97316`
- Hover：背景 `#fff7ed` + scale `1.03–1.05`
- Active：scale `0.95`
- 特效：允许使用 `pulse-glow`（仅主 CTA）

#### 次按钮 Secondary
- 文本按钮（如“← 首页 / 重测”）：
  - 默认：`text-stone-400`
  - hover：`text-orange-500`
  - 保持轻量，避免加边框造成头部拥挤

#### 选项按钮 Option（测试页 option-btn）
- 默认：白底 + `2px #fed7aa` 边框
- Hover：左侧“能量边”`-4px`（现状好用，建议保留作为强交互识别）
- Selected：在 hover 基础上增加轻阴影（现状已具备）

> 统一命名建议：把 `option-btn` 明确为组件（OptionButton），避免未来出现“相似但不一致”的选项块。

### 4.3 标签/徽章 Badge

- Q 编号（测试页）
  - 背景：`#f97316`
  - 文本：`#fff`
  - 圆角：`10–12px`
  - 字重：`800–900`

- 维度/辅助信息（mono）
  - 颜色：`text-stone-400`
  - 字号：`11px`

---

## 5) 页面级设计规范（覆盖：首页 / 测试页 / 结果页）

> 这里按你现有页面结构进行“规范化 + 改造建议”，不引入新的业务功能。

### 5.1 首页（/）

#### Layout
- **结构**：全屏居中布局（Flex column），背景为 MountainScene + hero 氛围层。
- **内容宽**：桌面 `max-w: 480–560px`（现状 max-w-lg 合适）。

#### Meta 信息（建议沿用现有）
- Title：SLJT - 杀戮尖塔流派打法偏好测试
- Description：34 道题，帮你找回顺手的流派…
- OG：title/description/url 同 layout metadata

#### 视觉改造建议
1) **Hero 文案层级更稳定**
- H1（SLJT）保持夸张字距，但建议把 `letterSpacing` 固定为 Token（例如 0.15em）
- 副标题与说明文字：统一弱化透明度层级（副标题 0.90、说明 0.55–0.65）

2) **噪点 + 扫描线组合**
- 首页保留 grain-overlay（可将 opacity 调到 0.035）
- 新增 scanlines-overlay（opacity 0.03–0.04）

3) **CTA 强识别**
- 保留白底橙字 + pulse-glow
- hover 的 scale 建议从 1.05 降到 1.03（更“稳重”，减少抖动感）

### 5.2 测试页（/test）

#### Layout
- **结构**：顶部 sticky Header（进度 + 导航） + 内容区（问题 + 选项） + footer。
- **内容宽**：桌面建议 `max-w: 640px`（现状 max-w-xl 合适）。

#### 视觉改造建议
1) **背景氛围更轻**
- 默认关闭 grain-overlay（避免影响长文本阅读）
- 可仅加轻 scanlines（opacity 0.02–0.03）

2) **Header 更“UI 化”**
- Header 的白色毛玻璃已不错；建议统一边框与阴影：
  - border：`orange-100/50`
  - shadow：可选 `0 2px 16px rgba(0,0,0,0.04)`（非常轻）

3) **选项按钮一致性**
- 选项文字建议固定行高 `leading-relaxed`
- hover 的左侧能量边保持；selected 状态建议补充“边框更深 + 内阴影轻微”（增强“已选”与“只是 hover”的区分）

4) **答题卡的状态色规范化**
- 当前题：orange 实心 + ring
- 已答：浅橙底 + 橙字 + 边框
- 未答：stone 灰底

### 5.3 结果页（/result）

#### Layout
- **结构**：顶部导航 + 主结果卡片 + 两个二级块（Top3、维度分布）。
- **内容宽**：桌面 `max-w: 768–880px`（现状 max-w-3xl 合适）。

#### 视觉改造建议
1) **主结果卡片作为“海报”**
- 保留左右能量条与超大代码（persona code）
- “匹配度”数字（7xl）可考虑使用 shimmer-text（可选），但建议只在 1 个元素使用，避免花。

2) **二级块统一为 Surface-2**
- 背景：`white/70 + blur`
- 边框：`orange-100/60`
- 内部条目：`white/60 + orange-100/60`

3) **可分享感（不加功能，仅视觉）**
- 主卡片内边距可在桌面略增（md: px-12 py-8），让“海报”更大气。

---

## 6) 全局样式落地建议（命名与复用）

> 这里是“改造说明”，用于你后续把现有零散 class 收敛成可维护结构。

### 6.1 建议新增/统一的全局 class
- `.fx-grain`：噪点层（支持不同 opacity 变量）
- `.fx-scanlines`：扫描线层（支持不同 opacity 变量）
- `.ui-card` / `.ui-card--poster` / `.ui-card--glass`
- `.ui-btn` / `.ui-btn--primary` / `.ui-btn--text`
- `.ui-option`（替代 option-btn 名称也可以）

### 6.2 Tailwind 侧的建议（不改变技术栈）
- 建议把核心颜色、圆角、阴影与动画节奏沉淀为：
  - CSS 变量 + tailwind 任意值（当前已在 globals.css 用 `@theme inline` 定义颜色变量）
- 扫描线/噪点推荐仍由全局 class 控制（避免在 JSX 中堆大量 `bg-[repeating-linear-gradient(...)]`）

---

## 7) 可访问性与可读性检查（建议阈值）

- **正文对比度**：浅底上建议使用 stone-800/900 作为正文；stone-400 只用于辅助信息。
- **长文本背景特效**：grain/scanlines 在内容密集页（测试/结果）务必低强度或关闭 grain。
- **动效克制**：pulse-glow 仅主 CTA；shimmer-text 仅用于 1 个关键数字/标题。

---

## 8) 交付清单（你可以按这个顺序改造）

1. 提炼 Token：颜色/圆角/阴影/动效时长
2. 新增扫描线 overlay（全站可配置强度）
3. 卡片体系：主卡片/玻璃卡片/条目卡片统一
4. 按钮体系：主 CTA / 文本按钮 / 选项按钮统一
5. 分页面微调：
   - 首页：grain+scanlines、CTA hover 更稳
   - 测试页：阅读优先、特效弱化
   - 结果页：海报感、层级更统一
