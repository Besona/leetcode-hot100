import { ProblemHandout } from '../../types';

export const PROBLEMS_PART_3: ProblemHandout[] = [
  // 13. 堆 -> #347 前 K 个高频元素
  {
    id: 347,
    topicId: 13,
    title: '前 K 个高频元素',
    enTitle: 'Top K Frequent Elements',
    difficulty: '中等',
    timeComplexity: 'O(n log k)',
    spaceComplexity: 'O(n)',
    mantra: '哈希计频次，容量 K 小顶堆按频次筛，堆顶即门槛，胜过门槛才换入',
    tags: ['HashMap', 'PriorityQueue', '小顶堆', 'Top K'],
    brief: {
      summary: [
        '给你整数数组 ',
        { code: 'nums' },
        ' 和整数 ',
        { code: 'k' },
        '，返回出现频率',
        { strong: '前 k 高' },
        '的元素（任意顺序），时间复杂度须优于 ',
        { red: 'O(n log n)' },
        '。',
      ],
      example: {
        input: 'nums = [1, 1, 1, 2, 2, 3], k = 2',
        output: '[1, 2]',
        note: '1 出现 3 次、2 出现 2 次、3 出现 1 次，前 2 高频为 1 和 2。',
      },
      constraints: ['1 ≤ n ≤ 10⁵', '要求优于 O(n log n)', '答案唯一'],
    },
    derivation: {
      steps: [
        { label: '计数', title: 'HashMap 统计频次', sub: 'num → freq 映射 O(n)' },
        { label: '选堆', title: '容量 K 的小顶堆', sub: '堆顶是当前前 K 的最弱门槛', accent: 'blue' },
        { label: '筛选', title: '遍历 map.keySet()', sub: '比堆顶高频才 poll + offer', accent: 'red' },
        { label: '输出', title: '逐个 poll 入数组', sub: '耗时 O(n log k)' },
      ],
      bullets: [
        ['求“前 K 大”用', { strong: '小顶堆' }, '而不是大顶堆：把堆尺寸死锁在 k，单次堆调整只要 O(log k)，比全量入大顶堆的 O(n log n) 快得多。'],
        ['如果面试官追问“能不能做到 O(n)”，可口述', { blue: '桶排序思路' }, '：因频次 ≤ n，开长度 n+1 的桶数组以频次为下标，倒序收满 k 个。'],
      ],
    },
    pitfalls: {
      items: [
        {
          label: '遍历对象',
          title: '一定要遍历 map.keySet()，不要遍历原数组 nums！',
          body: [
            '同一个数字在 ',
            { code: 'nums' },
            ' 里出现很多次，如果直接遍历 ',
            { code: 'nums' },
            ' 会把同一个数字反复塞进堆里导致结果重复；必须遍历去重后的 ',
            { code: 'map.keySet()' },
            '。',
          ],
        },
        {
          label: '比较器写法',
          title: '小顶堆按频次升序排：比较的是 map.get(a) 与 map.get(b)',
          body: [
            '堆里存的是元素值 ',
            { code: 'num' },
            '，但排座次依据的是频次 ',
            { code: 'map.get(num)' },
            '，用 ',
            { term: '比较器防溢出' },
            ' 写作 ',
            { code: '(a, b) -> Integer.compare(map.get(a), map.get(b))' },
            '。',
          ],
        },
      ],
      contrast: {
        lead: ['求前 K 大时，小顶堆 vs 大顶堆一眼对比：'],
        columns: [
          {
            tag: '推荐：容量 K 小顶堆',
            title: '只留最强的 K 个',
            accent: 'blue',
            highlight: 'O(n log k)',
            sub: '堆顶 = 最弱门槛，轻松淘汰',
            note: ['新元素大于门槛就踢掉堆顶换入，堆大小永远不超过 k。'],
          },
          {
            tag: '劣势：全量大顶堆',
            title: '全部装进去再弹 K 次',
            accent: 'red',
            highlight: 'O(n log n)',
            sub: '失去控制规模的意义',
            note: ['所有去重元素全入堆，不满足进阶要求（优于 O(n log n)）。'],
          },
        ],
        rule: ['通用口诀：', { blue: 'Top K 大 → 小顶堆' }, '；', { red: 'Top K 小 → 大顶堆' }, '。'],
      },
    },
    dataStructures: {
      lead: ['本题集齐 ', { term: 'PriorityQueue' }, ' 与 ', { code: 'HashMap' }, ' 计数高频方法：'],
      methods: [
        {
          method: 'map.put(x, map.getOrDefault(x, 0) + 1)',
          structure: 'HashMap',
          action: '安全频次计数',
          complexity: 'O(1)',
          tip: [{ term: 'getOrDefault' }, ' 避免首次出现返回 null 报 NPE。'],
        },
        {
          method: 'map.keySet()',
          structure: 'HashMap',
          action: '获取全部不重复 Key 集合',
          complexity: 'O(1)',
          tip: ['专用于去重遍历所有不同数字，配合 ', { code: 'map.get(num)' }, ' 查频次。'],
        },
        {
          method: 'new PriorityQueue<>((a,b) -> Integer.compare(map.get(a), map.get(b)))',
          structure: 'PriorityQueue',
          action: '构造按频次排序的小顶堆',
          complexity: 'O(1)',
          tip: ['Java ', { code: 'PriorityQueue' }, ' 默认升序（小顶堆）；大顶堆把 ', { code: 'a, b' }, ' 调换位置即可。'],
        },
        {
          method: 'minHeap.offer(x) / poll() / peek()',
          structure: 'PriorityQueue',
          action: '入堆 / 弹顶 / 看堆顶',
          complexity: 'O(log k) / O(1)',
          tip: ['看堆顶 ', { code: 'peek()' }, ' 是 O(1)，只有确认要淘汰时才调用 O(log k) 的 ', { code: 'poll() + offer()' }, '。'],
        },
      ],
    },
    code: {
      approach: 'HashMap 计频次 + 容量 K 小顶堆（通用最优解）',
      java: `import java.util.*;

class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        // 1. 统计每个数字的出现频次
        Map<Integer, Integer> freq = new HashMap<>();
        for (int num : nums) {
            freq.put(num, freq.getOrDefault(num, 0) + 1);
        }

        // 2. 容量为 k 的小顶堆（按频次升序，堆顶是前 k 中的最弱门槛）
        PriorityQueue<Integer> minHeap = new PriorityQueue<>(
            (a, b) -> Integer.compare(freq.get(a), freq.get(b))
        );

        for (int num : freq.keySet()) { // 遍历去重后的全部 key
            if (minHeap.size() < k) {
                minHeap.offer(num);
            } else if (freq.get(num) > freq.get(minHeap.peek())) {
                minHeap.poll();         // 淘汰当前最低频门槛
                minHeap.offer(num);
            }
        }

        // 3. 弹出堆中剩余的 k 个高频元素
        int[] res = new int[k];
        for (int i = 0; i < k; i++) {
            res[i] = minHeap.poll();
        }
        return res;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n log k)' },
        '（计数 O(n) + 最多 n 次容量 k 的堆操作）；空间 ',
        { strong: 'O(n)' },
        '（频次表 + 容量 k 堆）。',
      ],
    },
  },

  // 14. 贪心算法 -> #45 跳跃游戏 II
  {
    id: 45,
    topicId: 14,
    title: '跳跃游戏 II',
    enTitle: 'Jump Game II',
    difficulty: '中等',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    mantra: '维护当前步覆盖边界 curEnd，范围内探最远 nextEnd，撞线才加步换界',
    tags: ['贪心算法', '区间覆盖', 'O(1) 空间'],
    brief: {
      summary: [
        '数组 ',
        { code: 'nums[i]' },
        ' 表示从下标 ',
        { code: 'i' },
        ' 最多可向右跳的长度，保证能到达末尾 ',
        { code: 'n - 1' },
        '，求到达终点的',
        { strong: '最少跳跃次数' },
        '。',
      ],
      example: {
        input: 'nums = [2, 3, 1, 1, 4]',
        output: '2',
        note: '第 1 步覆盖 [1, 2]，其中下标 1 能把下一跳推到 1+3=4（终点），故只需 2 步。',
      },
      constraints: ['1 ≤ n ≤ 10⁴', '题目保证一定可达终点', '只求最少步数，不求路径'],
    },
    derivation: {
      steps: [
        { label: '转化', title: '放弃具体跳哪格', sub: '抽象成每步覆盖的最远区间' },
        { label: '双边界', title: 'curEnd & nextEnd', sub: '当前步边界 vs 下一步最远', accent: 'blue' },
        { label: '结算', title: 'i == curEnd 才跳', sub: 'steps++ 且 curEnd = nextEnd', accent: 'red' },
        { label: '循环界', title: '只遍历到 n - 2', sub: '避免站在终点多跳一步' },
      ],
      bullets: [
        ['使用 ', { term: '区间覆盖贪心' }, '：把每次跳跃看成一层 BFS 扩散，只不过用两个整数 ', { code: 'curEnd / nextEnd' }, ' 就把队列空间压成了 O(1)！'],
        ['每一步都把下一跳的可选区间拉到最大，具有无后效性，局部最优必然推出全局最少步数。'],
      ],
    },
    pitfalls: {
      items: [
        {
          label: '最常见 Off-by-One 坑',
          title: '为什么循环条件必须是 i < n - 1，而不是 i < n？',
          body: [
            '假设 ',
            { code: 'nums = [1, 2]' },
            ' 或恰好最后一步落点就是 ',
            { code: 'curEnd == n - 1' },
            '。如果 ',
            { code: 'i' },
            ' 遍历到了 ',
            { code: 'n - 1' },
            '，会再次触发 ',
            { code: 'if (i == curEnd) steps++' },
            '，导致已经到了终点却白白多加 1 步！另外单元素 ',
            { code: '[0]' },
            ' 循环不进直接返回 0，也完美兼容。',
          ],
        },
      ],
    },
    dataStructures: {
      methods: [
        {
          method: 'int curEnd = 0, nextEnd = 0, steps = 0',
          structure: '双边界状态变量',
          action: 'O(1) 替代按层 BFS 队列',
          complexity: 'O(1)',
          tip: ['当 ', { code: 'curEnd >= n - 1' }, ' 时还可以直接 ', { code: 'break' }, ' 提前结束。'],
        },
      ],
    },
    code: {
      approach: '区间覆盖贪心（单次扫描 O(n) / O(1)，最优）',
      java: `class Solution {
    public int jump(int[] nums) {
        int n = nums.length;
        int steps = 0;
        int curEnd = 0;  // 当前这一步能覆盖到的最远边界
        int nextEnd = 0; // 在当前覆盖范围内，下一跳能到达的最远下标

        // 注意只遍历到 n - 2：到达 n - 1 时不需要再起跳
        for (int i = 0; i < n - 1; i++) {
            nextEnd = Math.max(nextEnd, i + nums[i]);

            // 走到当前步的边界尽头：必须跳一步，并切换到下一跳边界
            if (i == curEnd) {
                steps++;
                curEnd = nextEnd;
                if (curEnd >= n - 1) break; // 新边界已盖住终点，提前收工
            }
        }
        return steps;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（单趟扫描）；空间 ',
        { strong: 'O(1)' },
        '（仅 3 个整型变量）。',
      ],
    },
  },

  // 15. 动态规划 -> #322 零钱兑换
  {
    id: 322,
    topicId: 15,
    title: '零钱兑换',
    enTitle: 'Coin Change',
    difficulty: '中等',
    timeComplexity: 'O(amount × n)',
    spaceComplexity: 'O(amount)',
    mantra: '金额做下标、硬币做物品，初始化 amount+1 防溢出，转移取 min',
    tags: ['动态规划', '完全背包', '最值初始化'],
    brief: {
      summary: [
        '给定不同面额的硬币 ',
        { code: 'coins' },
        '（每种数量',
        { strong: '无限' },
        '）和总金额 ',
        { code: 'amount' },
        '，求凑成总金额所需的',
        { strong: '最少硬币数' },
        '；凑不出返回 ',
        { code: '-1' },
        '。',
      ],
      example: {
        input: 'coins = [1, 2, 5], amount = 11',
        output: '3',
        note: '11 = 5 + 5 + 1，最少 3 枚。',
      },
      constraints: ['1 ≤ coins.length ≤ 12', '0 ≤ amount ≤ 10⁴', '贪心选大面额有反例，必须 DP'],
    },
    derivation: {
      steps: [
        { label: '建模', title: '完全背包最值问题', sub: '金额=容量，硬币=无限物品', accent: 'blue' },
        { label: '状态', title: 'dp[i] 凑 i 最少枚数', sub: 'dp[0] = 0 作合法起点' },
        { label: '初值', title: 'Arrays.fill(amount+1)', sub: '不可达上界防 +1 溢出', accent: 'red' },
        { label: '转移', title: 'min(dp[i], dp[i-c]+1)', sub: '正序枚举所有硬币', accent: 'blue' },
      ],
      bullets: [
        ['反例证伪贪心：', { code: 'coins = [1, 3, 4], amount = 6' }, '，贪心拿 ', { code: '4+1+1' }, ' 要 3 枚，实际 ', { code: '3+3' }, ' 只要 2 枚 → 必须 DP。'],
        ['因硬币可无限重复使用，属于标准 ', { term: '完全背包' }, '，外层正序遍历金额、内层枚举硬币（不需要 0-1 背包的倒序）。'],
      ],
    },
    pitfalls: {
      items: [
        {
          label: '致命溢出坑',
          title: '不要把 dp 初始化成 Integer.MAX_VALUE！',
          body: [
            '若 ',
            { code: 'dp[i - coin]' },
            ' 是 ',
            { code: 'Integer.MAX_VALUE' },
            '，再执行 ',
            { code: 'dp[i - coin] + 1' },
            ' 会直接整数溢出变成 ',
            { code: '-2147483648' },
            '，取 ',
            { code: 'Math.min' },
            ' 时立刻错选它！改用 ',
            { term: '不可达上界' },
            ' ',
            { code: 'amount + 1' },
            '（最多全用 1 元也只要 amount 枚），绝不溢出且天然标识无解。',
          ],
          warning: ['返回值记得检查：', { code: 'dp[amount] > amount ? -1 : dp[amount]' }, '。'],
        },
        {
          label: '同构迁移',
          title: '一模一样的骨架直接通杀 #279 完全平方数',
          body: [
            '#279 只是把内层枚举对象从 ',
            { code: 'coins' },
            ' 换成所有平方数 ',
            { code: 'j * j <= i' },
            '，状态定义、初始化和转移方程一字不差。',
          ],
        },
      ],
    },
    dataStructures: {
      methods: [
        {
          method: 'Arrays.fill(dp, amount + 1)',
          structure: 'Arrays',
          action: '批量填充不可达哨兵上界',
          complexity: 'O(amount)',
          tip: ['写求最小值 DP 的黄金第一行，写完立刻跟一句 ', { code: 'dp[0] = 0;' }, '。'],
        },
      ],
    },
    code: {
      approach: '一维完全背包 DP（自底向上，最优）',
      java: `import java.util.Arrays;

class Solution {
    public int coinChange(int[] coins, int amount) {
        // dp[i]：凑出金额 i 所需的最少硬币数
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, amount + 1); // 用不可达上界代替 Integer.MAX_VALUE，防 +1 溢出
        dp[0] = 0;                   // 金额 0 需要 0 枚硬币

        for (int i = 1; i <= amount; i++) {
            for (int coin : coins) {
                if (i - coin >= 0) {
                    dp[i] = Math.min(dp[i], dp[i - coin] + 1);
                }
            }
        }

        // 若仍为初始哨兵值，说明无法凑出
        return dp[amount] > amount ? -1 : dp[amount];
    }
}`,
      complexityNote: [
        '设硬币种数为 n：时间 ',
        { strong: 'O(amount × n)' },
        '；空间 ',
        { strong: 'O(amount)' },
        '。',
      ],
    },
  },

  // 16. 多维动态规划 -> #72 编辑距离
  {
    id: 72,
    topicId: 16,
    title: '编辑距离',
    enTitle: 'Edit Distance',
    difficulty: '困难',
    timeComplexity: 'O(mn)',
    spaceComplexity: 'O(mn)',
    mantra: '双串开表多留零，同承左上免操作，异取删上插左替左上加一',
    tags: ['双串二维 DP', '三态转移', '经典硬骨头'],
    brief: {
      summary: [
        '给你两个单词 ',
        { code: 'word1, word2' },
        '，每次可对 ',
        { code: 'word1' },
        ' 执行',
        { strong: '插入、删除或替换' },
        '一个字符，返回将其转成 ',
        { code: 'word2' },
        ' 的最少操作数。',
      ],
      example: {
        input: 'word1 = "horse", word2 = "ros"',
        output: '3',
        note: 'horse → rorse（替）→ rose（删）→ ros（删），共 3 步。',
      },
      constraints: ['0 ≤ m, n ≤ 500（可能为空串）', '双串对齐经典母题'],
    },
    derivation: {
      steps: [
        { label: '建表', title: 'dp[m+1][n+1]', sub: '前 i 字符 → 前 j 字符最少步', accent: 'blue' },
        { label: '边界', title: '首行首列=下标', sub: '空串互转只能全插或全删' },
        { label: '相等', title: '字符同 → 承左上', sub: 'dp[i][j] = dp[i-1][j-1]', accent: 'blue' },
        { label: '不等', title: '三向取 min + 1', sub: '删(上) / 插(左) / 替(左上)', accent: 'red' },
      ],
      bullets: [
        ['这是 ', { term: '双串DP' }, ' 的终极母题，与 #1143 最长公共子序列共享完全一致的二维棋盘结构。'],
        ['三个方向靠“操作后子问题怎么变小”推导，绝不死背：删 ', { code: 'w1[i-1]' }, ' → 剩 ', { code: '(i-1, j)' }, '（上）；插字符抵消 ', { code: 'w2[j-1]' }, ' → 剩 ', { code: '(i, j-1)' }, '（左）；替换抵消两边 → 剩 ', { code: '(i-1, j-1)' }, '（左上）。'],
      ],
    },
    pitfalls: {
      items: [
        {
          label: '下标错位',
          title: 'dp[i][j] 对应原字符串下标 i - 1 和 j - 1',
          body: [
            '第 0 行和第 0 列代表空串，因此循环从 ',
            { code: '1..m' },
            ' 和 ',
            { code: '1..n' },
            ' 时，字符比对必须写 ',
            { code: 'word1.charAt(i - 1) == word2.charAt(j - 1)' },
            '。',
          ],
        },
        {
          label: '面试进阶口述',
          title: '空间可优化至 O(n)，需用 prev 暂存左上角',
          body: [
            '面试手撕优先写最稳、一眼无错的二维表版；若追问空间优化，回答“用一维滚动数组 + ',
            { code: 'prev' },
            ' 暂存上一行的 ',
            { code: 'dp[j - 1]' },
            ' 防止左上角被覆盖”即可拿满分。',
          ],
        },
      ],
    },
    dataStructures: {
      methods: [
        {
          method: 'int[][] dp = new int[m + 1][n + 1]',
          structure: '二维 DP 表',
          action: '多开 1 行 1 列承载空串边界',
          complexity: 'O(mn)',
          tip: ['初始化 ', { code: 'dp[i][0] = i' }, ' 与 ', { code: 'dp[0][j] = j' }, ' 彻底消除空串特判。'],
        },
        {
          method: 'Math.min(Math.min(a, b), c)',
          structure: 'Math',
          action: '三态转移取最小值',
          complexity: 'O(1)',
          tip: ['Java 的 ', { code: 'Math.min' }, ' 只接受 2 个参数，三个方向取最小需嵌套一次。'],
        },
      ],
    },
    code: {
      approach: '二维双串 DP（最清晰直观，推荐）',
      java: `class Solution {
    public int minDistance(String word1, String word2) {
        int m = word1.length(), n = word2.length();
        // dp[i][j]：word1 前 i 个字符转为 word2 前 j 个字符的最少操作数
        int[][] dp = new int[m + 1][n + 1];

        // 初始化空串边界：全删或全插
        for (int i = 0; i <= m; i++) dp[i][0] = i;
        for (int j = 0; j <= n; j++) dp[0][j] = j;

        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (word1.charAt(i - 1) == word2.charAt(j - 1)) {
                    dp[i][j] = dp[i - 1][j - 1]; // 字符相同，免操作继承左上角
                } else {
                    dp[i][j] = Math.min(
                        Math.min(dp[i - 1][j],   // 删除 word1[i-1]（上）
                                 dp[i][j - 1]),  // 插入 word2[j-1]（左）
                        dp[i - 1][j - 1]         // 替换字符（左上）
                    ) + 1;
                }
            }
        }
        return dp[m][n];
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(m × n)' },
        '；空间 ',
        { strong: 'O(m × n)' },
        '（进阶可用滚动数组压至 O(n)）。',
      ],
    },
  },

  // 17. 技巧 -> #287 寻找重复数
  {
    id: 287,
    topicId: 17,
    title: '寻找重复数',
    enTitle: 'Find the Duplicate Number',
    difficulty: '中等',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    mantra: '下标→值映射成隐式链表，Floyd 快慢找相遇，一针回起点同速遇入口',
    tags: ['Floyd 判圈', '隐式图', '跨专题巅峰'],
    brief: {
      summary: [
        '给定长度 ',
        { code: 'n + 1' },
        ' 的数组 ',
        { code: 'nums' },
        '，数字全在 ',
        { code: '[1, n]' },
        ' 内且只有',
        { strong: '一个重复数' },
        '，找出它。要求',
        { red: '不修改原数组 + O(1) 额外空间' },
        '。',
      ],
      example: {
        input: 'nums = [1, 3, 4, 2, 2]',
        output: '2',
        note: '映射路径 0→1→3→2→4→2，环的入口 2 正是重复数！',
      },
      constraints: ['1 ≤ n ≤ 10⁵', '禁改数组（禁排序/禁原地标记）', '禁 O(n) 哈希表', '进阶要求 O(n) 时间'],
    },
    derivation: {
      steps: [
        { label: '约束', title: '常规容器全被禁', sub: '禁改数组 + O(1) 空间' },
        { label: '跃迁', title: '数组抽象为隐式图', sub: '边 i → nums[i] 永不越界', accent: 'blue' },
        { label: '等价', title: '重复数 = 环入口', sub: '两不同下标指向同一值 → 必成环', accent: 'red' },
        { label: '求解', title: 'Floyd 两阶段判圈', sub: '同 #142 环形链表 II', accent: 'blue' },
      ],
      bullets: [
        ['因为值域 ', { code: '[1, n]' }, ' 严格落在下标 ', { code: '[0, n]' }, ' 内，且下标 0 永远没有入度（因为值 ≥ 1），从 0 出发沿着 ', { term: '隐式图' }, ' ', { code: 'i -> nums[i]' }, ' 走必定掉进以重复数为入口的环！'],
        ['完全复刻链表 #142 的 ', { term: 'Floyd判圈' }, '：把 ', { code: 'node.next' }, ' 翻译成 ', { code: 'nums[node]' }, ' 即可。'],
      ],
    },
    pitfalls: {
      items: [
        {
          label: '最高频误区',
          title: '第一阶段相遇点不是答案，千万别直接 return！',
          body: [
            '第一阶段快 2 慢 1 只保证在',
            { strong: '环内某处相遇' },
            '。必须进入第二阶段：把 ',
            { code: 'slow' },
            ' 重置回起点 ',
            { code: '0' },
            '，两针',
            { strong: '同速各走 1 步' },
            '，再次相遇的节点才是环入口（即重复数）。',
          ],
          warning: ['第一阶段用 ', { code: 'while (true) { ... if (slow == fast) break; }' }, '（或 ', { code: 'do-while' }, '），不要一上来就写 ', { code: 'while (slow != fast)' }, '——因为初始两者都是 0，根本进不去循环！'],
        },
        {
          label: '跨专题备选',
          title: '若面试官问 O(n log n) 思路：值域二分 + 鸽巢原理',
          body: [
            '对值域 ',
            { code: '[1, n]' },
            ' 做二分，统计数组中 ',
            { code: '<= mid' },
            ' 的个数 ',
            { code: 'cnt' },
            '；若 ',
            { code: 'cnt > mid' },
            ' 说明重复数落在左半值域。本题最推荐的仍是 O(n) 的 Floyd 判圈法。',
          ],
        },
      ],
    },
    dataStructures: {
      methods: [
        {
          method: 'slow = nums[slow]; fast = nums[nums[fast]];',
          structure: '隐式链表映射',
          action: '慢走 1 步 / 快走 2 步',
          complexity: 'O(1)',
          tip: ['把数组下标当指针地址，零额外内存直接跑出链表双指针算法。'],
        },
      ],
    },
    code: {
      approach: '隐式图 + Floyd 快慢指针判圈（O(n) / O(1)，最优）',
      java: `class Solution {
    public int findDuplicate(int[] nums) {
        int slow = 0, fast = 0;

        // 阶段 1：快 2 慢 1 找到环内相遇点（不可写 while(slow != fast)，初始均为 0）
        while (true) {
            slow = nums[slow];
            fast = nums[nums[fast]];
            if (slow == fast) break;
        }

        // 阶段 2：slow 回起点 0，两针同速前进，再次相遇处即环入口（重复数）
        slow = 0;
        while (slow != fast) {
            slow = nums[slow];
            fast = nums[fast];
        }
        return slow;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（两阶段最多各走 O(n) 步）；空间 ',
        { strong: 'O(1)' },
        ' 且全程未修改原数组。',
      ],
    },
  },
];
