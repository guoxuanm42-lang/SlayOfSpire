export type StsDimensionCode =
  | "STS_1"
  | "STS_2"
  | "STS_3"
  | "STS_4"
  | "STS_4B"
  | "STS_5"
  | "STS_6"
  | "STS_7A"
  | "STS_7B"
  | "STS_8A"
  | "STS_8B";

export interface StsDimensionDef {
  code: StsDimensionCode;
  name: string;
  leftLabel: string;
  rightLabel: string;
  kind: "main" | "calibration";
}

export const stsDimensionDefs: StsDimensionDef[] = [
  {
    code: "STS_1",
    name: "爆发 vs 运营",
    leftLabel: "爆发",
    rightLabel: "运营",
    kind: "main",
  },
  {
    code: "STS_2",
    name: "稳定 vs 高上限",
    leftLabel: "稳定",
    rightLabel: "高上限",
    kind: "main",
  },
  {
    code: "STS_3",
    name: "厚牌库 vs 薄牌库",
    leftLabel: "厚牌库",
    rightLabel: "薄牌库",
    kind: "main",
  },
  {
    code: "STS_4",
    name: "输出导向 vs 控制导向",
    leftLabel: "输出",
    rightLabel: "控制",
    kind: "main",
  },
  {
    code: "STS_5",
    name: "操作密度：低频高价值 vs 高密度操作",
    leftLabel: "低频高价值",
    rightLabel: "高密度操作",
    kind: "main",
  },
  {
    code: "STS_6",
    name: "稳健托底 vs 高波动高收益",
    leftLabel: "稳健托底",
    rightLabel: "高波动高收益",
    kind: "main",
  },
  {
    code: "STS_7A",
    name: "资源观（子轴）：厚资源倾向",
    leftLabel: "非厚资源",
    rightLabel: "厚资源",
    kind: "calibration",
  },
  {
    code: "STS_7B",
    name: "资源观（子轴）：转化 vs 轻循环",
    leftLabel: "转化",
    rightLabel: "轻循环",
    kind: "calibration",
  },
  {
    code: "STS_8A",
    name: "节奏（子轴）：即时 vs 延迟",
    leftLabel: "即时",
    rightLabel: "延迟",
    kind: "calibration",
  },
  {
    code: "STS_8B",
    name: "节奏（子轴）：走廊/精英 vs Boss/Heart",
    leftLabel: "走廊/精英",
    rightLabel: "Boss/Heart",
    kind: "calibration",
  },
  {
    code: "STS_4B",
    name: "控制细分：软控 vs 系统压制",
    leftLabel: "软控",
    rightLabel: "系统压制",
    kind: "calibration",
  },
];

export const stsMainDimensionCodes: StsDimensionCode[] = [
  "STS_1",
  "STS_2",
  "STS_3",
  "STS_4",
  "STS_5",
  "STS_6",
];

export const stsCalibrationDimensionCodes: StsDimensionCode[] = [
  "STS_7A",
  "STS_7B",
  "STS_8A",
  "STS_8B",
  "STS_4B",
];
