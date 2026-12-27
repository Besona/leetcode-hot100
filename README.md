# LeetCode Hot 100 · 快速复习讲义

参考 `nihongo-grammar` 极简单栏讲义风打造的 **LeetCode Hot 100（Java）快速复习前端站点**，主打 1 分钟扫完一题、即查即用的数据结构 API 与跨专题心法串联。

## 核心内容

- **17 个专题 × 1 道代表题（共 17 题首发，100 题总目录占位）**：极简题面 → 思维推导骨架 → 关键决策与避坑 → 本题特有数据结构 & Java API 速查 → 1 份最优 Java 代码。
- **17 篇专题通用思维导读**：覆盖 Hot 100 全部 17 个专题的题眼信号、通用骨架、题型归类与高频坑点。
- **跨专题通用思维总纲**：四大底层元思维、约束反推地图、一器多用与经典跨专题迁移对照表。
- **Java 数据结构常用方法 & 写代码避坑手册**：`ArrayDeque` 栈/队列/双端队列三套 API 精准区分、`HashMap`/`PriorityQueue`/数组字符串速查、十大刷题避坑清单。
- **快速复习交互**：顶栏「自测」遮挡开关、虚线术语/API 悬停浮窗、一键复制代码、浅色/暗黑切换、`Cmd+P` 打印友好排版。

## 本地运行

```bash
npm install
npm run dev
npm run build
```

## 后续扩展至 100 题

1. 在 `src/data/problems/` 中新增题目对象并导出至 `ALL_PROBLEMS`。
2. 在 `src/data/catalog.ts` 的 `READY_PROBLEM_IDS` 与 `ORDERED_READY_IDS` 中加入对应题号即可自动点亮目录。
