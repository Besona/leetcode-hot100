import { GuideDocumentData } from '../types';

export const CROSS_TOPIC_GUIDE: GuideDocumentData = {
  key: 'cross-topic',
  badge: 'GLOBAL · META THINKING',
  title: '跨专题通用思维总纲',
  subtitle: '打通 Hot 100 十七个专题的底层元思维 · 约束反推 · 一器多用 · 经典迁移图谱',
  intro: [
    'Hot 100 表面分了 17 个专题，但真正拉开差距的是',
    { strong: '看到陌生题时能把多个专题打通' },
    '：为什么数组题能用链表判圈（',
    { problem: 287 },
    '）？为什么接雨水既能双指针也能单调栈？本页提炼所有专题共享的 ',
    { blue: '4 条底层元思维' },
    ' 和 ',
    { red: '约束反推决策表' },
    '，帮你从“按专题套模板”升级到“看本质选武器”。',
  ],
  agenda: [
    '一切算法优化的四大底层元思维（暴力痛点 → 优化方向）',
    '反向读题：看到复杂度/数据约束，直接锁死候选解法空间',
    '一器多用：ArrayDeque、HashMap、双指针、DFS 如何横跨多个专题',
    '经典跨专题同构与一题多解映射表（把孤立的题连成网）',
    '面试现场 3 步破题 Checklist',
  ],
  sections: [
    {
      id: 'ct-meta',
      num: '01',
      title: '四大底层元思维：所有优化都在解决同一个问题',
      block: {
        type: 'formula',
        parts: [
          { text: '消冗余', sub: '重复算 → 增量/缓存', accent: 'blue' },
          { text: '空间换时间', sub: 'O(n) 查找 → O(1) 哈希' },
          { text: '找单调/不变量', sub: '整批淘汰 → 降维', accent: 'red' },
          { text: '问题转化', sub: '换建模视角降打击' },
        ],
        bullets: [
          [
            { strong: '① 消除重复计算：' },
            '看到暴力解法里“同一段数据被反复比较或反复求和”，立刻想到：',
            { term: '前缀和' },
            '（预存区间和）、',
            { term: '单调队列' },
            '（窗口增量维护最值，',
            { problem: 239 },
            '）、',
            { strong: 'DP 记子问题' },
            '（',
            { problem: 322 },
            ' / ',
            { problem: 72 },
            '）。',
          ],
          [
            { strong: '② 空间换时间：' },
            '瓶颈一旦是“反复问某个值在不在 / 在哪 / 有几个”，直接上 ',
            { code: 'HashMap / HashSet / int[26]' },
            '（如 ',
            { problem: 49 },
            '、',
            { problem: 3 },
            '、',
            { problem: 146 },
            '、#105 构造二叉树存中序下标）。',
          ],
          [
            { strong: '③ 挖掘单调性与边界确定性：' },
            '只要能证明“移动某一侧绝不会错过最优解”，就能整批剪枝——',
            { term: '对撞双指针' },
            '（',
            { problem: 15 },
            '）、',
            { term: '滑动窗口' },
            '（',
            { problem: 3 },
            '）、',
            { term: '单调栈' },
            '（',
            { problem: 739 },
            '）、',
            { term: 'lowerBound' },
            ' 二分（',
            { problem: 34 },
            '）底层全是同一件事！',
          ],
          [
            { strong: '④ 抽象转化与降维：' },
            '三数降成固定一数 + 两数（',
            { problem: 15 },
            '）；先修课依赖抽象成有向图判环（',
            { problem: 207 },
            '）；数组值域错位抽象成 ',
            { term: '隐式图' },
            ' 找环入口（',
            { problem: 287 },
            '）。',
          ],
        ],
      },
    },
    {
      id: 'ct-constraints',
      num: '02',
      title: '约束反推地图：题目条件直接告诉你该用什么专题',
      block: {
        type: 'table',
        table: {
          lead: ['刷题高手读题时第一眼看的不是故事，而是', { strong: '目标形态 + 数据范围 + 额外限制' }, '：'],
          headers: ['题面关键词 / 硬约束', '第一反应候选武器', '反例 / 排除提醒'],
          rows: [
            {
              cells: [
                { text: 'O(log n) 时间 + 有序 / 旋转有序 / 答案有单调性', bold: true, accent: 'blue' },
                { rich: [{ topic: 11, label: '二分查找' }, '（', { problem: 34 }, ' / #33 / #4）'] },
                { text: '切忌先找 target 再左右线性扩，最坏退化 O(n)。' },
              ],
            },
            {
              cells: [
                { text: '连续子串 / 连续子数组 + 最长 / 最短 / 恰好', bold: true, accent: 'blue' },
                { rich: ['元素非负/单调 → ', { topic: 3, label: '滑动窗口' }, '（', { problem: 3 }, '）；含负数求和 → ', { term: '前缀和' }, ' + HashMap（#560）'] },
                { rich: [{ red: '有负数时滑窗不具备单调性' }, '，不能硬滑窗！'] },
              ],
            },
            {
              cells: [
                { text: '每个元素找左/右侧第一个更大/更小', bold: true, accent: 'blue' },
                { rich: [{ topic: 12, label: '单调栈' }, '存下标（', { problem: 739 }, ' / #84）'] },
                { text: '窗口内最值才用单调队列（#239），全数组找最近更大用单调栈。' },
              ],
            },
            {
              cells: [
                { text: '前 K 大 / 第 K 高频 / 动态数据流中位数', bold: true, accent: 'blue' },
                { rich: [{ topic: 13, label: '堆（PriorityQueue）' }, '（', { problem: 347 }, ' / #215 / #295）'] },
                { text: '求前 K 大必用小顶堆，不要建全量 O(n log n) 大顶堆。' },
              ],
            },
            {
              cells: [
                { text: '列出所有排列 / 组合 / 子集 / 合法切割（n ≤ 20）', bold: true, accent: 'blue' },
                { rich: [{ topic: 10, label: '回溯算法' }, '（', { problem: 46 }, '）'] },
                { text: '若只问“有多少种方案 / 最少步数”而不输出路径，优先 DP 或贪心！' },
              ],
            },
            {
              cells: [
                { text: '求最值 / 可行性 / 方案数，且可拆子问题', bold: true, accent: 'blue' },
                { rich: ['满足无后效局部最优 → ', { topic: 14, label: '贪心' }, '（', { problem: 45 }, '）；否则 → ', { topic: 15, label: 'DP' }, '（', { problem: 322 }, ' / ', { problem: 72 }, '）'] },
                { text: '贪心想不出反例再写，想出反例立刻切 DP（如零钱兑换贪心大面额就错）。' },
              ],
            },
            {
              highlight: true,
              cells: [
                { text: 'O(1) 额外空间 + 不改原数组 / 原地修改', bold: true, accent: 'red' },
                { rich: ['双指针、原地翻转/置换（#41/#189）、异或/投票、', { term: 'Floyd判圈' }, '（', { problem: 287 }, '）'] },
                { text: '哈希表和排序被禁用时，从数学/下标映射找不变量。' },
              ],
            },
          ],
        },
      },
    },
    {
      id: 'ct-multi-tool',
      num: '03',
      title: '一器多用：核心武器如何横跨多个专题',
      block: {
        type: 'items',
        items: [
          {
            label: '一器多用 ①',
            title: 'ArrayDeque 横跨 4 大专题',
            codeBadge: 'Deque / Queue',
            notes: [
              ['专题 04 子串（', { problem: 239 }, '）：双端操作做', { term: '单调队列' }, '维护窗口最值。'],
              ['专题 12 栈（', { problem: 739 }, '）：单端 ', { code: 'push/pop/peek' }, ' 做', { term: '单调栈' }, '与括号/解码嵌套。'],
              ['专题 08 二叉树（#102）& 专题 09 图论（', { problem: 207 }, ' / #994）：单端 ', { code: 'offer/poll' }, ' 做 BFS 层序与拓扑排序。'],
            ],
          },
          {
            label: '一器多用 ②',
            title: '「存下标，不存值」横跨 5 大专题',
            codeBadge: 'index > value',
            notes: [
              ['同时需要', { strong: '数值比较 + 位置距离/过期判定' }, '时，容器里永远存下标：'],
              ['单调队列（', { problem: 239 }, '）存下标才能判 ', { code: 'peekFirst() < i - k + 1' }, ' 过期；单调栈（', { problem: 739 }, ' / #84）存下标才能算天数差/矩形宽度；HashMap（#1 / #560）存下标/频次；贪心（#763）存字符最远下标。'],
            ],
          },
          {
            label: '一器多用 ③',
            title: 'DFS 框架横跨二叉树、图论、回溯三大专题',
            codeBadge: 'DFS 变体',
            notes: [
              ['二叉树（', { problem: 236 }, '）：无环结构不需要 visited，重点是前/中/后序的返回值汇总。'],
              ['图论（#200 / ', { problem: 207 }, '）：存在环路必须加 ', { code: 'visited / 三色标记' }, ' 防死循环。'],
              ['回溯（', { problem: 46 }, '）：探索完一条分支必须', { strong: '撤销状态' }, '，让同一节点能在其他排列/路径里重新被选。'],
            ],
          },
          {
            label: '一器多用 ④',
            title: '「前缀和 + HashMap」从数组直迁到二叉树',
            codeBadge: 'sum - k',
            notes: [
              ['数组 #560 和为 K 的子数组：遍历累加前缀和，查 ', { code: 'sum - k' }, ' 出现次数。'],
              ['二叉树 #437 路径总和 III：一模一样的前缀和思路搬到根到当前节点的递归路径上，仅多一步', { red: '回溯退出时把当前前缀和频次 -1 清场' }, '！'],
            ],
          },
        ],
      },
    },
    {
      id: 'ct-bridge',
      num: '04',
      title: '经典跨专题迁移与一题多解对照表',
      block: {
        type: 'table',
        table: {
          lead: ['记住下面这几组“跨专题桥梁题”，复习一道等于联动两三个专题：'],
          headers: ['题目 / 题组', '跨接的专题', '底层相通点（一眼看穿）'],
          rows: [
            {
              highlight: true,
              cells: [
                { rich: [{ problem: 287 }, ' ↔ #142 环形链表 II'], bold: true },
                { text: '技巧 ↔ 链表 ↔ 二分' },
                { rich: ['把 ', { code: 'i -> nums[i]' }, ' 看成 ', { code: 'node -> node.next' }, '，数组找重复直接等价于链表找环入口；另可对值域做鸽巢二分。'] },
              ],
            },
            {
              cells: [
                { text: '#42 接雨水', bold: true },
                { text: '双指针 ↔ 单调栈 ↔ 前缀最值' },
                { text: '按列算水 = 双指针动态维护左右最高；按行算凹槽 = 单调递减栈遇高墙结算。' },
              ],
            },
            {
              cells: [
                { text: '#53 最大子数组和', bold: true },
                { text: '普通数组 ↔ 贪心 ↔ 动态规划' },
                { text: 'Kadane 既可看作“负前缀抛弃”贪心，也是 dp[i] = max(nums[i], dp[i-1]+nums[i]) 的滚动空间优化。' },
              ],
            },
            {
              cells: [
                { rich: [{ problem: 45 }, ' ↔ #102 层序遍历'], bold: true },
                { text: '贪心 ↔ BFS' },
                { text: '跳跃游戏 II 维护 curEnd/nextEnd 逐跳扩展最远区间，本质上是把 BFS 按层扩展压成了 O(1) 空间的区间边界！' },
              ],
            },
            {
              cells: [
                { text: '#300 最长递增子序列', bold: true },
                { text: '动态规划 ↔ 贪心 + 二分' },
                { text: 'O(n²) DP 枚举前驱；维护各长度最小结尾 tails[] 数组具有严格单调性，套 lowerBound 降到 O(n log n)。' },
              ],
            },
            {
              cells: [
                { rich: [{ problem: 322 }, ' ↔ #279 完全平方数 ↔ #139 单词拆分'], bold: true },
                { text: '一维 DP（完全背包三姐妹）' },
                { text: '共享同一骨架：容量做下标、物品无限取；仅转移聚合函数分别是 min / min / 或逻辑（||）。' },
              ],
            },
          ],
        },
      },
    },
    {
      id: 'ct-checklist',
      num: '05',
      title: '面试 3 步破题 Checklist（30 秒锁定思路）',
      block: {
        type: 'checklist',
        rules: [
          [
            { strong: '第 1 步 · 先说暴力，锁定痛点：' },
            '10 秒内明确暴力为什么慢（重复查找？重复比较？重复算子问题？还是枚举了不可能的分支？）。',
          ],
          [
            { strong: '第 2 步 · 瞄准约束，匹配武器：' },
            '扫一眼数据量 n（10⁵ 要 O(n)/O(n log n)，≤20 敢回溯）与目标词（连续子串 / 最值 / 依赖 / 所有方案 / O(1) 空间），直接从上面映射表锁死专题。',
          ],
          [
            { strong: '第 3 步 · 写前先确认 3 个边界：' },
            '容器存值还是存下标？初始化哨兵（',
            { code: 'dummy / amount+1 / (0,1)' },
            '）需要吗？空输入、单元素、循环收尾有没有漏处理？',
          ],
        ],
        takeaway: [
          '配合作战：写代码前不确定的容器 API 直接跳 ',
          { guide: 'java-handbook', label: 'Java 数据结构与代码避坑手册' },
          '。',
        ],
      },
    },
  ],
};
