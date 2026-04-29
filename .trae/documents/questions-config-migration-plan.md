# 题库迁移到 `src/config` 计划

## Summary
- 目标：将 `src/data/questions.ts` 的题库数据迁移到 `src/config/questions.json`，实现配置化维护。
- 关键决策（已确认）：
  - 配置结构：单文件 JSON（主题题 + 隐藏题同文件）。
  - 调用层方式：页面与评分逻辑直接改为引用 config 读取层。
  - 校验策略：增加轻量运行时校验（避免配置误改）。
  - 旧文件处理：保留 `src/data/questions.ts` 并标注废弃（deprecate），作为过渡桥接。

## Current State Analysis
- 题库定义集中在 `src/data/questions.ts`：
  - `questions`（30道计分题）；
  - `hiddenQuestions`（2道隐藏题）；
  - `Question` 类型定义。
- 题库消费入口：
  - `src/app/test/page.tsx`：渲染题目、选项、答题流程、隐藏题流程。
  - `src/lib/scoring.ts`：按 `questions` 的 `dimension` 做维度汇总计分。
- 配置目录现状：
  - `src/config` 目前仅有 `personalities.json`，无题库配置文件。

## Proposed Changes

### 1) 新增题库配置文件
- 文件：`src/config/questions.json`
- 内容结构（单文件）：
  - `questions`: 计分题数组（保留 `id/dimension/text/options`）。
  - `hiddenQuestions`: 隐藏题数组（保留 `id/text/options/triggerPrev`）。
- 目标：
  - 题干、选项、隐藏题逻辑触发条件配置化。

### 2) 新增题库读取与校验层
- 文件：`src/config/questions.ts`（新增）
- 变更内容：
  - 从 `questions.json` 读取配置并导出统一数据访问接口（建议）：
    - `questions`
    - `hiddenQuestions`
  - 增加轻量校验：
    - `questions` 与 `hiddenQuestions` 必须为数组；
    - `questions.id` 唯一；
    - `questions.options` 非空，且 `value` 为数字；
    - `hiddenQuestions.options` 非空；
    - 基础字段非空（`text`、`dimension`）。
  - 失败策略：抛出明确错误信息（含题目 id）。
- 目标：
  - 避免直接在 UI/评分层读裸 JSON，集中保证数据合法性。

### 3) 调整消费方直接引用 config 读取层
- 文件：`src/app/test/page.tsx`
- 变更内容：
  - 将 `import { questions, hiddenQuestions } from "@/data/questions";`
    改为从 `@/config/questions` 引入。
- 文件：`src/lib/scoring.ts`
- 变更内容：
  - 将 `questions` 的来源改为 `@/config/questions`。
- 目标：
  - 按你的要求“直接改引用到 config”。

### 4) 保留旧文件并标注废弃（过渡）
- 文件：`src/data/questions.ts`
- 变更内容：
  - 保留类型定义（如 `Question`），并加 `@deprecated` 注释；
  - 转为桥接导出（可选同名转发）或仅保留注释说明“请改用 `@/config/questions`”。
- 目标：
  - 满足“保留并标注废弃”，降低回滚成本和协作迁移风险。

### 5) 文档补充（建议）
- 文件：`README.md`
- 变更内容：
  - 增加“题库配置说明”：
    - 配置文件位置：`src/config/questions.json`
    - 字段说明：`questions`、`hiddenQuestions`
    - 修改/新增题目的步骤与注意项（id 唯一、options 格式）。
- 目标：
  - 降低后续维护门槛。

## Assumptions & Decisions
- 决策已锁定：
  - 题库配置文件为 `src/config/questions.json`（单文件）。
  - 消费方直接改用 `@/config/questions`。
  - 增加轻量运行时校验。
  - `src/data/questions.ts` 保留并标注废弃。
- 非目标：
  - 不改题目内容与计分算法规则；
  - 不改变隐藏题触发业务逻辑（仍由当前字段驱动）。

## Verification Steps
- 静态检查与构建：
  - `npm run lint`
  - `npm run build`
- 功能回归：
  - 打开 `/test`，确认 30 道主题题渲染正常；
  - 完成题目后确认隐藏题流程正常；
  - 提交后进入 `/result`，确认评分逻辑无回归；
  - 人工改一条错误配置（如重复 id）验证轻量校验报错可读。

## Execution Sequence
1. 新建 `src/config/questions.json` 并迁移 `questions + hiddenQuestions` 数据。
2. 新建 `src/config/questions.ts`，实现 JSON 读取与轻量校验。
3. 修改 `src/app/test/page.tsx` 与 `src/lib/scoring.ts` 的 import 来源。
4. 保留并标注废弃 `src/data/questions.ts`（桥接/说明）。
5. 运行 lint/build 和页面回归验证，修复诊断问题。
