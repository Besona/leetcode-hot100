import { GuideDocumentData } from '../../types';

export const TOPICS_PART_3: GuideDocumentData[] = [
  // 13. 堆
  {
    key: 'topic-13',
    topicId: 13,
    repProblemId: 347,
    badge: '专题 13 · 堆与优先队列',
    title: '堆（优先队列）通用思维',
    subtitle: 'Top K 反直觉选型（前 K 大用小顶堆）· 数据流对顶堆 · PriorityQueue 比较器',
    intro: [
      '堆的核心能力不是把全部数据排好序，而是',
      { strong: '“在动态增删的过程中，始终以 O(1) 看到极值、以 O(log k) 维护前 K 名”' },
      '。记住 Top K 的反直觉口诀，3 道堆题瞬间通透。',
    ],
    agenda: [
      '为什么求“前 K 大”反而用小顶堆？',
      '对顶堆（左大右小）如何 O(log n) 动态求中位数',
      '专题 13 全题型对照（3 题）与 Java PriorityQueue 避坑',
    ],
    sections: [
      {
        id: 't13-contrast',
        num: '01',
        title: 'Top K 堆选型黄金法则',
        block: {
          type: 'contrast',
          lead: ['堆顶扮演的是', { strong: '“前 K 名候选池的守门门槛”' }, '，所以堆的方向和你要找的极值正好相反：'],
          columns: [
            {
              tag: '求前 K 大 / 第 K 大',
              title: '维护容量 K 的小顶堆',
              accent: 'blue',
              highlight: '堆顶 = 前 K 里的最弱门槛',
              sub: '时间 O(n log k) · 空间 O(k)',
              note: ['新元素 > 堆顶才替换（poll 旧顶 + offer 新值）；遍历完堆里全是最强 K 个，堆顶即第 K 大。'],
            },
            {
              tag: '求动态数据流中位数',
              title: '左大顶堆 + 右小顶堆（对顶堆）',
              accent: 'red',
              highlight: '左堆顶 <= 右堆顶 · 数量差 <= 1',
              sub: 'addNum O(log n) · findMedian O(1)',
              note: ['左半放较小的一半（大顶堆看最大），右半放较大的一半（小顶堆看最小），中位数就在两个堆顶之间！'],
            },
          ],
          rule: ['口诀：', { blue: '前 K 大用小顶堆（踢最弱），前 K 小用大顶堆（踢最差），中位数用对顶堆（左大右小）' }, '。'],
        },
      },
      {
        id: 't13-table',
        num: '02',
        title: 'Hot 100 堆 3 题全览',
        block: {
          type: 'table',
          table: {
            headers: ['题目', '堆用法', 'Java 构造写法'],
            rows: [
              {
                cells: [
                  { text: '#215 数组中第 K 个最大元素', bold: true },
                  { text: '容量 K 小顶堆（或快速选择 O(n)）' },
                  { text: 'new PriorityQueue<>()（默认小顶堆）', code: true },
                ],
              },
              {
                highlight: true,
                cells: [
                  { rich: [{ problem: 347 }], bold: true },
                  { text: 'HashMap 频次 + 容量 K 小顶堆' },
                  { text: 'new PriorityQueue<>((a, b) -> Integer.compare(map.get(a), map.get(b)))', code: true },
                ],
              },
              {
                cells: [
                  { text: '#295 数据流的中位数', bold: true },
                  { text: '左大顶堆 + 右小顶堆平衡' },
                  { text: 'left: (a,b)->Integer.compare(b,a) | right: 默认', code: true },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't13-pitfalls',
        num: '03',
        title: '高频避坑与口诀',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '大顶堆优先写 Integer.compare(b, a)：' }, '防止 ', { code: 'b - a' }, ' 在负极大值下溢出变号（', { term: '比较器防溢出' }, '）。'],
            [{ strong: '不要遍历 PriorityQueue 期望有序：' }, 'for-each 遍历堆输出的是数组存储顺序（无序），必须循环 ', { code: 'poll()' }, ' 才是按优先级弹出。'],
            [{ strong: '频次有界时可提一句桶排序：' }, '如 ', { problem: 347 }, ' 频次 ≤ n，面试官追问能否 O(n) 时答“以频次为桶下标倒序收集”。'],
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
    subtitle: '只维护边界不纠结路径 · 局部最优推全局最优 · 区间覆盖模型',
    intro: [
      '贪心没有固定代码模板，核心在于',
      { strong: '“用最少的边界变量，把未来选择空间推到极致”' },
      '。Hot 100 的 4 道贪心题全在玩同一件事：',
      { blue: '一次线性扫描，维护历史极值或最远覆盖边界' },
      '。',
    ],
    agenda: [
      '贪心 vs DP：何时敢用贪心（找反例检验法）',
      '区间覆盖模型的 3 道连续变体（#55 / #45 / #763）',
      '专题 14 全题型对照（4 题）',
    ],
    sections: [
      {
        id: 't14-table',
        num: '01',
        title: 'Hot 100 贪心 4 题全览',
        block: {
          type: 'table',
          table: {
            headers: ['题目', '维护的关键边界变量', '局部最优决策'],
            rows: [
              {
                cells: [
                  { text: '#121 买卖股票的最佳时机', bold: true },
                  { text: 'minPrice, maxProfit', code: true },
                  { text: '每天假设今天卖出，利润最大取决于之前遇到的历史最低价。' },
                ],
              },
              {
                cells: [
                  { text: '#55 跳跃游戏', bold: true },
                  { text: 'maxReach', code: true },
                  { text: '边走边扩最远可达下标；若 i > maxReach 说明跨不过去直接 false。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { rich: [{ problem: 45 }], bold: true },
                  { text: 'curEnd, nextEnd, steps', code: true },
                  { rich: [{ term: '区间覆盖贪心' }, '：在 curEnd 内探最远 nextEnd，撞线 ', { code: 'i == curEnd' }, ' 才加步换界。'] },
                ],
              },
              {
                cells: [
                  { text: '#763 划分字母区间', bold: true },
                  { text: 'last[26], end, start', code: true },
                  { text: '预处理每个字母最远出现下标，扫描不断扩 end，i == end 时说明段内字母后面都不再出现，立刻切割。' },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't14-pitfalls',
        num: '02',
        title: '高频避坑与口诀',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '#45 外层循环只到 n - 2（i < n - 1）：' }, '如果遍历到 n - 1 且恰好 ', { code: 'curEnd == n - 1' }, '，会在已经到达终点时多余再跳一步！'],
            [{ strong: '贪心前必试反例：' }, '像零钱兑换（', { problem: 322 }, '），币种 [1, 3, 4] 凑 6 时贪心选 4+1+1=3 枚输给 3+3=2 枚 → 有反例立刻切 DP！'],
            [{ strong: '区间覆盖模型本质是压缩版 BFS：' }, '#45 和 #763 都是“把必须一起走的下标打包成一段”，撞到右边界结算一次。'],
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
    subtitle: 'DP 五步曲 · 线性递推 / 背包 / 子序列三大族 · 0-1 倒序 vs 完全正序',
    intro: [
      '动态规划不是玄学，本质就是',
      { strong: '“用表格记住规模更小的同类子问题，避免指数级重复递归”' },
      '。Hot 100 的 10 道一维 DP 可以干净地拆成 3 个家族，重点分清 ',
      { blue: 'dp[i] 精确定义' },
      ' 与 ',
      { red: '背包循环方向' },
      '。',
    ],
    agenda: [
      'DP 固定五步思考法：状态定义 → 转移方程 → 初始化 → 遍历顺序 → 返回值',
      '0-1 背包（倒序） vs 完全背包（正序）核心分野',
      '专题 15 全部 10 题归类对照与防溢出坑点',
    ],
    sections: [
      {
        id: 't15-contrast',
        num: '01',
        title: '背包一维 DP 唯一代码分野：0-1 vs 完全背包',
        block: {
          type: 'contrast',
          lead: ['把二维背包压缩成一维 ', { code: 'dp[j]' }, ' 时，物品能否重复取直接决定了内层容量的遍历方向：'],
          columns: [
            {
              tag: '0-1 背包（每件只能用 1 次）',
              title: '外层物品 · 内层容量倒序',
              accent: 'red',
              highlight: 'for (j = target; j >= num; j--)',
              sub: '代表：#416 分割等和子集',
              note: ['倒序保证计算 dp[j] 时读取的 dp[j - num] 还是“上一轮未放当前物品”的旧状态，防止同一物品被装两次。'],
            },
            {
              tag: '完全背包（每件可用无限次）',
              title: '内层容量正序（或外容量内物品）',
              accent: 'blue',
              highlight: 'for (i = 1..amount) for (coin : coins)',
              sub: '代表：#322 零钱兑换、#279、#139',
              note: ['正序允许 dp[i] 依赖刚更新过的 dp[i - coin]，天然支持同一硬币/平方数被重复选取多次。'],
            },
          ],
          rule: ['记忆口诀：', { red: '0-1 倒序防重拿' }, '，', { blue: '完全正序可叠拿' }, '。'],
        },
      },
      {
        id: 't15-table',
        num: '02',
        title: 'Hot 100 一维 DP 10 题三大家族',
        block: {
          type: 'table',
          table: {
            headers: ['DP 家族', '涵盖题目', '状态定义 dp[i] 规律'],
            rows: [
              {
                cells: [
                  { text: '线性滚动递推', bold: true, accent: 'blue' },
                  { text: '#70 爬楼梯、#118 杨辉三角、#198 打家劫舍、#152 最大乘积' },
                  { text: '只依赖前 1~2 项，可用常数变量滚动；#152 遇负号反转极值故同时维护 max 和 min。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '背包模型（最高频）', bold: true, accent: 'red' },
                  { rich: [{ problem: 322 }, '、#279 完全平方数、#139 单词拆分、#416 等和子集'] },
                  { rich: ['前 3 题全为 ', { term: '完全背包' }, '，#416 为 0-1 背包；求最少用 ', { term: '不可达上界' }, ' 初始化。'] },
                ],
              },
              {
                cells: [
                  { text: '以 i 结尾的子序列/括号', bold: true, accent: 'blue' },
                  { text: '#300 最长递增子序列、#32 最长有效括号' },
                  { text: 'dp[i] 强制“以 nums[i]/s[i] 结尾”，最终答案是遍历 dp[] 取全局 max，不是 dp[n-1]！' },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't15-pitfalls',
        num: '03',
        title: '高频避坑与口诀',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '求 min 禁用裸 Integer.MAX_VALUE：' }, '加 1 会直接溢出变负数，改用 ', { code: 'amount + 1' }, '（', { problem: 322 }, '）。'],
            [{ strong: '区分“返回 dp[n]”与“返回 max(dp)”：' }, '定义成“前 i 个元素最优”的返回 ', { code: 'dp[n]' }, '；定义成“必须以 i 结尾”的（如 #300/#32）必须全程取 ', { code: 'max' }, '！'],
            [{ strong: '#152 遇负数先存临时变量或直接 swap：' }, '更新 ', { code: 'curMax' }, ' 时会改动原值，不先暂存/交换会污染 ', { code: 'curMin' }, ' 的计算。'],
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
    subtitle: '网格路径（上+左）· 双串对齐（上/左/左上）· 区间回文（由短推长）',
    intro: [
      '二维 DP 看着状态表大，其实比一维 DP 更规律：Hot 100 的 5 道题正好对应',
      { blue: '网格路径、双串对齐、区间回文' },
      '三大标准棋盘。只要把首行首列的边界含义定准，转移方程自然浮现。',
    ],
    agenda: [
      '三大二维 DP 棋盘与依赖方向',
      '双串对齐（#72 编辑距离 vs #1143 LCS）精准对比',
      '专题 16 全题型对照（5 题）与遍历顺序避坑',
    ],
    sections: [
      {
        id: 't16-table',
        num: '01',
        title: 'Hot 100 多维 DP 5 题棋盘映射',
        block: {
          type: 'table',
          table: {
            headers: ['棋盘类型', '题目', '状态语义与转移来源'],
            rows: [
              {
                cells: [
                  { text: '网格路径', bold: true, accent: 'blue' },
                  { text: '#62 不同路径、#64 最小路径和' },
                  { text: '只能向右或向下 → dp[i][j] 只看「上 dp[i-1][j]」和「左 dp[i][j-1]」；首行首列单独初始化。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '双串对齐', bold: true, accent: 'red' },
                  { rich: ['#1143 最长公共子序列、', { problem: 72 }] },
                  { rich: ['开 ', { code: '(m+1)×(n+1)' }, ' 留空串边界，比较 ', { code: 's1[i-1] == s2[j-1]' }, '：同承左上，异看上/左/左上。'] },
                ],
              },
              {
                cells: [
                  { text: '区间回文', bold: true, accent: 'blue' },
                  { text: '#5 最长回文子串' },
                  { text: 'DP 需由短到长（dp[i][j] 依赖左下 dp[i+1][j-1]）；面试更推荐 O(1) 空间的「中心扩展法（分奇偶）」。' },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't16-pitfalls',
        num: '02',
        title: '高频避坑与口诀',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '双串 DP 下标错位必记：' }, { code: 'dp[i][j]' }, ' 代表前 i、前 j 个字符，访问原字符串时下标永远是 ', { code: 'i - 1' }, ' 和 ', { code: 'j - 1' }, '！'],
            [{ strong: '编辑距离三方向别死背，按剩余规模推：' }, '删 word1 字符 → 缩短 i（上）；插字符抵消 word2 → 缩短 j（左）；替换 → 同时缩短（左上）。'],
            [{ strong: '区间 DP 不能瞎从上到下正序：' }, '#5 若用 DP 依赖 ', { code: 'dp[i+1][j-1]' }, '（下方），所以 i 必须倒序或按子串长度 len 从小到大枚举。'],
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
    badge: '专题 17 · 技巧与数学不变量',
    title: '技巧专题通用思维',
    subtitle: '常规容器被禁用时，向位运算、抵消不变量、三指针、隐式图要 O(1) 空间',
    intro: [
      '“技巧”不是奇淫巧计，而是',
      { strong: '当题目把哈希表（禁 O(n) 空间）和排序（禁改数组或禁 O(n log n)）同时封死时，从问题自身的数学结构里抠出不变量' },
      '。5 道题个个是面试高频压轴题。',
    ],
    agenda: [
      '5 道神仙技巧题各自抓住了什么数学不变量',
      '何时想到异或、摩尔投票、荷兰国旗、下一个排列、隐式图判圈',
      '高频边界避坑',
    ],
    sections: [
      {
        id: 't17-table',
        num: '01',
        title: 'Hot 100 技巧 5 题核心不变量',
        block: {
          type: 'table',
          table: {
            headers: ['题目', '封死的常规解法', '借用的数学不变量 / 神技'],
            rows: [
              {
                cells: [
                  { text: '#136 只出现一次的数字', bold: true },
                  { text: '禁 HashSet O(n) 空间' },
                  { text: '异或性质：a^a = 0、a^0 = a 且满足交换结合律，全员异或成对归零。' },
                ],
              },
              {
                cells: [
                  { text: '#169 多数元素', bold: true },
                  { text: '禁 HashMap / 排序' },
                  { text: '摩尔投票：众数个数 > n/2，不同元素一换一同归于尽，最后剩的一定是众数。' },
                ],
              },
              {
                cells: [
                  { text: '#75 颜色分类', bold: true },
                  { text: '禁内置排序、仅一趟扫描' },
                  { text: '荷兰国旗三指针：0 换左（i++）、1 直走（i++）、2 换右（i 不动待复检）。' },
                ],
              },
              {
                cells: [
                  { text: '#31 下一个排列', bold: true },
                  { text: '禁生成全排列' },
                  { text: '字典序最小增幅：从右找首个下降位 i → 找右侧最小大于 nums[i] 的 j 交换 → 反转 [i+1..end]。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { rich: [{ problem: 287 }], bold: true },
                  { text: '禁改数组 + O(1) 空间' },
                  { rich: ['值域 [1,n] 落入下标 [0,n] → ', { term: '隐式图' }, ' 必成环，', { term: 'Floyd判圈' }, ' 找环入口即重复数！'] },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't17-pitfalls',
        num: '02',
        title: '高频避坑与口诀',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '#75 换到 2 后 i 千万不能 ++：' }, '从右侧换过来的元素还没检查过（可能是 0 或 2），必须停在原地再判一次！'],
            [{ strong: '#287 第一阶段相遇后不能直接返回：' }, '第一次相遇只在环内任意一点，必须一针回起点 0、两针同速再走，第二次相遇才是环入口。'],
            [{ strong: '#31 整体已是最大排列（降序）时：' }, '找不到下降位 i（i == -1），跳过交换，直接整体反转成最小升序排列。'],
          ],
        },
      },
    ],
  },
];
