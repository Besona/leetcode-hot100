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
    tags: ['HashMap', 'PriorityQueue', '小顶堆', 'Top K'],
    brief: {
      summary: [
        '给定整数数组 ',
        { code: 'nums' },
        ' 和整数 ',
        { code: 'k' },
        '，返回出现频次前 k 高的元素（任意顺序），时间复杂度须优于 O(n log n)。',
      ],
      example: {
        input: 'nums = [1, 1, 1, 2, 2, 3], k = 2',
        output: '[1, 2]',
        note: '1 出现 3 次、2 出现 2 次，前 2 高频为 1 和 2。',
      },
      constraints: ['1 ≤ n ≤ 10⁵', '要求优于 O(n log n)', '答案唯一'],
    },
    code: {
      approach: 'HashMap 计频次 + 容量 K 小顶堆',
      java: `import java.util.*;

class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        // 1. 统计每个数字的出现频次
        Map<Integer, Integer> freq = new HashMap<>();
        for (int num : nums) {
            freq.put(num, freq.getOrDefault(num, 0) + 1);
        }

        // 2. 维护容量为 k 的小顶堆（按频次升序）
        PriorityQueue<Integer> minHeap = new PriorityQueue<>(
            (a, b) -> Integer.compare(freq.get(a), freq.get(b))
        );
        for (int num : freq.keySet()) {
            if (minHeap.size() < k) {
                minHeap.offer(num);
            } else if (freq.get(num) > freq.get(minHeap.peek())) {
                minHeap.poll();
                minHeap.offer(num);
            }
        }

        // 3. 弹出堆中全部 k 个高频元素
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
        '；空间 ',
        { strong: 'O(n)' },
        '（哈希表存频次，堆占 O(k)）。',
      ],
    },
    walkthrough: [
      [
        '第 1 块先用 ',
        { code: 'HashMap' },
        ' 和 ',
        { term: 'getOrDefault' },
        ' 扫一遍数组，把每个数字映射到出现次数。接下来问题就变成从频次表里挑出最大的 k 个元素。',
      ],
      [
        '第 2 块开了一个按频次排的小顶堆，而不是把全部元素塞进大顶堆（全塞大顶堆是 O(n log n)，不满足进阶要求）。小顶堆把容量卡死在 ',
        { code: 'k' },
        '，堆顶始终是当前前 k 名里频次最低的那个门槛：堆没满就直接进；满了之后，只有新元素频次高于堆顶才 ',
        { code: 'poll()' },
        ' 踢掉旧门槛再放入新元素，单次堆操作只要 O(log k)。',
      ],
      [
        '第 2 块循环有个很常见的坑：',
        { red: '必须遍历去重后的 freq.keySet()，不能遍历原数组 nums' },
        '，不然同一个高频数字会被反复塞进堆里。第 3 块用 ',
        { code: 'poll()' },
        ' 依次取出全部 k 个元素即可；如果面试官追问能不能做到 O(n)，补充一句“频次不超过 n，可以开长度 n+1 的桶数组按频次倒序收集”。',
      ],
    ],
    dataStructures: {
      relatedDs: 'heap',
      methods: [
        {
          method: 'freq.put(x, freq.getOrDefault(x, 0) + 1)',
          structure: 'HashMap',
          action: '统计元素频次',
          complexity: 'O(1)',
          tip: ['避免首次取值拿到 null 抛空指针。'],
        },
        {
          method: 'freq.keySet()',
          structure: 'HashMap',
          action: '遍历所有不重复的 key',
          complexity: 'O(1)',
          tip: ['保证每个不同数字只参与一次入堆判断。'],
        },
        {
          method: 'new PriorityQueue<>((a, b) -> Integer.compare(freq.get(a), freq.get(b)))',
          structure: 'PriorityQueue',
          action: '按外部频次建小顶堆',
          complexity: 'O(1)',
          tip: ['堆里存元素本身，按 Map 里的频次决定堆顶。'],
        },
        {
          method: 'minHeap.offer(x) / poll() / peek()',
          structure: 'PriorityQueue',
          action: '入堆 / 弹顶 / 看顶',
          complexity: 'O(log k) / O(1)',
          tip: ['先用 O(1) 的 ', { code: 'peek()' }, ' 比门槛，达标再调 ', { code: 'poll() + offer()' }, '。'],
        },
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
    tags: ['贪心算法', '区间覆盖'],
    brief: {
      summary: [
        '数组 ',
        { code: 'nums[i]' },
        ' 表示从下标 i 最多可向右跳的长度，保证能到达末尾 ',
        { code: 'n - 1' },
        '，求到达终点的最少跳跃次数。',
      ],
      example: {
        input: 'nums = [2, 3, 1, 1, 4]',
        output: '2',
        note: '第 1 步覆盖 [1, 2]，其中下标 1 能跳到 1 + 3 = 4，共 2 步。',
      },
      constraints: ['1 ≤ n ≤ 10⁴', '保证可达终点', '只求步数不求路径'],
    },
    code: {
      approach: '区间覆盖贪心',
      java: `class Solution {
    public int jump(int[] nums) {
        int n = nums.length;
        int steps = 0;
        int curEnd = 0;
        int nextEnd = 0;

        for (int i = 0; i < n - 1; i++) {
            // 1. 在当前覆盖范围内探测下一跳最远位置
            nextEnd = Math.max(nextEnd, i + nums[i]);

            // 2. 走到当前步的边界尽头：步数加一并切换边界
            if (i == curEnd) {
                steps++;
                curEnd = nextEnd;
                if (curEnd >= n - 1) break;
            }
        }
        return steps;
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
        '不用纠结每一步具体跳到哪一格，只需要盯住两个边界：',
        { code: 'curEnd' },
        ' 是当前已经跳了 ',
        { code: 'steps' },
        ' 步能覆盖的最远下标，',
        { code: 'nextEnd' },
        ' 是在当前范围内再跳一步能摸到的最远下标。',
      ],
      [
        '循环里第 1 块不断刷新 ',
        { code: 'nextEnd = Math.max(nextEnd, i + nums[i])' },
        '。直到 ',
        { code: 'i' },
        ' 撞上当前步的尽头 ',
        { code: 'curEnd' },
        '，第 2 块才把 ',
        { code: 'steps++' },
        ' 并把边界推进到 ',
        { code: 'nextEnd' },
        '；如果新边界已经覆盖终点 ',
        { code: 'n - 1' },
        ' 就提前 ',
        { code: 'break' },
        '。',
      ],
      [
        '全篇最容易写错的边界在循环条件：',
        { red: '必须是 i < n - 1，不能写 i < n' },
        '。因为走到最后一个下标 ',
        { code: 'n - 1' },
        ' 时已经在终点不需要再起跳；如果写 ',
        { code: 'i < n' },
        ' 且前一步刚好落到 ',
        { code: 'curEnd == n - 1' },
        '，会再进一次 ',
        { code: 'if (i == curEnd)' },
        ' 导致白白多加 1 步。写成 ',
        { code: 'i < n - 1' },
        ' 也顺带兼容了单元素数组 ',
        { code: '[0]' },
        '（不进循环直接返回 0）。',
      ],
    ],
    dataStructures: {
      methods: [
        {
          method: 'int curEnd = 0, nextEnd = 0, steps = 0',
          structure: '边界变量',
          action: 'O(1) 替代按层 BFS 队列',
          complexity: 'O(1)',
          tip: ['本质上和按层推进区间相同，只用三个整型变量。'],
        },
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
    tags: ['动态规划', '完全背包'],
    brief: {
      summary: [
        '给定硬币面额数组 ',
        { code: 'coins' },
        '（每种数量无限）和总金额 ',
        { code: 'amount' },
        '，求凑成总金额的最少硬币数，凑不出返回 ',
        { code: '-1' },
        '。',
      ],
      example: {
        input: 'coins = [1, 2, 5], amount = 11',
        output: '3',
        note: '11 = 5 + 5 + 1，最少 3 枚。',
      },
      constraints: ['1 ≤ coins.length ≤ 12', '0 ≤ amount ≤ 10⁴', '贪心有反例，需 DP'],
    },
    code: {
      approach: '一维完全背包 DP',
      java: `import java.util.Arrays;

class Solution {
    public int coinChange(int[] coins, int amount) {
        // 1. 初始化 dp 表与不可达上界
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, amount + 1);
        dp[0] = 0;

        // 2. 自底向上递推每个金额的最少硬币数
        for (int i = 1; i <= amount; i++) {
            for (int coin : coins) {
                if (i - coin >= 0) {
                    dp[i] = Math.min(dp[i], dp[i - coin] + 1);
                }
            }
        }

        // 3. 仍为初始上界说明无法凑出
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
    walkthrough: [
      [
        '这题不能贪心先拿大面额（反例：',
        { code: 'coins = [1, 3, 4], amount = 6' },
        '，贪心选 4+1+1 要 3 枚，实际 3+3 只需 2 枚）。定义 ',
        { code: 'dp[i]' },
        ' 为凑出金额 ',
        { code: 'i' },
        ' 的最少硬币数，数组开到 ',
        { code: 'amount + 1' },
        '，把下标 0 留给金额 0。',
      ],
      [
        '第 1 块先填满 ',
        { red: 'amount + 1' },
        '（',
        { term: '不可达上界' },
        '），再把 ',
        { code: 'dp[0] = 0' },
        ' 放后面避免被覆盖。这里',
        { red: '不要填 Integer.MAX_VALUE' },
        '，否则下面执行 ',
        { code: 'dp[i - coin] + 1' },
        ' 时会溢出变成最小负数，取 ',
        { code: 'Math.min' },
        ' 立刻选错。哪怕全用 1 元硬币最多也只要 ',
        { code: 'amount' },
        ' 枚，所以 ',
        { code: 'amount + 1' },
        ' 既不会溢出又一定比所有合法答案大。',
      ],
      [
        '第 2 块外层正序走到 ',
        { code: 'i <= amount' },
        '（注意带等号），内层枚举每枚硬币：只要 ',
        { code: 'i - coin >= 0' },
        '，就尝试拿它作最后一枚硬币更新 ',
        { code: 'dp[i]' },
        '。因为硬币能无限取，属于 ',
        { term: '完全背包' },
        '，不需要 0-1 背包的倒序循环。第 3 块别忘了检查 ',
        { code: 'dp[amount] > amount' },
        ' 返回 ',
        { code: '-1' },
        '。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'Arrays.fill(dp, amount + 1)',
          structure: 'Arrays',
          action: '批量填充不可达初值',
          complexity: 'O(amount)',
          tip: ['填完再写 ', { code: 'dp[0] = 0' }, '，顺序别反。'],
        },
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
    tags: ['双串二维 DP', '三态转移'],
    brief: {
      summary: [
        '给定单词 ',
        { code: 'word1' },
        ' 和 ',
        { code: 'word2' },
        '，每次可对 ',
        { code: 'word1' },
        ' 插入、删除或替换一个字符，求把 ',
        { code: 'word1' },
        ' 变成 ',
        { code: 'word2' },
        ' 的最少操作数。',
      ],
      example: {
        input: 'word1 = "horse", word2 = "ros"',
        output: '3',
        note: 'horse → rorse（替）→ rose（删）→ ros（删），共 3 步。',
      },
      constraints: ['0 ≤ m, n ≤ 500（可能为空串）'],
    },
    code: {
      approach: '二维双串 DP',
      java: `class Solution {
    public int minDistance(String word1, String word2) {
        int m = word1.length(), n = word2.length();
        int[][] dp = new int[m + 1][n + 1];

        // 1. 初始化空串边界
        for (int i = 0; i <= m; i++) dp[i][0] = i;
        for (int j = 0; j <= n; j++) dp[0][j] = j;

        // 2. 双重循环填表
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (word1.charAt(i - 1) == word2.charAt(j - 1)) {
                    dp[i][j] = dp[i - 1][j - 1];
                } else {
                    dp[i][j] = Math.min(
                        Math.min(dp[i - 1][j], dp[i][j - 1]),
                        dp[i - 1][j - 1]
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
    walkthrough: [
      [
        '定义 ',
        { code: 'dp[i][j]' },
        ' 为 ',
        { code: 'word1' },
        ' 前 i 个字符变成 ',
        { code: 'word2' },
        ' 前 j 个字符的最少操作数。数组多开一行一列（',
        { code: '(m + 1) × (n + 1)' },
        '），把第 0 行和第 0 列留给空串。第 1 块初始化这两条边：空串变成前 j 个字符只能插入 j 次，前 i 个字符变成空串只能删除 i 次。',
      ],
      [
        '第 2 块双重循环必须走到 ',
        { code: 'i <= m' },
        ' 和 ',
        { code: 'j <= n' },
        '（带等号），而访问原字符串时下标要错开一位写成 ',
        { red: 'word1.charAt(i - 1) == word2.charAt(j - 1)' },
        '。两个字符相等时不需要操作，直接继承左上角 ',
        { code: 'dp[i - 1][j - 1]' },
        '。',
      ],
      [
        '字符不等时从三种操作里挑代价最小的再加 1：',
        { code: 'dp[i - 1][j]' },
        ' 对应删掉 ',
        { code: 'word1[i - 1]' },
        '（word1 缩短 1 位），',
        { code: 'dp[i][j - 1]' },
        ' 对应插入一个字符去匹配 ',
        { code: 'word2[j - 1]' },
        '（word2 少 1 位要配），',
        { code: 'dp[i - 1][j - 1]' },
        ' 对应直接把字符替换成一样的（两边各少 1 位）。按剩余子问题长度推，不用死记方向。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'int[][] dp = new int[m + 1][n + 1]',
          structure: '二维 DP 表',
          action: '多开一行一列存空串边界',
          complexity: 'O(mn)',
          tip: ['天然兼容空串输入，无需在函数开头单写空串特判。'],
        },
        {
          method: 'Math.min(Math.min(a, b), c)',
          structure: 'Math',
          action: '三个候选值取最小',
          complexity: 'O(1)',
          tip: ['Java 的 ', { code: 'Math.min' }, ' 一次只能比两个数，三数取小要嵌套一次。'],
        },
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
    tags: ['Floyd 判圈', '隐式图', '双指针'],
    brief: {
      summary: [
        '给定长度 ',
        { code: 'n + 1' },
        ' 的数组 ',
        { code: 'nums' },
        '，数字全在 ',
        { code: '[1, n]' },
        ' 内且只有一个数重复，找出该重复数；要求不修改原数组且 O(1) 额外空间。',
      ],
      example: {
        input: 'nums = [1, 3, 4, 2, 2]',
        output: '2',
        note: '映射路径 0→1→3→2→4→2，环入口 2 即重复数。',
      },
      constraints: ['1 ≤ n ≤ 10⁵', '禁修改数组（不能排序或原地标记）', 'O(1) 空间'],
    },
    code: {
      approach: '隐式链表 + Floyd 快慢指针判圈',
      java: `class Solution {
    public int findDuplicate(int[] nums) {
        int slow = 0, fast = 0;

        // 1. 快 2 慢 1 在环内相遇
        while (true) {
            slow = nums[slow];
            fast = nums[nums[fast]];
            if (slow == fast) break;
        }

        // 2. 一针回起点，同速再遇即环入口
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
        '；空间 ',
        { strong: 'O(1)' },
        '，且未修改原数组。',
      ],
    },
    walkthrough: [
      [
        '既不能用哈希表（禁 O(n) 空间）也不能排序（禁修改数组），突破口在于下标范围是 ',
        { code: '[0, n]' },
        '、数值范围是 ',
        { code: '[1, n]' },
        '。把每个下标 ',
        { code: 'i' },
        ' 指向 ',
        { code: 'nums[i]' },
        '，数组就变成了一条 ',
        { term: '隐式图' },
        ' 链表：下标 0 没有入度是起点，有两个不同下标指向同一个重复值，所以一定会形成环，且环的入口就是重复数。',
      ],
      [
        '代码直接套用 #142 的 ',
        { term: 'Floyd判圈' },
        '，把链表的 ',
        { code: 'node.next' },
        ' 换成 ',
        { code: 'nums[node]' },
        '。第 1 块慢指针每次走 1 步（',
        { code: 'nums[slow]' },
        '），快指针走 2 步（',
        { code: 'nums[nums[fast]]' },
        '），直到在环内相遇。',
        { red: '这里要用 while (true) 先走再判' },
        '，因为一开始 ',
        { code: 'slow' },
        ' 和 ',
        { code: 'fast' },
        ' 都是 0，如果直接写 ',
        { code: 'while (slow != fast)' },
        ' 根本进不去循环。',
      ],
      [
        '第 1 块相遇点只在环上某个位置，',
        { red: '千万别在这里直接 return' },
        '。第 2 块把 ',
        { code: 'slow' },
        ' 放回起点 0，两个指针改为同速各走 1 步，再次相遇时停下的位置才是环入口，也就是重复的那个数。',
      ],
    ],
    dataStructures: {
      methods: [
        {
          method: 'slow = nums[slow]; fast = nums[nums[fast]];',
          structure: '隐式链表映射',
          action: '下标值跳转模拟链表 next',
          complexity: 'O(1)',
          tip: ['零额外空间复用链表双指针；如果面试官问另一种思路，可答对值域 [1, n] 做 O(n log n) 二分计数。'],
        },
      ],
    },
  },
];
