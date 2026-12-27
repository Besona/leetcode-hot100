import { GuideDocumentData } from '../../types';

export const TOPICS_PART_3: GuideDocumentData[] = [
  // 13. 堆
  {
    key: 'topic-13',
    topicId: 13,
    repProblemId: 347,
    badge: '专题 13 · 堆与优先队列',
    title: '堆（优先队列）通用思维',
    subtitle: '前 K 大用小顶堆 · 数据流中位数用对顶堆 · PriorityQueue 比较器',
    intro: [
      '堆适合在数据不断进来或只需前 K 名时，以 O(1) 查看极值、O(log k) 更新候选集合。Java 构造与 API 详见 ',
      { ds: 'heap', label: '堆（PriorityQueue）专篇' },
      '。',
    ],
    agenda: [
      '前 K 大为什么用小顶堆，以及对顶堆的维护方式',
      '3 道堆题对照',
      '比较器防溢出与遍历注意',
    ],
    sections: [
      {
        id: 't13-contrast',
        num: '01',
        title: '两种核心堆结构',
        block: {
          type: 'contrast',
          lead: ['堆顶充当的是候选池的淘汰门槛，所以 Top K 时堆方向和目标极值相反：'],
          columns: [
            {
              tag: '前 K 大 / 第 K 大',
              title: '容量为 K 的小顶堆',
              accent: 'blue',
              highlight: '堆顶 = 当前前 K 里的最小值',
              sub: 'O(n log k) 时间 · O(k) 空间',
              note: ['新元素大于堆顶时才弹出旧顶并放入新元素；结束时堆顶即第 K 大。'],
            },
            {
              tag: '数据流中位数',
              title: '左大顶堆 + 右小顶堆',
              accent: 'red',
              highlight: '左堆顶 <= 右堆顶，数量差 <= 1',
              sub: '插入 O(log n) · 查询 O(1)',
              note: ['左堆存较小的一半，右堆存较大的一半，中位数直接由两堆顶算出。'],
            },
          ],
          rule: ['求前 K 大用小顶堆，求前 K 小用大顶堆，求中位数用左大右小对顶堆。'],
        },
      },
      {
        id: 't13-table',
        num: '02',
        title: 'Hot 100 堆 3 题对照',
        block: {
          type: 'table',
          table: {
            headers: ['题目', '做法', 'Java 构造'],
            rows: [
              {
                cells: [
                  { text: '#215 数组中第 K 个最大元素', bold: true },
                  { text: '容量 K 小顶堆（或快速选择 O(n)）' },
                  { text: 'new PriorityQueue<>()', code: true },
                ],
              },
              {
                highlight: true,
                cells: [
                  { rich: [{ problem: 347 }], bold: true },
                  { text: 'HashMap 计频次 + 容量 K 小顶堆' },
                  { text: 'new PriorityQueue<>((a, b) -> Integer.compare(map.get(a), map.get(b)))', code: true },
                ],
              },
              {
                cells: [
                  { text: '#295 数据流的中位数', bold: true },
                  { text: '左大顶堆 + 右小顶堆平衡' },
                  { text: 'left: (a,b) -> Integer.compare(b,a) | right: 默认', code: true },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't13-pitfalls',
        num: '03',
        title: '写代码注意',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '大顶堆写 Integer.compare(b, a)：' }, '避免 ', { code: 'b - a' }, ' 遇到正负大数相减溢出。'],
            [{ strong: '不要用 for-each 期望有序输出：' }, '按优先级依次取出必须循环调用 ', { code: 'poll()' }, '。'],
            [{ strong: '#347 频次有界时可提桶排序：' }, '频次最大不超过 n，以频次作桶下标倒序收集可以做到 O(n)。'],
          ],
        },
      },
    ],
  },

  // 14. 贪心算法
  {
    key: 'topic-14',
    topicId: 14,
    repProblemId: 45,
    badge: '专题 14 · 贪心算法',
    title: '贪心算法通用思维',
    subtitle: '单趟扫描维护极值或最远边界 · 写前先试反例',
    intro: [
      'Hot 100 的 4 道贪心题都只需要一次线性扫描：股票题维护历史最低价，另外 3 题都在维护“能覆盖到的最远右边界”。',
    ],
    agenda: [
      '4 道贪心题维护的关键边界变量',
      '何时用贪心、何时该立刻转 DP',
    ],
    sections: [
      {
        id: 't14-table',
        num: '01',
        title: 'Hot 100 贪心 4 题对照',
        block: {
          type: 'table',
          table: {
            headers: ['题目', '维护变量', '局部决策'],
            rows: [
              {
                cells: [
                  { text: '#121 买卖股票的最佳时机', bold: true },
                  { text: 'minPrice, maxProfit', code: true },
                  { text: '记录到今天为止的最低买入价，每天试算今天卖出的利润并取最大。' },
                ],
              },
              {
                cells: [
                  { text: '#55 跳跃游戏', bold: true },
                  { text: 'maxReach', code: true },
                  { text: '边走边更新 maxReach；一旦 i > maxReach 说明卡住，直接返回 false。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { rich: [{ problem: 45 }], bold: true },
                  { text: 'curEnd, nextEnd, steps', code: true },
                  { rich: [{ term: '区间覆盖贪心' }, '：在 curEnd 内记录最远 nextEnd，走到 ', { code: 'i == curEnd' }, ' 时步数加一并换界。'] },
                ],
              },
              {
                cells: [
                  { text: '#763 划分字母区间', bold: true },
                  { text: 'last[26], start, end', code: true },
                  { text: '预处理每个字母最后出现位置；扫描更新 end，i == end 时说明前面字母后文不再出现，切出一段。' },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't14-pitfalls',
        num: '02',
        title: '写代码注意',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '#45 外层循环到 n - 2（i < n - 1）：' }, '走到最后一个位置 n - 1 时已经在终点，不需要再跳（详见 ', { guide: 'boundary-rules', label: '边界条件与 <= 专项' }, '）。'],
            [{ strong: '写贪心前先找 1 个小反例：' }, '比如零钱兑换（', { problem: 322 }, '）用 [1, 3, 4] 凑 6 贪心会出错，举出反例就立刻改写 DP。'],
          ],
        },
      },
    ],
  },

  // 15. 动态规划
  {
    key: 'topic-15',
    topicId: 15,
    repProblemId: 322,
    badge: '专题 15 · 一维动态规划',
    title: '一维动态规划通用思维',
    subtitle: '明确 dp[i] 语义 · 0-1 背包倒序 vs 完全背包正序 · 防初值溢出',
    intro: [
      'Hot 100 的 10 道一维 DP 可以分成三类：只看前 1~2 项的线性滚动、背包模型、以及必须“以 i 结尾”的子序列/括号问题。写错大多出在状态定义不清、背包循环顺序反了或初值溢出。',
    ],
    agenda: [
      '0-1 背包（倒序）与完全背包（正序）的唯一代码差别',
      '10 道一维 DP 按三类分组',
      '初始化和最终返回值（dp[n] vs max(dp)）注意',
    ],
    sections: [
      {
        id: 't15-contrast',
        num: '01',
        title: '一维背包遍历顺序：0-1 倒序 vs 完全正序',
        block: {
          type: 'contrast',
          lead: ['压缩成一维 ', { code: 'dp[j]' }, ' 后，物品能不能重复取直接决定内层容量的方向：'],
          columns: [
            {
              tag: '0-1 背包（每件最多用 1 次）',
              title: '外层物品 · 内层容量倒序',
              accent: 'red',
              highlight: 'for (j = target; j >= num; j--)',
              sub: '代表：#416 分割等和子集',
              note: ['倒序能保证读到的 dp[j - num] 来自上一轮，避免同一件物品在同一轮被重复装入。'],
            },
            {
              tag: '完全背包（每件可用无限次）',
              title: '正序遍历（外容量内物品，或外物品内容量正序）',
              accent: 'blue',
              highlight: 'for (i = 1..amount) for (coin : coins)',
              sub: '代表：#322 零钱兑换、#279、#139',
              note: ['正序允许 dp[i] 复用本轮刚更新过的 dp[i - coin]，即同一物品可叠加多次。'],
            },
          ],
          rule: ['0-1 背包内层容量倒序防重复，完全背包正序允许重复。'],
        },
      },
      {
        id: 't15-table',
        num: '02',
        title: 'Hot 100 一维 DP 10 题分组',
        block: {
          type: 'table',
          table: {
            headers: ['分组', '题目', '状态语义与注意'],
            rows: [
              {
                cells: [
                  { text: '线性滚动递推', bold: true, accent: 'blue' },
                  { text: '#70、#118、#198、#152' },
                  { text: '只依赖前 1~2 项；#152 乘积遇负号会翻转大小，需同时维护 curMax 和 curMin。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '背包模型', bold: true, accent: 'red' },
                  { rich: [{ problem: 322 }, '、#279、#139、#416'] },
                  { rich: ['前 3 题为 ', { term: '完全背包' }, '，#416 为 0-1 背包；求最少时用 ', { term: '不可达上界' }, ' 初始化。'] },
                ],
              },
              {
                cells: [
                  { text: '以 i 结尾的子序列/括号', bold: true, accent: 'blue' },
                  { text: '#300 最长递增子序列、#32 最长有效括号' },
                  { text: 'dp[i] 强制以 i 结尾，最终答案要扫全表取 max，不是直接返回 dp[n - 1]。' },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't15-pitfalls',
        num: '03',
        title: '写代码注意',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '求最小值别直接填 Integer.MAX_VALUE：' }, '加 1 会溢出变负数，改用 ', { code: 'amount + 1' }, '（', { problem: 322 }, '）。'],
            [{ strong: '分清返回 dp[n] 还是全局 max：' }, '定义为“前 i 个元素的解”返回 ', { code: 'dp[n]' }, '；定义为“必须以 i 结尾”的（#300、#32）必须取全程最大值。'],
            [{ strong: '#152 遇负数先交换或用临时变量：' }, '防止新算出的 ', { code: 'curMax' }, ' 覆盖旧值后再拿去算 ', { code: 'curMin' }, '。'],
          ],
        },
      },
    ],
  },

  // 16. 多维动态规划
  {
    key: 'topic-16',
    topicId: 16,
    repProblemId: 72,
    badge: '专题 16 · 多维动态规划',
    title: '多维动态规划通用思维',
    subtitle: '网格路径（上/左）· 双串对齐（上/左/左上）· 区间回文（由短到长）',
    intro: [
      'Hot 100 的 5 道多维 DP 对应三种棋盘：二维网格路径、双字符串对齐、单串区间回文。先定清第 0 行和第 0 列的含义，状态转移方程就顺理成章。',
    ],
    agenda: [
      '三种二维 DP 棋盘与依赖方向',
      '双串下标错位（i - 1 / j - 1）与区间遍历顺序',
    ],
    sections: [
      {
        id: 't16-table',
        num: '01',
        title: 'Hot 100 多维 DP 5 题对照',
        block: {
          type: 'table',
          table: {
            headers: ['棋盘类型', '题目', '依赖方向与要点'],
            rows: [
              {
                cells: [
                  { text: '网格路径', bold: true, accent: 'blue' },
                  { text: '#62 不同路径、#64 最小路径和' },
                  { text: '只能向右或向下走，dp[i][j] 只依赖上方和左方；首行和首列单独初始化。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '双串对齐', bold: true, accent: 'red' },
                  { rich: ['#1143 最长公共子序列、', { problem: 72 }] },
                  { rich: ['开 ', { code: '(m+1)×(n+1)' }, ' 留空串边界；比较 ', { code: 's1[i-1]' }, ' 和 ', { code: 's2[j-1]' }, '，同承左上，异看上/左/左上。'] },
                ],
              },
              {
                cells: [
                  { text: '区间回文', bold: true, accent: 'blue' },
                  { text: '#5 最长回文子串' },
                  { text: 'DP 依赖左下 dp[i+1][j-1] 需由短到长填表；面试更推荐 O(1) 空间的中心扩展（分奇偶中心）。' },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't16-pitfalls',
        num: '02',
        title: '写代码注意',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '双串表开 m+1 行时，原串下标必减 1：' }, { code: 'dp[i][j]' }, ' 代表前 i、前 j 个字符，字符比对写 ', { code: 'charAt(i - 1)' }, ' 和 ', { code: 'charAt(j - 1)' }, '。'],
            [{ strong: '编辑距离三个方向按操作后剩余长度推：' }, '删 word1 剩 (i-1, j) 是上方；插字符抵消 word2 剩 (i, j-1) 是左方；替换两边各少一剩 (i-1, j-1) 是左上。'],
            [{ strong: '#5 区间 DP 不能正序从上往下扫：' }, '因为依赖 ', { code: 'dp[i+1][j-1]' }, '，必须让 ', { code: 'i' }, ' 倒序或按区间长度从小到大填。'],
          ],
        },
      },
    ],
  },

  // 17. 技巧
  {
    key: 'topic-17',
    topicId: 17,
    repProblemId: 287,
    badge: '专题 17 · 技巧与不变量',
    title: '技巧专题通用思维',
    subtitle: '常规容器被禁时，用位运算、投票抵消、三指针或隐式图做到 O(1) 空间',
    intro: [
      '这类题的共同点是额外限制把哈希表（禁 O(n) 空间）或排序（禁修改数组 / 禁 O(n log n)）封死了，需要利用题目本身自带的数值或结构不变量。',
    ],
    agenda: [
      '5 道题各自依赖的数学或结构不变量',
      '最容易写漏的边界条件',
    ],
    sections: [
      {
        id: 't17-table',
        num: '01',
        title: 'Hot 100 技巧 5 题对照',
        block: {
          type: 'table',
          table: {
            headers: ['题目', '常规解法受限在哪', '核心不变量'],
            rows: [
              {
                cells: [
                  { text: '#136 只出现一次的数字', bold: true },
                  { text: '要求 O(1) 空间，不能用 HashSet' },
                  { text: '异或满足 a^a = 0、a^0 = a，全员异或后成对元素抵消。' },
                ],
              },
              {
                cells: [
                  { text: '#169 多数元素', bold: true },
                  { text: '要求 O(n) 时间、O(1) 空间' },
                  { text: '摩尔投票：众数出现超过半数，不同元素两两抵消后剩下的必是众数。' },
                ],
              },
              {
                cells: [
                  { text: '#75 颜色分类', bold: true },
                  { text: '禁调库排序，要求一趟原地排' },
                  { text: '三指针分三区：0 换左（i++）、1 跳过（i++）、2 换右（i 不动再查）。' },
                ],
              },
              {
                cells: [
                  { text: '#31 下一个排列', bold: true },
                  { text: '不能生成全排列，要求原地 O(n)' },
                  { text: '从右找首个下降位 i，再从右找首个大于 nums[i] 的 j 交换，最后反转 [i+1..end]。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { rich: [{ problem: 287 }], bold: true },
                  { text: '禁修改原数组且 O(1) 空间' },
                  { rich: ['值域 [1, n] 落在下标 [0, n] 内，按 ', { code: 'i -> nums[i]' }, ' 建 ', { term: '隐式图' }, '，', { term: 'Floyd判圈' }, ' 找环入口。'] },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't17-pitfalls',
        num: '02',
        title: '写代码注意',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '#75 换到 2 后 i 不能加一：' }, '从右侧换来的数还没检查过（可能是 0 或 2），需要原地重判，且循环条件是 ', { code: 'i <= right' }, '。'],
            [{ strong: '#287 第一阶段相遇后不能直接返回：' }, '把一个指针放回 0、两针同速再相遇才是环入口。'],
            [{ strong: '#31 全降序输入特判：' }, '找不到下降位（', { code: 'i == -1' }, '）时跳过交换，直接反转整个数组得到最小排列。'],
          ],
        },
      },
    ],
  },
];
