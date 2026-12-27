import { GuideDocumentData } from '../../types';

export const CROSS_TOPIC_GUIDE: GuideDocumentData = {
  key: 'cross-topic',
  badge: '通用专题 01 · CROSS-TOPIC',
  title: '跨专题通用思维',
  subtitle: '优化的四个方向 · 约束反推解法 · 同一工具的跨专题用法 · 同构题对照',
  intro: [
    'Hot 100 按标签分了 17 个专题，但很多题的解法并不局限于单一标签：比如数组题可以用链表判圈（',
    { problem: 287 },
    '），接雨水既能写双指针也能写单调栈。这页整理不同专题共用的 4 个优化方向，以及怎么从题目约束反向缩小候选解法。',
  ],
  agenda: [
    '从暴力到最优的四个常见优化方向',
    '按题目关键词和约束条件反推候选解法',
    '同一数据结构或框架在不同专题里的用法',
    '几组跨专题同构与一题多解对照',
  ],
  sections: [
    {
      id: 'ct-meta',
      num: '01',
      title: '暴力太慢时，常见优化就这四个方向',
      block: {
        type: 'formula',
        parts: [
          { text: '减少重复算', sub: '前缀和 / 增量维护 / DP', accent: 'blue' },
          { text: '空间换时间', sub: 'O(n) 查找改 O(1) 哈希' },
          { text: '利用单调性', sub: '双指针 / 滑窗 / 二分 / 单调栈', accent: 'red' },
          { text: '换模型抽象', sub: '降维或转成图与链表' },
        ],
        bullets: [
          [
            { strong: '减少重复计算：' },
            '暴力解法里如果同一段区间反复求和或反复比大小，优先想 ',
            { term: '前缀和' },
            '、',
            { term: '单调队列' },
            '（',
            { problem: 239 },
            '）或 DP 缓存子问题（',
            { problem: 322 },
            '、',
            { problem: 72 },
            '）。',
          ],
          [
            { strong: '空间换时间：' },
            '瓶颈在于反复查某个值是否存在或在哪，就引入 ',
            { ds: 'map-set', label: 'HashMap / HashSet' },
            ' 或 ',
            { code: 'int[26]' },
            '（如 ',
            { problem: 49 },
            '、',
            { problem: 3 },
            '、',
            { problem: 146 },
            '）。',
          ],
          [
            { strong: '利用单调性成批排除：' },
            '只要能确认移动某一侧不会漏掉更优答案，就可以把 O(n²) 降成 O(n) 或 O(log n)——',
            { term: '对撞双指针' },
            '、',
            { term: '滑动窗口' },
            '、',
            { term: '单调栈' },
            '、',
            { term: 'lowerBound' },
            ' 二分都在做同一件事。',
          ],
          [
            { strong: '换模型抽象：' },
            '三数固定一个降维成两数（',
            { problem: 15 },
            '）；先修关系转成有向图判环（',
            { problem: 207 },
            '）；数组值域错位看成 ',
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
      title: '按题目条件和约束反推候选解法',
      block: {
        type: 'table',
        table: {
          headers: ['题面信号 / 硬约束', '优先候选思路', '容易走偏的点'],
          rows: [
            {
              cells: [
                { text: '要求 O(log n) + 有序 / 旋转有序 / 答案满足二段性', bold: true, accent: 'blue' },
                { rich: [{ topic: 11, label: '二分查找' }, '（', { problem: 34 }, ' / #33 / #4）'] },
                { text: '不要找到一个 target 后往两侧线性扩展，全相同数组会退化成 O(n)。' },
              ],
            },
            {
              cells: [
                { text: '连续子串 / 子数组 + 最长 / 最短 / 计数', bold: true, accent: 'blue' },
                { rich: ['满足单调性用 ', { topic: 3, label: '滑动窗口' }, '（', { problem: 3 }, '）；含负数求和用 ', { term: '前缀和' }, ' + HashMap（#560）'] },
                { rich: [{ red: '含负数时窗口扩大和可能变小' }, '，滑窗前提不成立。'] },
              ],
            },
            {
              cells: [
                { text: '给每个元素找左/右侧第一个更大或更小', bold: true, accent: 'blue' },
                { rich: [{ topic: 12, label: '单调栈' }, '存下标（', { problem: 739 }, ' / #84）'] },
                { text: '求定长窗口最值用单调队列（#239），找最近更大/更小才用单调栈。' },
              ],
            },
            {
              cells: [
                { text: '前 K 大 / 第 K 高频 / 动态数据流中位数', bold: true, accent: 'blue' },
                { rich: [{ topic: 13, label: '堆（PriorityQueue）' }, '（', { problem: 347 }, ' / #215 / #295）'] },
                { text: '求前 K 大维持容量 K 的小顶堆，不要全量入大顶堆做 O(n log n)。' },
              ],
            },
            {
              cells: [
                { text: '列出所有排列 / 组合 / 子集 / 分割（n ≤ 20）', bold: true, accent: 'blue' },
                { rich: [{ topic: 10, label: '回溯算法' }, '（', { problem: 46 }, '）'] },
                { text: '如果只问最少步数或方案总数、不要求输出具体方案，优先想贪心或 DP。' },
              ],
            },
            {
              cells: [
                { text: '求最值或可行性，能拆成更小的同类子问题', bold: true, accent: 'blue' },
                { rich: ['举不出反例用 ', { topic: 14, label: '贪心' }, '（', { problem: 45 }, '）；有反例用 ', { topic: 15, label: 'DP' }, '（', { problem: 322 }, ' / ', { problem: 72 }, '）'] },
                { text: '比如零钱兑换 [1,3,4] 凑 6 贪心会错，直接转完全背包 DP。' },
              ],
            },
            {
              highlight: true,
              cells: [
                { text: 'O(1) 额外空间，且禁改原数组或要求原地', bold: true, accent: 'red' },
                { rich: ['双指针、原地置换（#41）、三次翻转（#189）、异或/投票、', { term: 'Floyd判圈' }, '（', { problem: 287 }, '）'] },
                { text: '哈希表和排序被禁用时，回头找值域、下标或奇偶抵消关系。' },
              ],
            },
          ],
        },
      },
    },
    {
      id: 'ct-multi-tool',
      num: '03',
      title: '同一套工具怎么横跨多个专题',
      block: {
        type: 'items',
        items: [
          {
            label: '容器复用',
            title: 'ArrayDeque 覆盖 4 个专题',
            codeBadge: 'Deque / Queue',
            notes: [
              ['子串（', { problem: 239 }, '）：双端操作维护', { term: '单调队列' }, '。'],
              ['栈（', { problem: 739 }, '、#20、#84）：单端 ', { code: 'push / pop / peek' }, ' 做匹配栈和单调栈。'],
              ['二叉树（#102）和图论（', { problem: 207 }, '、#994）：单端 ', { code: 'offer / poll' }, ' 做层序和拓扑 BFS。详细 API 见 ', { ds: 'stack-queue', label: '栈与队列专篇' }, '。'],
            ],
          },
          {
            label: '存下标不存值',
            title: '同时需要比大小和算位置时，容器里只存下标',
            codeBadge: 'index > value',
            notes: [
              ['单调队列（', { problem: 239 }, '）靠下标判队首过期；单调栈（', { problem: 739 }, '、#84）靠下标算天数差或矩形宽度；#1 两数之和存下标以便返回位置。'],
            ],
          },
          {
            label: '前缀和迁移',
            title: '前缀和 + HashMap 从数组搬到二叉树',
            codeBadge: '#560 → #437',
            notes: [
              ['数组 #560 统计连续子数组和为 k，累加前缀和并查 ', { code: 'sum - k' }, ' 次数。'],
              ['二叉树 #437 路径总和 III 在根到当前节点的 DFS 路径上做同样的统计，只需在离开节点返回前把当前前缀和频次减 1（详见 ', { guide: 'recursion-design', label: '递归与回溯通用设计' }, '）。'],
            ],
          },
        ],
      },
    },
    {
      id: 'ct-bridge',
      num: '04',
      title: '跨专题同构与一题多解对照',
      block: {
        type: 'table',
        table: {
          headers: ['题目 / 关联题', '涉及专题', '相通点'],
          rows: [
            {
              highlight: true,
              cells: [
                { rich: [{ problem: 287 }, ' ↔ #142 环形链表 II'], bold: true },
                { text: '技巧 ↔ 链表 ↔ 二分' },
                { rich: ['把 ', { code: 'i -> nums[i]' }, ' 当作 ', { code: 'node -> node.next' }, '，数组找重复数等价于链表找环入口；另可对值域 [1, n] 做二分计数。'] },
              ],
            },
            {
              cells: [
                { text: '#42 接雨水', bold: true },
                { text: '双指针 ↔ 单调栈 ↔ 前缀最值' },
                { text: '按列算水用双指针动态维护左右最高；按横向凹槽算水用单调递减栈。' },
              ],
            },
            {
              cells: [
                { text: '#53 最大子数组和', bold: true },
                { text: '数组 ↔ 贪心 ↔ 一维 DP' },
                { text: '丢弃负前缀既是贪心想法，也是 dp[i] = max(nums[i], dp[i-1] + nums[i]) 压成单变量的写法。' },
              ],
            },
            {
              cells: [
                { rich: [{ problem: 45 }, ' ↔ #102 层序遍历'], bold: true },
                { text: '贪心 ↔ BFS' },
                { text: '跳跃游戏 II 维护 curEnd 和 nextEnd 逐跳推进边界，相当于把 BFS 按层扩展压成了 O(1) 空间。' },
              ],
            },
            {
              cells: [
                { text: '#300 最长递增子序列', bold: true },
                { text: '动态规划 ↔ 贪心 + 二分' },
                { text: 'O(n²) DP 枚举前驱；若维护各长度的最小结尾 tails[]，因 tails 单调递增，配合 lowerBound 可降到 O(n log n)。' },
              ],
            },
            {
              cells: [
                { rich: [{ problem: 322 }, ' ↔ #279 完全平方数 ↔ #139 单词拆分'], bold: true },
                { text: '一维 DP（完全背包）' },
                { text: '都是容量作下标、物品可重复取，差别只在状态合并函数（min / min / ||）。' },
              ],
            },
          ],
        },
      },
    },
  ],
};
