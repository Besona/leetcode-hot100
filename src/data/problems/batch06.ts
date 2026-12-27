import { ProblemHandout } from '../../types';

export const BATCH_06_PROBLEMS: ProblemHandout[] = [
  // =========================================================================
  // 15. 动态规划 (9 题，不含已在 problemsPart3.ts 的 #322 零钱兑换)
  // =========================================================================

  // #70 爬楼梯
  {
    id: 70,
    topicId: 15,
    title: '爬楼梯',
    enTitle: 'Climbing Stairs',
    difficulty: '简单',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    tags: ['一维 DP', '滚动变量', '斐波那契'],
    brief: {
      summary: [
        '每次可以爬 1 或 2 个台阶，求爬到第 ',
        { code: 'n' },
        ' 阶楼顶共有多少种不同的方法。',
      ],
      example: {
        input: 'n = 3',
        output: '3',
        note: '有 1+1+1、1+2、2+1 共 3 种走法。',
      },
      constraints: ['1 ≤ n ≤ 45', '答案在 32 位有符号整数范围内'],
    },
    code: {
      approach: '一维 DP + 滚动变量',
      java: `class Solution {
    public int climbStairs(int n) {
        // 1. 拦截前两阶基础情况
        if (n <= 2) return n;

        // 2. 用两个变量滚动维护前两阶的方案数
        int prev2 = 1, prev1 = 2;
        for (int i = 3; i <= n; i++) {
            int cur = prev1 + prev2;
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '；空间 ',
        { strong: 'O(1)' },
        '（仅用三个整型变量滚动）。',
      ],
    },
    walkthrough: [
      [
        '到达第 ',
        { code: 'n' },
        ' 阶的最后一步只有两种来源：从第 ',
        { code: 'n - 1' },
        ' 阶迈 1 步，或者从第 ',
        { code: 'n - 2' },
        ' 阶迈 2 步。因此方法总数满足 ',
        { code: 'dp[i] = dp[i - 1] + dp[i - 2]' },
        '。',
      ],
      [
        '第 1 块先处理 ',
        { code: 'n <= 2' },
        '，1 阶有 1 种、2 阶有 2 种，直接返回 ',
        { code: 'n' },
        '。第 2 块不需要开长度 ',
        { code: 'n + 1' },
        ' 的数组：每次转移只用到前两项，用 ',
        { code: 'prev2' },
        '（对应 ',
        { code: 'dp[i - 2]' },
        '）和 ',
        { code: 'prev1' },
        '（对应 ',
        { code: 'dp[i - 1]' },
        '）交替向后滚动就能把空间压到 O(1)。',
      ],
      [
        '循环有两处容易写滑：终止条件',
        { red: '必须带等号写成 i <= n' },
        '，写 ',
        { code: '< n' },
        ' 会少算最后一步；滚动赋值顺序',
        { red: '必须先 prev2 = prev1，再 prev1 = cur' },
        '，顺序写反会让两个变量都变成 ',
        { code: 'cur' },
        '。',
      ],
    ],
    dataStructures: {
      methods: [
        {
          method: 'int prev2 = 1, prev1 = 2',
          structure: '滚动变量',
          action: 'O(1) 替代长度 n + 1 的 DP 数组',
          complexity: 'O(1)',
          tip: ['当前状态只依赖前固定几项时，都可以用几个变量滚动替换数组。'],
        },
      ],
    },
  },

  // #118 杨辉三角
  {
    id: 118,
    topicId: 15,
    title: '杨辉三角',
    enTitle: "Pascal's Triangle",
    difficulty: '简单',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(n²)',
    tags: ['递推', '二维列表', '动态规划'],
    brief: {
      summary: [
        '给定非负整数 ',
        { code: 'numRows' },
        '，生成杨辉三角的前 ',
        { code: 'numRows' },
        ' 行，每行中间元素等于上一行左右相邻两数之和。',
      ],
      example: {
        input: 'numRows = 5',
        output: '[[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]]',
        note: '第 2 行的 2 来自上一行的 1 + 1，每行首尾固定为 1。',
      },
      constraints: ['1 ≤ numRows ≤ 30', '需返回全部前 numRows 行'],
    },
    code: {
      approach: '逐行递推（复用结果列表）',
      java: `import java.util.*;

class Solution {
    public List<List<Integer>> generate(int numRows) {
        List<List<Integer>> res = new ArrayList<>();

        for (int i = 0; i < numRows; i++) {
            // 1. 构造第 i 行，首尾固定填 1
            List<Integer> row = new ArrayList<>();
            for (int j = 0; j <= i; j++) {
                if (j == 0 || j == i) {
                    row.add(1);
                } else {
                    // 2. 中间元素等于上一行相邻两数之和
                    List<Integer> prev = res.get(i - 1);
                    row.add(prev.get(j - 1) + prev.get(j));
                }
            }
            res.add(row);
        }
        return res;
    }
}`,
      complexityNote: [
        '设行数为 n：时间 ',
        { strong: 'O(n²)' },
        '；空间 ',
        { strong: 'O(n²)' },
        '（仅输出列表本身，额外辅助空间 O(1)）。',
      ],
    },
    walkthrough: [
      [
        '题目要求返回完整的前 ',
        { code: 'numRows' },
        ' 行，结果容器 ',
        { code: 'res' },
        ' 本身已经保存了此前生成的每一行，直接拿它当 DP 表查上一行就行，不用再单开二维数组。',
      ],
      [
        '第 ',
        { code: 'i' },
        ' 行（0 起始）共有 ',
        { code: 'i + 1' },
        ' 个元素，所以第 1 块内层循环条件',
        { red: '必须带等号写成 j <= i' },
        '，漏掉等号会少放每行末尾的 1。用 ',
        { code: 'if (j == 0 || j == i)' },
        ' 统一处理首尾为 1，同时挡住了第 0 行（',
        { code: 'i == 0' },
        '）以及两端访问上一行 ',
        { code: 'j - 1' },
        ' 或 ',
        { code: 'j' },
        ' 的越界风险。',
      ],
      [
        '第 2 块只在 ',
        { code: '0 < j < i' },
        ' 时执行，取出上一行 ',
        { code: 'res.get(i - 1)' },
        '，把下标 ',
        { code: 'j - 1' },
        ' 和 ',
        { code: 'j' },
        ' 两个数相加加入当前行。每行循环结束后别忘了 ',
        { code: 'res.add(row)' },
        '。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'List<List<Integer>> res = new ArrayList<>()',
          structure: 'ArrayList',
          action: '保存所有已生成行并充当递推表',
          complexity: 'O(1)',
          tip: ['通过 ', { code: 'res.get(i - 1).get(j)' }, ' 随机访问上一行元素，均摊 O(1)。'],
        },
      ],
    },
  },

  // #198 打家劫舍
  {
    id: 198,
    topicId: 15,
    title: '打家劫舍',
    enTitle: 'House Robber',
    difficulty: '中等',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    tags: ['一维 DP', '选或不选', '滚动变量'],
    brief: {
      summary: [
        '给定非负整数数组 ',
        { code: 'nums' },
        ' 表示沿街每间房屋的现金金额，不能同时偷窃相邻两间房屋，求一夜能偷到的最高总金额。',
      ],
      example: {
        input: 'nums = [2, 7, 9, 3, 1]',
        output: '12',
        note: '偷下标 0、2、4 的房屋：2 + 9 + 1 = 12。',
      },
      constraints: ['1 ≤ nums.length ≤ 100', '0 ≤ nums[i] ≤ 400'],
    },
    code: {
      approach: '一维 DP + 滚动变量',
      java: `class Solution {
    public int rob(int[] nums) {
        // 1. 拦截只有一间房的情况，避免下面读取 nums[1] 越界
        if (nums.length == 1) return nums[0];

        // 2. 初始化前两间房的最优收益
        int prev2 = nums[0];
        int prev1 = Math.max(nums[0], nums[1]);

        // 3. 逐房在“不偷”与“偷当前房”之间取较大值
        for (int i = 2; i < nums.length; i++) {
            int cur = Math.max(prev1, prev2 + nums[i]);
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '；空间 ',
        { strong: 'O(1)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '定义 ',
        { code: 'dp[i]' },
        ' 为只考虑下标 ',
        { code: '0..i' },
        ' 这些房屋时能偷到的最高金额。走到第 ',
        { code: 'i' },
        ' 间房只有两种选法：不偷这间，收益沿用 ',
        { code: 'dp[i - 1]' },
        '；偷这间，第 ',
        { code: 'i - 1' },
        ' 间必须跳过，收益为 ',
        { code: 'dp[i - 2] + nums[i]' },
        '。两者取大即为状态转移。',
      ],
      [
        '第 1 块先特判 ',
        { code: 'nums.length == 1' },
        '，防止第 2 块访问 ',
        { code: 'nums[1]' },
        ' 越界。第 2 块初始化有一处常见疏漏：',
        { red: 'prev1 必须写成 Math.max(nums[0], nums[1])，不能直接写成 nums[1]' },
        '，因为 ',
        { code: 'dp[1]' },
        ' 表示“前两间房最多能偷多少”，如果第 0 间金额更大，可以只偷第 0 间、跳过第 1 间。',
      ],
      [
        '第 3 块同样因为转移只依赖前两项，用 ',
        { code: 'prev2' },
        ' 和 ',
        { code: 'prev1' },
        ' 滚动替代整个 DP 数组。当 ',
        { code: 'nums.length == 2' },
        ' 时不进循环，直接返回 ',
        { code: 'prev1' },
        ' 也能覆盖。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'Math.max(prev1, prev2 + nums[i])',
          structure: '滚动状态转移',
          action: '二选一决策并滚动更新',
          complexity: 'O(1)',
          tip: ['两间房初始化为 ', { code: 'Math.max(nums[0], nums[1])' }, '，之后每步只看前两项。'],
        },
      ],
    },
  },

  // #279 完全平方数
  {
    id: 279,
    topicId: 15,
    title: '完全平方数',
    enTitle: 'Perfect Squares',
    difficulty: '中等',
    timeComplexity: 'O(n√n)',
    spaceComplexity: 'O(n)',
    tags: ['完全背包', '动态规划'],
    brief: {
      summary: [
        '给定正整数 ',
        { code: 'n' },
        '，求若干个完全平方数（1、4、9、16…）相加等于 ',
        { code: 'n' },
        ' 所需的最少个数。',
      ],
      example: {
        input: 'n = 12',
        output: '3',
        note: '12 = 4 + 4 + 4，比先凑 9 的 9 + 1 + 1 + 1（4 个）更少。',
      },
      constraints: ['1 ≤ n ≤ 10⁴', '同一个完全平方数可重复使用'],
    },
    code: {
      approach: '一维完全背包 DP',
      java: `class Solution {
    public int numSquares(int n) {
        // 1. 初始化 dp 表：最坏全用 1 凑出，数量为 i
        int[] dp = new int[n + 1];
        for (int i = 0; i <= n; i++) {
            dp[i] = i;
        }

        // 2. 枚举目标值 i 与最后一个完全平方数 j * j
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j * j <= i; j++) {
                dp[i] = Math.min(dp[i], dp[i - j * j] + 1);
            }
        }
        return dp[n];
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n√n)' },
        '；空间 ',
        { strong: 'O(n)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '这题和 #322 零钱兑换是同一个 ',
        { term: '完全背包' },
        ' 骨架：目标是凑出容量 ',
        { code: 'n' },
        '，可选的“硬币”是所有不超过当前容量的完全平方数 ',
        { code: 'j * j' },
        '，且可以无限次使用。贪心每次挑最大平方数不对（比如 12 拆成 9+1+1+1 要 4 个，不如 4+4+4 的 3 个），必须按子问题递推。',
      ],
      [
        '定义 ',
        { code: 'dp[i]' },
        ' 为凑出 ',
        { code: 'i' },
        ' 的最少平方数个数。第 1 块把 ',
        { code: 'dp[i]' },
        ' 初始化为 ',
        { code: 'i' },
        '：因为 1 本身就是完全平方数，任何整数最坏都能用 ',
        { code: 'i' },
        ' 个 1 凑成，同时把 ',
        { code: 'dp[0] = 0' },
        ' 顺带设好。切忌',
        { red: '把 dp[1..n] 留在默认初值 0' },
        '，不然 ',
        { code: 'Math.min' },
        ' 会一直把 0 留下来。',
      ],
      [
        '第 2 块外层正序走到 ',
        { code: 'i <= n' },
        '，内层枚举平方根 ',
        { code: 'j' },
        ' 时',
        { red: '条件必须带等号 j * j <= i' },
        '，少写等号会让本身就是平方数的 ',
        { code: 'i' },
        ' 无法从 ',
        { code: 'dp[0] + 1' },
        ' 转移成 1。如果面试官追问更优解，可以补充拉格朗日四平方定理能把答案缩到 1~4，时间做到 O(√n)。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'int[] dp = new int[n + 1]',
          structure: '一维 DP 数组',
          action: '记录 0..n 每个数的最少平方数个数',
          complexity: 'O(n)',
          tip: ['用 ', { code: 'dp[i] = i' }, ' 充当天然上界，省去单独设置不可达哨兵值。'],
        },
        {
          method: 'for (int j = 1; j * j <= i; j++)',
          structure: '平方数枚举',
          action: '动态遍历所有不超过 i 的完全平方数',
          complexity: 'O(√i)',
          tip: ['用 ', { code: 'j * j <= i' }, ' 替代 ', { code: 'Math.sqrt(i)' }, '，避免浮点计算和精度问题。'],
        },
      ],
    },
  },

  // #139 单词拆分
  {
    id: 139,
    topicId: 15,
    title: '单词拆分',
    enTitle: 'Word Break',
    difficulty: '中等',
    timeComplexity: 'O(n² × L)',
    spaceComplexity: 'O(n + m × L)',
    tags: ['完全背包', '动态规划', 'HashSet'],
    brief: {
      summary: [
        '给定字符串 ',
        { code: 's' },
        ' 和单词列表 ',
        { code: 'wordDict' },
        '，判断 ',
        { code: 's' },
        ' 能否由字典中的一个或多个单词拼接而成，字典中的单词可重复使用。',
      ],
      example: {
        input: 's = "applepenapple", wordDict = ["apple", "pen"]',
        output: 'true',
        note: '可拼成 "apple" + "pen" + "apple"，同一个词允许复用。',
      },
      constraints: ['1 ≤ s.length ≤ 300', '1 ≤ wordDict.length ≤ 1000', '单个词长 ≤ 20'],
    },
    code: {
      approach: '一维完全背包 DP + HashSet',
      java: `import java.util.*;

class Solution {
    public boolean wordBreak(String s, List<String> wordDict) {
        // 1. 字典转 HashSet，初始化 dp 表
        Set<String> wordSet = new HashSet<>(wordDict);
        int n = s.length();
        boolean[] dp = new boolean[n + 1];
        dp[0] = true;

        // 2. 枚举前缀长度 i 与切分点 j
        for (int i = 1; i <= n; i++) {
            for (int j = 0; j < i; j++) {
                if (dp[j] && wordSet.contains(s.substring(j, i))) {
                    dp[i] = true;
                    break;
                }
            }
        }
        return dp[n];
    }
}`,
      complexityNote: [
        '设串长为 n、字典词数为 m、最大词长为 L：时间 ',
        { strong: 'O(n² × L)' },
        '（含截取子串与哈希）；空间 ',
        { strong: 'O(n + m × L)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '第 1 块先把 ',
        { code: 'wordDict' },
        ' 倒进 ',
        { term: 'HashSet' },
        '，避免在内层反复对 ',
        { code: 'List' },
        ' 做线性扫描。定义 ',
        { code: 'dp[i]' },
        ' 为 ',
        { code: 's' },
        ' 的前 ',
        { code: 'i' },
        ' 个字符（即 ',
        { code: 's[0..i-1]' },
        '）能否被字典拼出，数组开到 ',
        { code: 'n + 1' },
        '，并把 ',
        { red: 'dp[0] = true' },
        ' 设成空串起点；漏写这句会导致整张表全是 ',
        { code: 'false' },
        '。',
      ],
      [
        '第 2 块属于可行性 ',
        { term: '完全背包' },
        '：外层枚举当前前缀长度 ',
        { code: 'i' },
        '，内层枚举最后一段的切分位置 ',
        { code: 'j' },
        '。只要前 ',
        { code: 'j' },
        ' 个字符可拼（',
        { code: 'dp[j]' },
        ' 为真），并且切下来的尾部子串 ',
        { code: 's.substring(j, i)' },
        ' 在字典里，就说明 ',
        { code: 'dp[i]' },
        ' 成立，立刻 ',
        { code: 'break' },
        ' 跳过多余检查。',
      ],
      [
        '下标边界要和 ',
        { code: 'substring(j, i)' },
        ' 的左闭右开语义严格对齐：',
        { red: '外层必须是 i <= n，内层是 j < i' },
        '，这样切出来恰好是 ',
        { code: 's[j..i-1]' },
        '。另外把 ',
        { code: 'dp[j]' },
        ' 写在 ',
        { code: '&&' },
        ' 左边能借助短路求值少截很多无效子串；若想再提速，还可以预先记下字典最大词长 ',
        { code: 'maxLen' },
        '，把 ',
        { code: 'j' },
        ' 的下界收紧到 ',
        { code: 'Math.max(0, i - maxLen)' },
        '。',
      ],
    ],
    dataStructures: {
      relatedDs: 'map-set',
      methods: [
        {
          method: 'Set<String> wordSet = new HashSet<>(wordDict)',
          structure: 'HashSet',
          action: '把字典 List 转为哈希集合',
          complexity: 'O(m × L)',
          tip: ['后续 ', { code: 'wordSet.contains(...)' }, ' 按子串长度 O(L) 计算哈希并查表，不用逐词比较。'],
        },
        {
          method: 's.substring(j, i)',
          structure: 'String',
          action: '截取区间 [j, i) 子串',
          complexity: 'O(i - j)',
          tip: ['左闭右开，刚好对应 ', { code: 'dp[j]' }, ' 之后到 ', { code: 'dp[i]' }, ' 之间的片段。'],
        },
      ],
    },
  },

  // #300 最长递增子序列
  {
    id: 300,
    topicId: 15,
    title: '最长递增子序列',
    enTitle: 'Longest Increasing Subsequence',
    difficulty: '中等',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(n)',
    tags: ['子序列 DP', '以 i 结尾', '贪心二分'],
    brief: {
      summary: [
        '给定整数数组 ',
        { code: 'nums' },
        '，求其中最长严格递增子序列（不要求连续，保持原相对顺序）的长度。',
      ],
      example: {
        input: 'nums = [10, 9, 2, 5, 3, 7, 101, 18]',
        output: '4',
        note: '最长严格递增子序列为 [2, 3, 7, 101]，长度为 4。',
      },
      constraints: ['1 ≤ nums.length ≤ 2500', '-10⁴ ≤ nums[i] ≤ 10⁴', '要求严格递增（相等不算）'],
    },
    code: {
      approach: '一维子序列 DP（定义以 nums[i] 结尾）',
      java: `class Solution {
    public int lengthOfLIS(int[] nums) {
        int n = nums.length;
        int[] dp = new int[n];
        int maxAns = 1;

        for (int i = 0; i < n; i++) {
            // 1. 只包含 nums[i] 自身时长度为 1
            dp[i] = 1;

            // 2. 枚举前面的合法前驱，尝试把 nums[i] 接在后面
            for (int j = 0; j < i; j++) {
                if (nums[j] < nums[i]) {
                    dp[i] = Math.max(dp[i], dp[j] + 1);
                }
            }

            // 3. 用全局最大值记录所有结尾中的最优长度
            maxAns = Math.max(maxAns, dp[i]);
        }
        return maxAns;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n²)' },
        '；空间 ',
        { strong: 'O(n)' },
        '（进阶用贪心 + 二分可做到 O(n log n)）。',
      ],
    },
    walkthrough: [
      [
        '子序列不要求连续，不能只看相邻元素，必须定义 ',
        { code: 'dp[i]' },
        ' 为',
        { strong: '以 nums[i] 结尾' },
        '的最长严格递增子序列长度。第 1 块先把 ',
        { code: 'dp[i]' },
        ' 设为 1，表示任何元素单独拿出来都是长度为 1 的递增子序列。',
      ],
      [
        '第 2 块遍历 ',
        { code: 'i' },
        ' 之前的所有下标 ',
        { code: 'j' },
        '：只要 ',
        { red: 'nums[j] < nums[i]（严格小于，不能带等号）' },
        '，就可以把 ',
        { code: 'nums[i]' },
        ' 接在以 ',
        { code: 'nums[j]' },
        ' 结尾的子序列后面，尝试用 ',
        { code: 'dp[j] + 1' },
        ' 刷新 ',
        { code: 'dp[i]' },
        '。',
      ],
      [
        '第 3 块是最容易栽跟头的收尾：',
        { red: '必须返回全局最大值 maxAns，不能返回 dp[n - 1]' },
        '。因为 ',
        { code: 'dp[n - 1]' },
        ' 只代表强制以最后一个元素结尾的长度，遇到像 ',
        { code: '[2, 5, 3, 7, 101, 1]' },
        ' 这样末尾突然掉下去的数组，',
        { code: 'dp[n - 1]' },
        ' 是 1，真正答案 4 藏在前面。如果面试官追问 O(n log n) 进阶解法，说明“维护递增数组 ',
        { code: 'tails[k]' },
        ' 记录长度为 k + 1 的最小末尾值，遍历每个数用 ',
        { term: 'lowerBound' },
        ' 替换首个 >= num 的位置或追加到末尾，最终长度即为答案”。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'int[] dp = new int[n]',
          structure: '一维 DP 数组',
          action: '存以各下标结尾的最长递增长度',
          complexity: 'O(n)',
          tip: ['每个位置都需初始化为 1，最终对整张表取最大值。'],
        },
      ],
    },
  },

  // #152 乘积最大子数组
  {
    id: 152,
    topicId: 15,
    title: '乘积最大子数组',
    enTitle: 'Maximum Product Subarray',
    difficulty: '中等',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    tags: ['状态维护', '正负翻转', '滚动变量'],
    brief: {
      summary: [
        '给定整数数组 ',
        { code: 'nums' },
        '（含正数、负数和 0），找出乘积最大的非空连续子数组并返回该乘积。',
      ],
      example: {
        input: 'nums = [2, 3, -2, 4]',
        output: '6',
        note: '连续子数组 [2, 3] 乘积为 6；不能跳过 -2 去乘 4。',
      },
      constraints: ['1 ≤ nums.length ≤ 2×10⁴', '-10 ≤ nums[i] ≤ 10', '结果保证在 32 位整数内'],
    },
    code: {
      approach: '双状态滚动 DP（遇负交换最大与最小）',
      java: `class Solution {
    public int maxProduct(int[] nums) {
        // 1. 三个状态全用首元素初始化，兼容单元素负数
        int curMax = nums[0];
        int curMin = nums[0];
        int ans = nums[0];

        // 2. 遍历数组，遇负数先互换最大与最小状态再相乘
        for (int i = 1; i < nums.length; i++) {
            int x = nums[i];
            if (x < 0) {
                int tmp = curMax;
                curMax = curMin;
                curMin = tmp;
            }
            curMax = Math.max(x, curMax * x);
            curMin = Math.min(x, curMin * x);
            ans = Math.max(ans, curMax);
        }
        return ans;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '；空间 ',
        { strong: 'O(1)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '这题和 #53 最大子数组和最大的区别在于负号会反转大小关系：一个绝对值很大的负数（当前最小值）再乘一个负数，立刻会变成新的最大值。所以不能只留一个最大状态，必须同时维护以当前位置结尾的最大乘积 ',
        { code: 'curMax' },
        ' 和最小乘积 ',
        { code: 'curMin' },
        '。',
      ],
      [
        '第 1 块',
        { red: '必须把 curMax、curMin、ans 全部初始化为 nums[0]，不能设为 0 或 1' },
        '，否则遇到单元素负数数组 ',
        { code: '[-2]' },
        ' 时 ',
        { code: 'ans' },
        ' 会错误地返回 0，或者全负数组里把初值 1 混进乘积。循环从 ',
        { code: 'i = 1' },
        ' 开始。',
      ],
      [
        '第 2 块在相乘前先判 ',
        { red: 'if (x < 0) 交换 curMax 和 curMin' },
        '：负数会把原来的最小变成最大、最大变成最小，先换完之后就能用同一套公式更新，也避免直接改写 ',
        { code: 'curMax' },
        ' 后污染同一轮里 ',
        { code: 'curMin' },
        ' 的计算。更新时把 ',
        { code: 'x' },
        ' 本身也放进 ',
        { code: 'Math.max / Math.min' },
        ' 里，既表示“从当前位置重新开一段”，也自然兜住了遇到 0 后状态归零重启的情况。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'int curMax = nums[0], curMin = nums[0], ans = nums[0]',
          structure: '双状态滚动变量',
          action: '同步跟踪结尾最大积与最小积',
          complexity: 'O(1)',
          tip: ['遇负数先交换再乘，等价于在三个候选值中同时求极值，且少写临时保存变量。'],
        },
      ],
    },
  },

  // #416 分割等和子集
  {
    id: 416,
    topicId: 15,
    title: '分割等和子集',
    enTitle: 'Partition Equal Subset Sum',
    difficulty: '中等',
    timeComplexity: 'O(n × target)',
    spaceComplexity: 'O(target)',
    tags: ['0-1 背包', '动态规划', '倒序遍历'],
    brief: {
      summary: [
        '给定只含正整数的非空数组 ',
        { code: 'nums' },
        '，判断是否能将其拆成两个元素和相等的子集。',
      ],
      example: {
        input: 'nums = [1, 5, 11, 5]',
        output: 'true',
        note: '总和 22，可拆成 [1, 5, 5] 与 [11]，两段和均为 11。',
      },
      constraints: ['1 ≤ nums.length ≤ 200', '1 ≤ nums[i] ≤ 100', '每个元素只能用一次'],
    },
    code: {
      approach: '一维 0-1 背包 DP（倒序遍历容量）',
      java: `class Solution {
    public boolean canPartition(int[] nums) {
        // 1. 计算总和，奇数不可能等分
        int sum = 0;
        for (int num : nums) sum += num;
        if (sum % 2 != 0) return false;

        int target = sum / 2;
        boolean[] dp = new boolean[target + 1];
        dp[0] = true;

        // 2. 0-1 背包：外层枚举数字，内层倒序遍历容量
        for (int num : nums) {
            for (int j = target; j >= num; j--) {
                dp[j] = dp[j] || dp[j - num];
            }
        }
        return dp[target];
    }
}`,
      complexityNote: [
        '设数组长为 n、目标和 target = sum / 2：时间 ',
        { strong: 'O(n × target)' },
        '；空间 ',
        { strong: 'O(target)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '分成两个等和子集，等价于从数组里挑出若干数，使它们的和恰好等于总和的一半 ',
        { code: 'target = sum / 2' },
        '。第 1 块先求和，总和是奇数直接返回 ',
        { code: 'false' },
        '；然后开布尔数组 ',
        { code: 'dp[target + 1]' },
        '，',
        { code: 'dp[j]' },
        ' 表示能否从已看过的数中凑出和 ',
        { code: 'j' },
        '，并把 ',
        { red: 'dp[0] = true' },
        ' 设为起点（一个都不选时和为 0）。',
      ],
      [
        '第 2 块外层遍历每个数字 ',
        { code: 'num' },
        '，内层检查容量 ',
        { code: 'j' },
        '：不选 ',
        { code: 'num' },
        ' 看旧的 ',
        { code: 'dp[j]' },
        '，选 ',
        { code: 'num' },
        ' 看 ',
        { code: 'dp[j - num]' },
        '，两者任一为真即更新为 ',
        { code: 'true' },
        '。',
      ],
      [
        '整段代码最关键的细节在内层循环方向：',
        { red: '必须从 target 倒序走到 j >= num，绝对不能正序遍历' },
        '。每个数字只能选一次，属于 0-1 背包；如果写成正序，本轮刚被 ',
        { code: 'num' },
        ' 改写成 ',
        { code: 'true' },
        ' 的 ',
        { code: 'dp[j - num]' },
        ' 会立刻又用来更新后面的 ',
        { code: 'dp[j]' },
        '，把同一个数字重复装多次（错写成 ',
        { term: '完全背包' },
        '）。倒序能保证读取 ',
        { code: 'dp[j - num]' },
        ' 时它仍是上一轮还没放入当前 ',
        { code: 'num' },
        ' 的状态。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'for (int j = target; j >= num; j--)',
          structure: '0-1 背包一维滚动',
          action: '倒序更新防止同一元素重复使用',
          complexity: 'O(target)',
          tip: ['把条件写为 ', { code: 'j >= num' }, '，顺便防止 ', { code: 'j - num < 0' }, ' 越界，也自动跳过大于 target 的数。'],
        },
      ],
    },
  },

  // #32 最长有效括号
  {
    id: 32,
    topicId: 15,
    title: '最长有效括号',
    enTitle: 'Longest Valid Parentheses',
    difficulty: '困难',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    tags: ['一维 DP', '括号匹配', '子串'],
    brief: {
      summary: [
        '给定只含 ',
        { code: '(' },
        ' 和 ',
        { code: ')' },
        ' 的字符串 ',
        { code: 's' },
        '，找出格式正确且连续的最长有效括号子串的长度。',
      ],
      example: {
        input: 's = ")()())"',
        output: '4',
        note: '最长连续有效括号子串是 "()()"，长度为 4。',
      },
      constraints: ['0 ≤ s.length ≤ 3×10⁴（可能为空串）', '要求连续子串'],
    },
    code: {
      approach: '一维 DP（定义以 s[i] 结尾的最长有效长度）',
      java: `class Solution {
    public int longestValidParentheses(String s) {
        int n = s.length();
        int[] dp = new int[n];
        int maxAns = 0;

        for (int i = 1; i < n; i++) {
            if (s.charAt(i) == ')') {
                // 1. 形如 "...()"，直接配对并接上前段有效长度
                if (s.charAt(i - 1) == '(') {
                    dp[i] = (i >= 2 ? dp[i - 2] : 0) + 2;
                } else {
                    // 2. 形如 "...))"，跳过内层有效段找待匹配的 '('
                    int prev = i - dp[i - 1] - 1;
                    if (prev >= 0 && s.charAt(prev) == '(') {
                        dp[i] = dp[i - 1] + 2 + (prev >= 1 ? dp[prev - 1] : 0);
                    }
                }
                maxAns = Math.max(maxAns, dp[i]);
            }
        }
        return maxAns;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '；空间 ',
        { strong: 'O(n)' },
        '（若需 O(1) 空间可用左右双向计数扫描）。',
      ],
    },
    walkthrough: [
      [
        '定义 ',
        { code: 'dp[i]' },
        ' 为以 ',
        { code: 's.charAt(i)' },
        ' 结尾的最长有效括号长度。有效括号不可能以 ',
        { code: '(' },
        ' 结尾，所以左括号位置保持 0，外层只从 ',
        { code: 'i = 1' },
        ' 起处理右括号 ',
        { code: ')' },
        '（也自动兼容空串和单字符）。',
      ],
      [
        '遇到 ',
        { code: ')' },
        ' 分两种结构。第 1 块前一个字符就是 ',
        { code: '(' },
        '（形如 ',
        { code: '...()' },
        '）：这对括号占长度 2，再接上紧挨它前面的 ',
        { code: 'dp[i - 2]' },
        '（注意 ',
        { code: 'i >= 2' },
        ' 防越界）。',
      ],
      [
        '第 2 块前一个字符还是 ',
        { code: ')' },
        '（形如 ',
        { code: '...))' },
        '）：先跳过以 ',
        { code: 'i - 1' },
        ' 结尾的那整段有效括号 ',
        { code: 'dp[i - 1]' },
        '，定位到它前面紧邻的字符下标 ',
        { code: 'prev = i - dp[i - 1] - 1' },
        '。只有 ',
        { code: 'prev >= 0 && s.charAt(prev) == \'(\'' },
        ' 时才配对成功；此时',
        { red: '千万别漏加 prev - 1 处更前面的有效段 dp[prev - 1]' },
        '，比如 ',
        { code: '"()(())"' },
        ' 走到最后一位时，必须把开头的 ',
        { code: '"()"' },
        ' 拼进来才能得到 6。',
      ],
      [
        '收尾和 #300 一样：',
        { red: '必须维护并返回全局最大 maxAns，不能返回 dp[n - 1]' },
        '（例如 ',
        { code: '")()())"' },
        ' 末尾的 ',
        { code: 'dp[5]' },
        ' 是 0，答案 4 在 ',
        { code: 'dp[4]' },
        '）。若觉得状态转移下标容易绕晕，面试时也可以换用 ',
        { term: 'ArrayDeque' },
        ' 栈存下标、先压入哨兵 ',
        { code: '-1' },
        ' 的写法，时间空间同为 O(n)。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'int prev = i - dp[i - 1] - 1',
          structure: '下标定位变量',
          action: '跳过内层有效段找到待配对左括号位置',
          complexity: 'O(1)',
          tip: ['把下标抽成局部变量 ', { code: 'prev' }, '，既避免重复写长表达式，也方便校验 ', { code: 'prev >= 0' }, ' 和 ', { code: 'prev >= 1' }, '。'],
        },
      ],
    },
  },

  // =========================================================================
  // 16. 多维动态规划 (4 题，不含已在 problemsPart3.ts 的 #72 编辑距离)
  // =========================================================================

  // #62 不同路径
  {
    id: 62,
    topicId: 16,
    title: '不同路径',
    enTitle: 'Unique Paths',
    difficulty: '中等',
    timeComplexity: 'O(mn)',
    spaceComplexity: 'O(n)',
    tags: ['网格 DP', '滚动数组', '路径计数'],
    brief: {
      summary: [
        '机器人位于 ',
        { code: 'm × n' },
        ' 网格左上角，每次只能向下或向右走一步，求走到右下角共有多少条不同路径。',
      ],
      example: {
        input: 'm = 3, n = 7',
        output: '28',
        note: '每个格子的路径数等于上方格子与左方格子路径数之和。',
      },
      constraints: ['1 ≤ m, n ≤ 100', '答案不超过 2×10⁹'],
    },
    code: {
      approach: '网格 DP + 一维滚动数组',
      java: `import java.util.Arrays;

class Solution {
    public int uniquePaths(int m, int n) {
        // 1. 初始化首行：只能一直向右走，每格路径数为 1
        int[] dp = new int[n];
        Arrays.fill(dp, 1);

        // 2. 逐行滚动更新：dp[j] 旧值代表上方，dp[j - 1] 新值代表左方
        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                dp[j] += dp[j - 1];
            }
        }
        return dp[n - 1];
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(m × n)' },
        '；空间 ',
        { strong: 'O(n)' },
        '（若用组合数边乘边除可做到 O(min(m, n)) 时间、O(1) 空间）。',
      ],
    },
    walkthrough: [
      [
        '二维视角下，到达 ',
        { code: '(i, j)' },
        ' 只能从上方 ',
        { code: '(i - 1, j)' },
        ' 或左方 ',
        { code: '(i, j - 1)' },
        ' 过来，转移式是 ',
        { code: 'dp[i][j] = dp[i - 1][j] + dp[i][j - 1]' },
        '，第一行和第一列全为 1。',
      ],
      [
        '因为算当前行只依赖上一行同列和当前行左侧，代码直接压成长度 ',
        { code: 'n' },
        ' 的一维数组。第 1 块把全行填成 1 当作第 0 行；之后每换行时第 0 列永远只有“一路向下”这 1 种走法，所以 ',
        { code: 'dp[0]' },
        ' 全程保持 1 不用动，第 2 块两层循环都从 1 开始即可。',
      ],
      [
        '第 2 块的 ',
        { code: 'dp[j] += dp[j - 1]' },
        ' 成立全靠遍历顺序：',
        { red: '内层 j 必须从左到右正序遍历' },
        '，这样算 ',
        { code: 'dp[j]' },
        ' 时，右边还没被覆写的 ',
        { code: 'dp[j]' },
        ' 是上一行（上方），而 ',
        { code: 'dp[j - 1]' },
        ' 已经更新成当前行（左方）。如果面试官追问更优解，总步数是 ',
        { code: 'm + n - 2' },
        ' 中选 ',
        { code: 'm - 1' },
        ' 步向下，可用 ',
        { code: 'long' },
        ' 边乘边除算组合数。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'Arrays.fill(dp, 1)',
          structure: 'Arrays',
          action: '初始化首行路径数全为 1',
          complexity: 'O(n)',
          tip: ['当 ', { code: 'm == 1' }, ' 或 ', { code: 'n == 1' }, ' 时不进内层循环，直接返回 1。'],
        },
      ],
    },
  },

  // #64 最小路径和
  {
    id: 64,
    topicId: 16,
    title: '最小路径和',
    enTitle: 'Minimum Path Sum',
    difficulty: '中等',
    timeComplexity: 'O(mn)',
    spaceComplexity: 'O(n)',
    tags: ['网格 DP', '滚动数组', '最值'],
    brief: {
      summary: [
        '给定非负整数 ',
        { code: 'm × n' },
        ' 网格 ',
        { code: 'grid' },
        '，每次只能向下或向右走一步，求从左上角到右下角的最小路径数字总和。',
      ],
      example: {
        input: 'grid = [[1,3,1],[1,5,1],[4,2,1]]',
        output: '7',
        note: '路径 1 → 3 → 1 → 1 → 1 总和最小，为 7。',
      },
      constraints: ['1 ≤ m, n ≤ 200', '0 ≤ grid[i][j] ≤ 100'],
    },
    code: {
      approach: '网格 DP + 一维滚动数组',
      java: `class Solution {
    public int minPathSum(int[][] grid) {
        int m = grid.length, n = grid[0].length;
        int[] dp = new int[n];

        // 1. 初始化首行：只能一路向右累加
        dp[0] = grid[0][0];
        for (int j = 1; j < n; j++) {
            dp[j] = dp[j - 1] + grid[0][j];
        }

        // 2. 逐行滚动更新：先累加首列，再取上方与左方较小值
        for (int i = 1; i < m; i++) {
            dp[0] += grid[i][0];
            for (int j = 1; j < n; j++) {
                dp[j] = Math.min(dp[j], dp[j - 1]) + grid[i][j];
            }
        }
        return dp[n - 1];
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(m × n)' },
        '；空间 ',
        { strong: 'O(n)' },
        '（若允许修改原网格也可原地做 O(1) 空间）。',
      ],
    },
    walkthrough: [
      [
        '和 #62 不同路径同属网格 DP，只是把“路径数相加”换成了“取上方和左方的较小和再加上当前格子的值”：',
        { code: 'dp[i][j] = min(dp[i - 1][j], dp[i][j - 1]) + grid[i][j]' },
        '。同样只依赖上一行同列与当前行左侧，压成一维数组 ',
        { code: 'dp[n]' },
        ' 即可。',
      ],
      [
        '第 1 块先算第 0 行的前缀累加和，因为第一行只能从左往右走。注意',
        { red: '先赋值 dp[0] = grid[0][0]，再从 j = 1 开始累加' },
        '，单行单列矩阵也能直接返回正确值。',
      ],
      [
        '第 2 块是最容易和 #62 混着写错的地方：#62 的第一列恒为 1 不用改，而本题每切到新的一行，',
        { red: '进入内层前必须先执行 dp[0] += grid[i][0]' },
        '，表示第一列只能从正上方走下来累加。随后内层从 ',
        { code: 'j = 1' },
        ' 正序扫描，未覆盖的 ',
        { code: 'dp[j]' },
        ' 是上方、刚算好的 ',
        { code: 'dp[j - 1]' },
        ' 是左方，取小加上 ',
        { code: 'grid[i][j]' },
        ' 即可。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'dp[j] = Math.min(dp[j], dp[j - 1]) + grid[i][j]',
          structure: '一维滚动数组',
          action: '原地融合上一行同列与当前行左列',
          complexity: 'O(1)',
          tip: ['正序遍历 ', { code: 'j' }, ' 是原地覆盖能同时保留“上”与“左”的前提。'],
        },
      ],
    },
  },

  // #5 最长回文子串
  {
    id: 5,
    topicId: 16,
    title: '最长回文子串',
    enTitle: 'Longest Palindromic Substring',
    difficulty: '中等',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(1)',
    tags: ['中心扩展', '字符串', '双指针'],
    brief: {
      summary: [
        '给定字符串 ',
        { code: 's' },
        '，找出其中最长的回文连续子串（正读反读相同）。',
      ],
      example: {
        input: 's = "babad"',
        output: '"bab"',
        note: '"aba" 长度同样为 3，也符合题意。',
      },
      constraints: ['1 ≤ s.length ≤ 1000', '仅含数字和英文字母', '多个最长答案返回任意一个'],
    },
    code: {
      approach: '中心扩展法（枚举奇偶中心，O(1) 空间）',
      java: `class Solution {
    public String longestPalindrome(String s) {
        int n = s.length();
        if (n < 2) return s;

        int start = 0, maxLen = 1;
        // 1. 枚举每个位置的奇、偶两种回文中心
        for (int i = 0; i < n; i++) {
            int len1 = expand(s, i, i);
            int len2 = expand(s, i, i + 1);
            int len = Math.max(len1, len2);
            if (len > maxLen) {
                maxLen = len;
                start = i - (len - 1) / 2;
            }
        }
        return s.substring(start, start + maxLen);
    }

    // 2. 从中心向两侧对称扩展，返回最大回文长度
    private int expand(String s, int left, int right) {
        while (left >= 0 && right < s.length() && s.charAt(left) == s.charAt(right)) {
            left--;
            right++;
        }
        return right - left - 1;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n²)' },
        '（共 2n - 1 个中心，每个最多扩展 O(n)）；空间 ',
        { strong: 'O(1)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '这题虽然常放在多维 DP 专题里，但二维区间 DP（',
        { code: 'dp[i][j] = (s[i] == s[j]) && dp[i + 1][j - 1]' },
        '，需要按长度由短到长填表）空间要 O(n²)，而中心扩展法同样 O(n²) 时间却只要 O(1) 空间，代码也更短，面试更推荐优先写中心扩展。',
      ],
      [
        '第 1 块遍历每个下标 ',
        { code: 'i' },
        '，',
        { red: '必须同时试奇中心 (i, i) 和偶中心 (i, i + 1)' },
        '：前者对应 ',
        { code: '"bab"' },
        ' 这类单字符中心，后者对应 ',
        { code: '"bb"' },
        ' 这类双字符缝隙中心（当 ',
        { code: 'i == n - 1' },
        ' 时 ',
        { code: 'right == n' },
        '，第 2 块直接不进循环返回 0，不会越界）。',
      ],
      [
        '两处下标公式最容易算偏：一是第 2 块 ',
        { code: 'while' },
        ' 退出时 ',
        { code: 'left' },
        ' 和 ',
        { code: 'right' },
        ' 各自多往外走了一步，实际有效闭区间是 ',
        { code: '[left + 1, right - 1]' },
        '，长度是 ',
        { red: 'right - left - 1' },
        ' 而不是 ',
        { code: 'right - left + 1' },
        '；二是第 1 块反推起点用 ',
        { red: 'start = i - (len - 1) / 2' },
        '，用 ',
        { code: 'len - 1' },
        ' 再整除 2 可以同时适配奇数长度（如 i=1, len=3 → 0）和偶数长度（如 i=1, len=2 → 1）。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 's.substring(start, start + maxLen)',
          structure: 'String',
          action: '只在结束时截取一次结果子串',
          complexity: 'O(maxLen)',
          tip: ['循环中只记 ', { code: 'start' }, ' 和 ', { code: 'maxLen' }, '，避免每次更新都反复 ', { code: 'substring' }, ' 产生大量临时字符串。'],
        },
      ],
    },
  },

  // #1143 最长公共子序列
  {
    id: 1143,
    topicId: 16,
    title: '最长公共子序列',
    enTitle: 'Longest Common Subsequence',
    difficulty: '中等',
    timeComplexity: 'O(mn)',
    spaceComplexity: 'O(mn)',
    tags: ['双串 DP', '字符串', '子序列'],
    brief: {
      summary: [
        '给定两个字符串 ',
        { code: 'text1' },
        ' 和 ',
        { code: 'text2' },
        '，返回它们最长公共子序列（可删除字符但不改变相对顺序）的长度，不存在返回 0。',
      ],
      example: {
        input: 'text1 = "abcde", text2 = "ace"',
        output: '3',
        note: '最长公共子序列是 "ace"，长度为 3。',
      },
      constraints: ['1 ≤ text1.length, text2.length ≤ 1000', '仅含小写英文字母'],
    },
    code: {
      approach: '二维双串 DP',
      java: `class Solution {
    public int longestCommonSubsequence(String text1, String text2) {
        int m = text1.length(), n = text2.length();
        // 1. 多开第 0 行列留给空串，Java 默认全为 0
        int[][] dp = new int[m + 1][n + 1];

        // 2. 逐格比对：字符相等接左上加 1，不等取上左较大值
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (text1.charAt(i - 1) == text2.charAt(j - 1)) {
                    dp[i][j] = dp[i - 1][j - 1] + 1;
                } else {
                    dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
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
        '（进阶可用滚动数组压至 O(min(m, n))）。',
      ],
    },
    walkthrough: [
      [
        '这是标准的 ',
        { term: '双串DP' },
        '：定义 ',
        { code: 'dp[i][j]' },
        ' 为 ',
        { code: 'text1' },
        ' 前 ',
        { code: 'i' },
        ' 个字符与 ',
        { code: 'text2' },
        ' 前 ',
        { code: 'j' },
        ' 个字符的最长公共子序列长度。第 1 块开 ',
        { code: '(m + 1) × (n + 1)' },
        ' 的表，把第 0 行和第 0 列留给空串（空串和任何串的公共子序列长度都是 0，Java 数组默认全 0 不用手动初始化）。',
      ],
      [
        '第 2 块两层循环都必须带等号走到 ',
        { code: 'i <= m' },
        ' 和 ',
        { code: 'j <= n' },
        '，同时因为多留了一层空串边界，读取原串字符时',
        { red: '下标必须减 1 写成 text1.charAt(i - 1) == text2.charAt(j - 1)' },
        '，写错成 ',
        { code: 'i / j' },
        ' 会直接越界。',
      ],
      [
        '两字符相等时，它们一定可以配对并接在前缀公共子序列后面，取左上角 ',
        { code: 'dp[i - 1][j - 1] + 1' },
        '；不等时说明这两个字符不能同时选，只能丢掉其中一个，取 ',
        { code: 'Math.max(dp[i - 1][j], dp[i][j - 1])' },
        '。注意区分“公共子序列”和“公共子串”：',
        { red: '子序列不要求连续，不等时取上左最大值，不要归零' },
        '。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'int[][] dp = new int[m + 1][n + 1]',
          structure: '二维 DP 表',
          action: '预留空串第 0 行列省去边界特判',
          complexity: 'O(mn)',
          tip: ['和 #72 编辑距离同构，区别在于本题空串边界全是 0，#72 空串边界需初始化为 i 和 j。'],
        },
      ],
    },
  },

  // =========================================================================
  // 17. 技巧 (4 题，不含已在 problemsPart3.ts 的 #287 寻找重复数)
  // =========================================================================

  // #136 只出现一次的数字
  {
    id: 136,
    topicId: 17,
    title: '只出现一次的数字',
    enTitle: 'Single Number',
    difficulty: '简单',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    tags: ['位运算', '异或'],
    brief: {
      summary: [
        '给定非空整数数组 ',
        { code: 'nums' },
        '，除一个元素只出现一次外其余每个元素均出现两次，在线性时间和 O(1) 额外空间内找出那个唯一元素。',
      ],
      example: {
        input: 'nums = [4, 1, 2, 1, 2]',
        output: '4',
        note: '4 ^ (1 ^ 1) ^ (2 ^ 2) = 4 ^ 0 ^ 0 = 4。',
      },
      constraints: ['1 ≤ nums.length ≤ 3×10⁴', '要求 O(n) 时间与 O(1) 空间'],
    },
    code: {
      approach: '位运算（全员异或抵消）',
      java: `class Solution {
    public int singleNumber(int[] nums) {
        // 1. 初始值取 0，满足 0 ^ x = x
        int single = 0;

        // 2. 全员异或，成对出现的数两两归零
        for (int num : nums) {
            single ^= num;
        }
        return single;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '；空间 ',
        { strong: 'O(1)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '用哈希表计数或排序都会违反 O(1) 空间或 O(n) 时间的限制。这题利用异或运算 ',
        { code: '^' },
        ' 的三条性质：',
        { code: 'a ^ 0 = a' },
        '、',
        { code: 'a ^ a = 0' },
        '，以及交换律和结合律。',
      ],
      [
        '第 1 块把累加变量 ',
        { code: 'single' },
        ' 初始化为 ',
        { red: '0（不能初始化为 1）' },
        '，因为 0 是异或的单位元。第 2 块把数组所有元素依次异或进去：由于满足交换结合律，出现两次的相同元素无论隔多远都会两两抵消成 0，最后剩下的就是那个只出现一次的数。',
      ],
      [
        '留意这一技巧的适用边界：',
        { red: '只有其余元素都出现偶数次（本题为两次）时才能直接全员异或' },
        '；如果面试官改成“其余元素都出现三次”，就不能再靠 ',
        { code: 'a ^ a = 0' },
        '，需要按 32 个二进制位逐位统计 1 的个数再对 3 取模。',
      ],
    ],
    dataStructures: {
      methods: [
        {
          method: 'single ^= num',
          structure: '位运算',
          action: '按位异或抵消成对元素',
          complexity: 'O(1)',
          tip: ['负数在补码下同样满足 ', { code: 'a ^ a = 0' }, ' 和 ', { code: 'a ^ 0 = a' }, '，无需对负值做额外处理。'],
        },
      ],
    },
  },

  // #169 多数元素
  {
    id: 169,
    topicId: 17,
    title: '多数元素',
    enTitle: 'Majority Element',
    difficulty: '简单',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    tags: ['摩尔投票', 'O(1) 空间'],
    brief: {
      summary: [
        '给定长度为 ',
        { code: 'n' },
        ' 的数组 ',
        { code: 'nums' },
        '，找出出现次数严格大于 ',
        { code: '⌊n / 2⌋' },
        ' 的多数元素（题目保证一定存在），要求 O(n) 时间与 O(1) 空间。',
      ],
      example: {
        input: 'nums = [2, 2, 1, 1, 1, 2, 2]',
        output: '2',
        note: '长度 7，2 出现 4 次 > 3，不同元素一换一抵消后最终留下 2。',
      },
      constraints: ['1 ≤ n ≤ 5×10⁴', '保证存在多数元素', '进阶要求 O(n) 时间、O(1) 空间'],
    },
    code: {
      approach: 'Boyer-Moore 摩尔投票算法',
      java: `class Solution {
    public int majorityElement(int[] nums) {
        int candidate = 0;
        int count = 0;

        for (int num : nums) {
            // 1. 当前净票数归零，换新候选人
            if (count == 0) {
                candidate = num;
            }
            // 2. 与候选人相同加 1 票，不同则一换一抵消 1 票
            count += (num == candidate) ? 1 : -1;
        }
        return candidate;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '；空间 ',
        { strong: 'O(1)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '哈希表计频次要 O(n) 空间，排序取 ',
        { code: 'nums[n / 2]' },
        ' 要 O(n log n) 时间。摩尔投票利用“多数元素个数比其他所有元素加起来还多”这一条件：把不同元素两两抵消掉，多数元素最后一定会有剩余。',
      ],
      [
        '第 1 块当 ',
        { code: 'count == 0' },
        ' 时说明前面看过的元素已经完全两两抵消，把当前 ',
        { code: 'num' },
        ' 设为新候选人 ',
        { code: 'candidate' },
        '；紧接着第 2 块判断相等就会把 ',
        { code: 'count' },
        ' 加成 1。写法上',
        { red: '先判 count == 0 换人，再统一执行 count += ...' },
        '，比在减到 0 时立刻换人并置 1 更不容易把刚抵消掉的那一票多算一次。',
      ],
      [
        '注意使用前提：',
        { red: '摩尔投票只能保证“如果存在多数元素，留到最后的候选人一定是它”' },
        '。本题明确保证多数元素存在，所以可以直接返回 ',
        { code: 'candidate' },
        '；如果面试官去掉这个保证，必须在循环结束后再扫一遍数组统计 ',
        { code: 'candidate' },
        ' 的真实出现次数，确认是否大于 ',
        { code: 'nums.length / 2' },
        '。',
      ],
    ],
    dataStructures: {
      methods: [
        {
          method: 'int candidate = 0, count = 0',
          structure: '投票状态变量',
          action: '线性扫描完成不同元素两两抵消',
          complexity: 'O(1)',
          tip: ['两行逻辑同时覆盖首个元素初始化和中途票数归零换人。'],
        },
      ],
    },
  },

  // #75 颜色分类
  {
    id: 75,
    topicId: 17,
    title: '颜色分类',
    enTitle: 'Sort Colors',
    difficulty: '中等',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    tags: ['荷兰国旗', '三指针', '原地分区'],
    brief: {
      summary: [
        '给定只含 ',
        { code: '0' },
        '、',
        { code: '1' },
        '、',
        { code: '2' },
        ' 的数组 ',
        { code: 'nums' },
        '，不使用内置排序函数，原地排成所有 0 在前、1 在中、2 在后的顺序。',
      ],
      example: {
        input: 'nums = [2, 0, 2, 1, 1, 0]',
        output: '[0, 0, 1, 1, 2, 2]',
        note: '一趟扫描把 0 换到左区、2 换到右区，1 自然留在中间。',
      },
      constraints: ['1 ≤ n ≤ 300', '禁用库内置排序', '进阶要求一趟扫描 + O(1) 空间'],
    },
    code: {
      approach: '荷兰国旗三指针（一趟原地分区）',
      java: `class Solution {
    public void sortColors(int[] nums) {
        int left = 0, right = nums.length - 1;
        int i = 0;

        // 1. 维护 [0, left) 全 0、(right, n - 1] 全 2、[left, i) 全 1
        while (i <= right) {
            if (nums[i] == 0) {
                swap(nums, i, left);
                left++;
                i++;
            } else if (nums[i] == 2) {
                swap(nums, i, right);
                right--;
            } else {
                i++;
            }
        }
    }

    // 2. 原地交换两下标元素
    private void swap(int[] nums, int a, int b) {
        int tmp = nums[a];
        nums[a] = nums[b];
        nums[b] = tmp;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（每步要么 i 右移、要么 right 左移，总步数不超过 n）；空间 ',
        { strong: 'O(1)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '计数排序要扫两趟，要做到一趟扫描就用三指针把数组实时划成三段：',
        { code: '[0, left)' },
        ' 全是 0，',
        { code: '(right, n - 1]' },
        ' 全是 2，',
        { code: '[left, i)' },
        ' 是已经检查过的 1，而 ',
        { code: '[i, right]' },
        ' 是还没检查的待处理区间。',
      ],
      [
        '第 1 块有两处最容易写错。第一处是循环条件',
        { red: '必须带等号写成 while (i <= right)' },
        '：因为 ',
        { code: 'right' },
        ' 指向的最后一个元素还没检查过，例如 ',
        { code: '[2, 0, 1]' },
        ' 换完 2 变成 ',
        { code: '[1, 0, 2]' },
        ' 后，',
        { code: 'i' },
        ' 走到 1 时刚好等于 ',
        { code: 'right' },
        '，少写等号会漏把那个 0 换到前面。',
      ],
      [
        '第二处是两个交换分支的指针移动不对称：遇到 0 与 ',
        { code: 'left' },
        ' 交换后，',
        { code: 'left' },
        ' 处换过来的只可能是已经扫过的 1（或就是自身），所以 ',
        { code: 'left++' },
        ' 和 ',
        { code: 'i++' },
        ' 一起走；但',
        { red: '遇到 2 与 right 交换后只能 right--，绝对不能让 i++' },
        '，因为从 ',
        { code: 'right' },
        ' 换过来的数还没校验过，可能是 0 也可能是 2，必须留在原地等下一轮重新判断。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'int left = 0, right = nums.length - 1, i = 0',
          structure: '三指针分区',
          action: '一趟扫描同时维护 0 区与 2 区边界',
          complexity: 'O(1)',
          tip: ['把区间不变量写清楚（闭开区间边界），就能立刻推导出 ', { code: 'i <= right' }, ' 和遇 2 不动 i。'],
        },
      ],
    },
  },

  // #31 下一个排列
  {
    id: 31,
    topicId: 17,
    title: '下一个排列',
    enTitle: 'Next Permutation',
    difficulty: '中等',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    tags: ['字典序', '双指针', '原地反转'],
    brief: {
      summary: [
        '将整数数组 ',
        { code: 'nums' },
        ' 原地修改为字典序中的下一个更大排列；若当前已是最大排列，则重排为最小升序排列，要求 O(1) 额外空间。',
      ],
      example: {
        input: 'nums = [1, 2, 3]',
        output: '[1, 3, 2]',
        note: '若输入已是完全降序 [3, 2, 1]，则整体反转为最小排列 [1, 2, 3]。',
      },
      constraints: ['1 ≤ nums.length ≤ 100', '0 ≤ nums[i] ≤ 100', '必须原地修改，O(1) 额外空间'],
    },
    code: {
      approach: '三步法（找首个升序对 + 交换略大值 + 反转尾段）',
      java: `class Solution {
    public void nextPermutation(int[] nums) {
        int n = nums.length;

        // 1. 从右向左找第一个满足 nums[i] < nums[i + 1] 的位置
        int i = n - 2;
        while (i >= 0 && nums[i] >= nums[i + 1]) {
            i--;
        }

        // 2. 若找到，在右侧降序段从右向左找第一个大于 nums[i] 的数并交换
        if (i >= 0) {
            int j = n - 1;
            while (nums[j] <= nums[i]) {
                j--;
            }
            swap(nums, i, j);
        }

        // 3. 将右侧降序段反转为升序（i == -1 时整段反转）
        reverse(nums, i + 1);
    }

    private void swap(int[] nums, int a, int b) {
        int tmp = nums[a];
        nums[a] = nums[b];
        nums[b] = tmp;
    }

    private void reverse(int[] nums, int start) {
        int left = start, right = nums.length - 1;
        while (left < right) {
            swap(nums, left++, right--);
        }
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（三步均为线性扫描）；空间 ',
        { strong: 'O(1)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '“下一个更大排列”要求变大的幅度尽量小：高位能不动就不动，要动就只把最靠右的可增大位置换成刚好大一点的数，再把它后面的低位排成最小。',
      ],
      [
        '第 1 块从 ',
        { code: 'i = n - 2' },
        ' 往左找第一个 ',
        { code: 'nums[i] < nums[i + 1]' },
        '。停下时，',
        { code: '[i + 1, n - 1]' },
        ' 整段一定是降序的（已达到这几位能排出的最大值）。第 2 块在这个降序尾段里从右往左找第一个严格大于 ',
        { code: 'nums[i]' },
        ' 的 ',
        { code: 'nums[j]' },
        ' 并交换，它就是右侧所有大于 ',
        { code: 'nums[i]' },
        ' 的数里最小的那个。两处 ',
        { code: 'while' },
        ' 的跳过条件',
        { red: '必须带等号写成 >= 和 <=' },
        '，不然遇到重复元素（如 ',
        { code: '[1, 5, 1]' },
        '）会把两个相等的 1 互换导致排列没变大。',
      ],
      [
        '交换之后，右侧 ',
        { code: '[i + 1, n - 1]' },
        ' 依然保持降序，所以第 3 块用 ',
        { term: '对撞双指针' },
        ' 原地 ',
        { code: 'reverse(nums, i + 1)' },
        ' 就能在 O(n) 内把它变成最小升序，不必调 O(n log n) 的排序。如果整个数组原本就完全降序（例如 ',
        { code: '[3, 2, 1]' },
        '），第 1 块退出时 ',
        { red: 'i == -1，跳过第 2 块交换后，第 3 块直接执行 reverse(nums, 0) 反转整个数组' },
        '，刚好得到题目要求的最小升序排列。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'reverse(nums, i + 1)',
          structure: '原地双指针反转',
          action: 'O(n) 将降序尾段翻为升序',
          complexity: 'O(n)',
          tip: ['当 ', { code: 'i == -1' }, ' 时 ', { code: 'i + 1 == 0' }, '，无需为完全降序情况单写分支。'],
        },
      ],
    },
  },
];
