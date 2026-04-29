# SLJT - 杀戮尖塔流派打法偏好测试

> Slay the Spire playstyle preference assessment.
>
> 34 道选择题，从决策节奏、牌组构筑、资源观和容错偏好出发，匹配你更顺手的角色倾向与流派打法。

## 在线体验

## 项目简介

SLJT 是一个面向《杀戮尖塔》玩家的前端测试站点。用户完成测试后，系统会基于 11 个打法维度计算结果，并给出：

- 主要角色倾向：铁甲战士、静默猎手、故障机器人
- Top 3 流派匹配：从 14 个流派档案中按相似度排序
- 维度分布：展示玩家在爆发/运营、稳定/高上限、厚牌库/薄牌库等维度上的偏向
- 档案浏览：可查看人物档案、流派模块和 A20 玩法说明

项目为纯前端实现，测试答案保存在浏览器 `sessionStorage` 的 `cbti_data` 中，不依赖后端服务。

## 功能与路由

| 路由 | 说明 |
| --- | --- |
| `/` | 首页与测试入口 |
| `/test` | 34 道题的答题流程 |
| `/result` | 测试结果页，展示角色倾向、Top 3 流派和维度分布 |
| `/types` | 人物与流派档案库 |
| `/types/[code]` | 单个流派的详细战术档案 |

## 测试模型

### 角色人格

| Code | 名称 | 定位 |
| --- | --- | --- |
| `IRONCLAD` | 铁甲战士 | 资源转化型人格 |
| `SILENT` | 静默猎手 | 精密控制型人格 |
| `DEFECT` | 故障机器人 | 系统搭建型人格 |

### 流派档案

当前内置 14 个流派，覆盖铁甲、静默、机器人三组：

- 铁甲：力量斩杀、腐化消耗、堆甲体撞、状态与自残转换、无限与小牌库
- 静默：纯毒控制、刀流、弃牌循环、终幕与金字塔控制
- 机器人：冰霜专注壳、闪电通道、黑球爆发、能力流、零费回收与万物一心

### 维度体系

主维度：

- `STS_1`：爆发 vs 运营
- `STS_2`：稳定 vs 高上限
- `STS_3`：厚牌库 vs 薄牌库
- `STS_4`：输出导向 vs 控制导向
- `STS_5`：低频高价值 vs 高密度操作
- `STS_6`：稳健托底 vs 高波动高收益

校准维度：

- `STS_7A`：厚资源倾向
- `STS_7B`：转化 vs 轻循环
- `STS_8A`：即时 vs 延迟
- `STS_8B`：走廊/精英 vs Boss/Heart
- `STS_4B`：软控 vs 系统压制

## 匹配算法

1. 每道题选项值为 `1-5`，计分时转换到 `-2` 到 `2` 的中心化区间。
2. 按题目所属维度计算平均值，并换算为百分比展示。
3. 对每个角色人格和流派配置目标向量与权重。
4. 使用加权 L1 距离计算相似度。
5. 分别取角色人格 Top 3 与流派 Top 3，结果页展示最高匹配项和相关说明。

核心逻辑位于 [`src/lib/scoring.ts`](src/lib/scoring.ts)。

## 技术栈

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- 静态导出：`output: "export"`

## 项目结构

```text
src/
  app/
    page.tsx              # 首页
    test/page.tsx         # 答题页
    result/page.tsx       # 结果页
    types/page.tsx        # 档案库
    types/[code]/page.tsx # 流派详情页
    layout.tsx            # 元信息与根布局
    globals.css           # 全局样式
  components/
    CharacterSVG.tsx      # 人物图片渲染
    RadarChart.tsx        # 雷达图组件
    MountainScene.tsx     # 旧版视觉组件
  config/
    questions_sts.json    # 题库
    sts_personas.json     # 角色目标向量
    sts_archetypes.json   # 流派目标向量
  data/
    stsDimensions.ts      # 维度定义
    stsLibrary.ts         # 档案文案与图片映射
  lib/
    scoring.ts            # 计分与匹配算法
    constants.ts          # 常量
public/
  characters/             # 角色与流派图片资源
Ethan/
  流派打法偏好测试规划.md  # 流派详情页读取的规划文档
```

## 本地开发

```bash
npm install
npm run dev
```

开发服务默认运行在：

```text
http://localhost:3000
```

常用脚本：

```bash
npm run dev      # 启动开发服务
npm run build    # 构建并静态导出到 out/
npm run start    # 启动 Next.js 服务
npm run lint     # 运行 ESLint
```

## 部署

项目已在 `next.config.ts` 中配置静态导出：

```ts
const nextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
};
```

构建后会生成 `out/` 目录，可部署到 EdgeOne Pages、Vercel、Netlify、Cloudflare Pages 或任意静态托管平台。

```bash
npm run build
```

## 数据维护

- 修改题目：编辑 `src/config/questions_sts.json`
- 修改角色匹配：编辑 `src/config/sts_personas.json`
- 修改流派匹配：编辑 `src/config/sts_archetypes.json`
- 修改维度名称：编辑 `src/data/stsDimensions.ts`
- 修改档案文案与图片：编辑 `src/data/stsLibrary.ts`
- 修改流派详情长文：编辑 `Ethan/流派打法偏好测试规划.md`

## 声明

本项目仅用于娱乐和玩家自我观察，测试结果不代表唯一正确打法，也不替代实际对局判断。
