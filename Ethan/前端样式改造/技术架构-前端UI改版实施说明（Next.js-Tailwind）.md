## 1.Architecture design
```mermaid
graph TD
  A["用户浏览器"] --> B["Next.js React 前端（App Router）"]
  B --> C["本地状态（React State）"]
  B --> D["会话存储（sessionStorage: cbti_data）"]
  B --> E["本地配置数据（questions/personas/archetypes）"]

  subgraph "Frontend Layer"
    B
    C
  end

  subgraph "Local Data Layer"
    D
    E
  end
```

## 2.Technology Description
- Frontend: Next.js@16.2.3 + React@19 + TypeScript@5
- Styling: tailwindcss@4 + 全局 CSS tokens（globals.css）
- Backend: None（无服务端 API；结果计算在前端完成）

## 3.Route definitions
| Route | Purpose |
|---|---|
| / | 首页，展示主视觉与“开始测试”入口 |
| /test | 测试页，34 题作答流程（本地状态维护） |
| /result | 结果页，从 sessionStorage 读取答案并计算展示 |
| /types | 类型页，展示全部人物/流派并支持点击查看详情 |

## 4.实施说明（保持交互与路由不变）
### 4.1 改版边界（必须保持）
- 路由路径与跳转关系不变：/ → /test → /result，以及 / → /types。
- 核心交互不变：
  - /test：选项点击即记录并自动进入下一题；答题卡可跳题；最后一题自动 finish。
  - /result：无 cbti_data 则重定向首页；“重测”会清理 cbti_data 并跳 /test。
  - /types：点击卡片切换选中；选中后详情区出现并 scrollIntoView。
- 数据来源不变：questions 与人格/流派库来自本地文件；答案写入 sessionStorage 的 key 保持为 cbti_data。

### 4.2 推荐实施顺序（低风险）
1) 收敛 design tokens（颜色/圆角/阴影/动效）到 globals.css（已存在则仅校准数值与命名）。
2) 固化可复用 UI class：ui-card / ui-card-glass / option-btn / scanlines-overlay / grain-overlay。
3) 分页面做“结构不动、样式替换”：先 /，再 /test，再 /result，再 /types。
4) 验收回归：按路由与交互边界逐条点测（见 PRD 的主流程）。
