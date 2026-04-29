# 人格配置化与图片映射可配置改造计划

## Summary

* 目标：将当前写死在 `src/data/personalities.ts` 的人格数据迁移为 `JSON` 配置；图片映射改为“人格项内显式配置 `image` 字段”。

* 关键决策：

  * 人格数据格式使用 `JSON`。

  * 图片映射使用“每个人格显式配置 `image`”。

  * 数据结构改为“单一列表”，不再维持 `personalities + specialPersonality` 双导出。

  * 隐藏人格通过 `isSpecial: true` 标记。

  * 图片缺失时前端回退默认图 `SUDO`，保证页面可用。

## Current State Analysis

* 人格定义集中在 `src/data/personalities.ts`，包含：

  * `Personality` 接口；

  * `personalities`（普通人格数组）；

  * `specialPersonality`（隐藏人格，JAVA）。

* 匹配逻辑在 `src/lib/scoring.ts`：

  * 依赖 `personalities` 和 `specialPersonality`；

  * 隐藏人格触发后直接返回 `specialPersonality`。

* 人格展示页在 `src/app/types/page.tsx`：

  * 通过 `[...personalities, specialPersonality]` 拼接展示。

* 图片映射在 `src/components/CharacterSVG.tsx`：

  * 通过 `type -> code -> /characters/${code}.png` 自动推导；

  * 特判 `"//TODO" -> "TODO"`；

  * 缺省回退 `SUDO`。

## Proposed Changes

### 1) 新增 JSON 配置文件（人格单一列表）

* 文件：`src/config/personalities.json`

* 变更内容：

  * 新建单一数组（例如 `personalities` 顶层字段或直接数组，最终按实现统一一种）。

  * 每项包含现有人格字段 + 新字段：

    * `image`: `string`，如 `"SUDO.png"`、`"TODO.png"`；

    * `isSpecial`: `boolean`（JAVA 为 `true`，其余为 `false`）。

  * `//TODO` 在配置中通过 `image: "TODO.png"` 解决映射，不再靠组件硬编码特判。

* 目的：

  * 文案与资源映射可配置化；

  * 后续新增/调整人格无需改逻辑代码。

### 2) 新增配置访问与类型约束层

* 文件：`src/data/personalities.ts`（重构为“读取 JSON + 导出类型/访问函数”）

* 变更内容：

  * 保留/迁移 `Personality` 类型定义，增加 `image`、`isSpecial`。

  * 从 `src/config/personalities.json` 读取并导出“单一列表”。

  * 提供派生访问器（命名可在实现时确定）：

    * `getAllPersonalities()`：返回全部人格；

    * `getSpecialPersonality()`：返回 `isSpecial === true` 的人格（用于隐藏人格逻辑）；

    * `getNormalPersonalities()`：返回 `isSpecial !== true` 的人格（用于常规匹配池）。

  * 增加启动期校验（轻量）：

    * `code` 唯一；

    * `vector.length === 15`；

    * `image` 非空字符串。

* 目的：

  * 调用方不直接依赖 JSON 结构，降低耦合；

  * 保持 TypeScript 类型安全与最小运行时兜底。

### 3) 调整评分逻辑改用单一列表模型

* 文件：`src/lib/scoring.ts`

* 变更内容：

  * 移除对 `personalities + specialPersonality` 的双依赖；

  * 隐藏人格触发时，从数据层读取 `isSpecial === true` 的人格返回；

  * 常规匹配时仅对 `isSpecial !== true` 的人格做距离计算；

  * 若配置异常（无隐藏人格）时给出稳定兜底（例如回退首项或显式错误处理，最终按实现选一种并保持一致）。

* 目的：

  * 与“单一列表”模型一致；

  * 消除硬编码特殊人格对象。

### 4) 调整类型页展示逻辑

* 文件：`src/app/types/page.tsx`

* 变更内容：

  * 改为直接使用单一人格列表；

  * 隐藏标签显示条件改为 `p.isSpecial`（替代 `p.code === "JAVA"` 硬编码）。

* 目的：

  * UI 层完全数据驱动，避免人格 code 写死。

### 5) 改造图片组件为可配置映射

* 文件：`src/components/CharacterSVG.tsx`

* 变更内容：

  * 删除 `ALL_CODES` 与 `resolveCode("//TODO")` 的硬编码映射逻辑；

  * 组件输入改为优先接收 `image`（文件名）；

  * 若调用方仅传 code，可在组件内部通过人格配置查找对应 `image`；

  * 最终 `src` 统一为 `/characters/${resolvedImage}`；

  * 缺失时回退默认图 `/characters/SUDO.png`。

* 目的：

  * 实现“图片映射支持可配置”；

  * 减少 code-to-file 规则散落。

### 6) 更新调用点传参与数据读取

* 文件：

  * `src/app/result/page.tsx`

  * `src/app/test/page.tsx`（如存在默认角色展示）

  * `src/app/types/page.tsx`

* 变更内容：

  * `CharacterSVG` 调用从 `type={p.code}` 逐步调整为 `type={p.code}` + `image={p.image}`（或仅 `image`，以最终接口为准）；

  * 保证结果页、类型页、测试页展示一致。

* 目的：

  * 前端渲染链路完整接入可配置图片。

### 7) 文档补充（可选但建议）

* 文件：`README.md`

* 变更内容：

  * 增加“人格配置文件说明”：

    * 配置文件位置；

    * 字段说明（含 `image`、`isSpecial`）；

    * 新增人格与图片的步骤。

* 目的：

  * 降低后续维护门槛。

## Assumptions & Decisions

* 决策已锁定：

  * 配置文件为 `JSON`；

  * 图片映射为人格项内显式 `image`；

  * 人格模型为单一列表；

  * 隐藏人格用 `isSpecial` 标记；

  * 缺图回退 `SUDO`。

* 约束：

  * 不改变当前匹配算法（曼哈顿距离与相似度计算规则保持原样）；

  * 不改题目数据与维度定义结构。

* 风险与规避：

  * 风险：JSON 改动后可能出现字段遗漏。

  * 规避：在数据访问层做轻量校验 + 统一 fallback。

## Verification Steps

* 类型与构建验证：

  * `npm run lint`

  * `npm run build`

* 功能验证：

  * 打开测试流程，完成答题，确认结果页能正常展示人格图与文案；

  * 验证隐藏人格触发逻辑（coffee + addict）仍返回 `isSpecial` 人格；

  * 打开“全部人格类型”页面，确认所有人格均显示，且隐藏标签依据 `isSpecial`；

  * 将某个人格 `image` 改成不存在文件名，确认前端回退 `SUDO.png` 而不崩溃。

## Execution Sequence

1. 新建 `src/config/personalities.json` 并迁移全部人格数据。
2. 重构 `src/data/personalities.ts` 为“类型 + JSON 读取 + 访问器 + 轻校验”。
3. 调整 `src/lib/scoring.ts` 适配单一列表与 `isSpecial`。
4. 调整 `src/app/types/page.tsx` 与 `src/components/CharacterSVG.tsx`。
5. 修正 `result/test/types` 等页面调用，统一使用配置化图片。
6. 运行 lint/build 并做页面回归检查。

