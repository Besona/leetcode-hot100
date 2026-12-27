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
    derivation: {
      steps: [
        { label: '统计', title: 'HashMap 记频次', sub: 'num → freq，耗时 O(n)' },
        { label: '选堆', title: '容量 K 的小顶堆', sub: '堆顶是前 K 的最低门槛', accent: 'blue' },
        { label: '筛选', title: '遍历 map.keySet()', sub: '比堆顶高频才替换', accent: 'red' },
        { label: '输出', title: '循环 poll 收答案', sub: '整体 O(n log k)' },
      ],
      notes: [
        {
          label: '核心思路',
          body: ['先统计频次，再把问题转为求频次前 k 大。用容量卡死在 k 的小顶堆，单次入/出堆只花 O(log k)，比全量入大顶堆的 O(n log n) 快。'],
        },
        {
          label: '易错',
          kind: 'pitfall',
          body: [{ red: '遍历对象必须是 freq.keySet()，不能遍历原数组 nums' }, '。直接遍历 nums 会把重复出现的同一个数字反复塞进堆里导致结果重复。'],
        },
        {
          label: '补充',
          body: ['如果被追问能不能做到 O(n)，可以用桶排序：因为频次最大不超过 n，开长度 ', { code: 'n + 1' }, ' 的桶数组按频次倒序收集前 k 个。'],
        },
      ],
      contrast: {
        lead: ['求前 K 大时小顶堆与大顶堆的差别：'],
        columns: [
          {
            tag: '推荐：容量 K 小顶堆',
            title: '只保留最大的 K 个候选',
            accent: 'blue',
            highlight: 'O(n log k)',
            sub: '堆顶即淘汰门槛',
            note: ['新元素频次高于堆顶才 ', { code: 'poll + offer' }, '，堆大小始终不超过 k。'],
          },
          {
            tag: '不满足进阶：全量大顶堆',
            title: '全部入堆再弹 K 次',
            accent: 'red',
            highlight: 'O(n log n)',
            sub: '堆规模可达 n',
            note: ['所有不同元素全入堆，复杂度无法优于 O(n log n)。'],
          },
        ],
        rule: ['求前 K 大用小顶堆，求前 K 小用大顶堆。'],
      },
    },
    code: {
      approach: 'HashMap 计频次 + 容量 K 小顶堆',
      java: `import java.util.*;

class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        Map<Integer, Integer> freq = new HashMap<>();
        for (int num : nums) {
            freq.put(num, freq.getOrDefault(num, 0) + 1);
        }

        // 容量为 k 的小顶堆：按频次升序，堆顶是前 k 里的最低频
        PriorityQueue<Integer> minHeap = new PriorityQueue<>(
            (a, b) -> Integer.compare(freq.get(a), freq.get(b))
        );

        for (int num : freq.keySet()) { // 遍历去重后的 key，不遍历 nums
            if (minHeap.size() < k) {
                minHeap.offer(num);
            } else if (freq.get(num) > freq.get(minHeap.peek())) {
                minHeap.poll();
                minHeap.offer(num);
            }
        }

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
    dataStructures: {
      relatedDs: 'heap',
      methods: [
        {
          method: 'freq.put(x, freq.getOrDefault(x, 0) + 1)',
          structure: 'HashMap',
          action: '统计元素频次',
          complexity: 'O(1)',
          tip: [{ term: 'getOrDefault' }, ' 避免首次取值拿到 null 抛异常。'],
        },
        {
          method: 'freq.keySet()',
          structure: 'HashMap',
          action: '获取不重复 key 集合',
          complexity: 'O(1)',
          tip: ['去重遍历全部不同元素，再用 ', { code: 'freq.get(num)' }, ' 查频次。'],
        },
        {
          method: 'new PriorityQueue<>((a, b) -> Integer.compare(freq.get(a), freq.get(b)))',
          structure: 'PriorityQueue',
          action: '按频次构造小顶堆',
          complexity: 'O(1)',
          tip: ['堆里存元素本身，按外部 Map 的频次比较大小。'],
        },
        {
          method: 'minHeap.offer(x) / poll() / peek()',
          structure: 'PriorityQueue',
          action: '入堆 / 弹顶 / 看顶',
          complexity: 'O(log k) / O(1)',
          tip: ['先 ', { code: 'peek()' }, ' 比较门槛，需要替换时才调 ', { code: 'poll() + offer()' }, '。'],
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
    derivation: {
      steps: [
        { label: '抽象', title: '不追踪具体落点', sub: '改成追踪每步覆盖的最远区间' },
        { label: '状态', title: 'curEnd & nextEnd', sub: '当前步边界 vs 下一步最远', accent: 'blue' },
        { label: '计数', title: 'i == curEnd 才加步', sub: 'steps++ 并换界为 nextEnd', accent: 'red' },
        { label: '循环界', title: '只遍历到 n - 2', sub: '避免站在终点多跳一步' },
      ],
      notes: [
        {
          label: '核心思路',
          body: ['使用 ', { term: '区间覆盖贪心' }, '：在当前步覆盖范围 ', { code: '[0, curEnd]' }, ' 内不断更新下一跳最远能到的 ', { code: 'nextEnd' }, '。只有走到当前边界 ', { code: 'i == curEnd' }, ' 时才必须再跳一步。'],
        },
        {
          label: '边界',
          kind: 'pitfall',
          body: [{ red: '外层循环必须是 i < n - 1，不能写 i < n' }, '。如果刚好最后一步落点 ', { code: 'curEnd == n - 1' }, '，遍历到 ', { code: 'n - 1' }, ' 会再次触发 ', { code: 'i == curEnd' }, ' 导致多加 1 步。单元素数组 ', { code: '[0]' }, ' 直接不进循环返回 0，也刚好正确。'],
        },
      ],
    },
    code: {
      approach: '区间覆盖贪心（O(n) 时间 / O(1) 空间）',
      java: `class Solution {
    public int jump(int[] nums) {
        int n = nums.length;
        int steps = 0;
        int curEnd = 0;  // 当前步能覆盖的最远下标
        int nextEnd = 0; // 当前范围内，下一跳能到达的最远下标

        // 只遍历到 n - 2，到达终点 n - 1 时不再起跳
        for (int i = 0; i < n - 1; i++) {
            nextEnd = Math.max(nextEnd, i + nums[i]);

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
    dataStructures: {
      methods: [
        {
          method: 'int curEnd = 0, nextEnd = 0, steps = 0',
          structure: '边界变量',
          action: 'O(1) 替代按层 BFS 队列',
          complexity: 'O(1)',
          tip: ['新边界 ', { code: 'curEnd >= n - 1' }, ' 时可以直接 ', { code: 'break' }, ' 提前退出。'],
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
    derivation: {
      steps: [
        { label: '建模', title: '完全背包求最小', sub: '金额作下标，硬币可重复取', accent: 'blue' },
        { label: '状态', title: 'dp[i] 凑 i 最少枚数', sub: 'dp[0] = 0 作为递推起点' },
        { label: '初值', title: 'Arrays.fill(amount+1)', sub: '不可达上界防 +1 溢出', accent: 'red' },
        { label: '转移', title: 'min(dp[i], dp[i-c]+1)', sub: '正序遍历金额并枚举硬币', accent: 'blue' },
      ],
      notes: [
        {
          label: '核心思路',
          body: ['贪心会挂（如 ', { code: 'coins = [1, 3, 4], amount = 6' }, '，贪心选 4+1+1 要 3 枚，实际 3+3 只需 2 枚）。按 ', { term: '完全背包' }, ' 自底向上算每个金额 ', { code: 'i' }, ' 的最少硬币数；#279 完全平方数把内层换成平方数即可直接套用。'],
        },
        {
          label: '易错',
          kind: 'pitfall',
          body: [{ red: '不要用 Integer.MAX_VALUE 初始化 dp' }, '，转移时 ', { code: 'dp[i - coin] + 1' }, ' 会溢出变成最小负数，取 ', { code: 'Math.min' }, ' 立刻出错。改用 ', { term: '不可达上界' }, ' ', { code: 'amount + 1' }, '（全用 1 元也最多 amount 枚）。'],
        },
        {
          label: '边界',
          kind: 'pitfall',
          body: ['循环必须走到 ', { code: 'i <= amount' }, '（dp 长度开 ', { code: 'amount + 1' }, '），内层先判 ', { code: 'i - coin >= 0' }, '，最后检查 ', { code: 'dp[amount] > amount ? -1 : dp[amount]' }, '。'],
        },
      ],
    },
    code: {
      approach: '一维完全背包 DP',
      java: `import java.util.Arrays;

class Solution {
    public int coinChange(int[] coins, int amount) {
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, amount + 1); // 用 amount + 1 代替 Integer.MAX_VALUE 防 +1 溢出
        dp[0] = 0;

        for (int i = 1; i <= amount; i++) {
            for (int coin : coins) {
                if (i - coin >= 0) {
                    dp[i] = Math.min(dp[i], dp[i - coin] + 1);
                }
            }
        }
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
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'Arrays.fill(dp, amount + 1)',
          structure: 'Arrays',
          action: '批量填充不可达初值',
          complexity: 'O(amount)',
          tip: ['填完紧接着写 ', { code: 'dp[0] = 0' }, '，避免把合法起点覆盖掉。'],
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
    derivation: {
      steps: [
        { label: '状态', title: 'dp[i][j] 双串表', sub: '前 i 字符转为前 j 字符最少步', accent: 'blue' },
        { label: '边界', title: '首行首列等于下标', sub: '空串互转只能全插或全删' },
        { label: '相等', title: '字符同 → 承左上', sub: 'dp[i][j] = dp[i-1][j-1]', accent: 'blue' },
        { label: '不等', title: '三向取 min + 1', sub: '删(上) / 插(左) / 替(左上)', accent: 'red' },
      ],
      notes: [
        {
          label: '核心思路',
          body: ['按操作后剩余子问题规模推三个来源，不用死背：删 ', { code: 'word1[i-1]' }, ' 后剩 (i-1, j) 是上方；插入匹配 ', { code: 'word2[j-1]' }, ' 后剩 (i, j-1) 是左方；替换抵消两边剩 (i-1, j-1) 是左上角。'],
        },
        {
          label: '边界',
          kind: 'pitfall',
          body: ['因为开表是 ', { code: '(m + 1) × (n + 1)' }, '，循环走 ', { code: '1..m' }, ' 与 ', { code: '1..n' }, '（带等号 ', { code: '<=' }, '），比较字符时原串下标必须减一：', { red: 'word1.charAt(i - 1) == word2.charAt(j - 1)' }, '。'],
        },
        {
          label: '空间优化提示',
          body: ['若被追问空间优化，可压成一维滚动数组 O(n)，需用一个 ', { code: 'prev' }, ' 变量暂存上一行的 ', { code: 'dp[j - 1]' }, ' 防止左上角被覆盖。'],
        },
      ],
    },
    code: {
      approach: '二维双串 DP',
      java: `class Solution {
    public int minDistance(String word1, String word2) {
        int m = word1.length(), n = word2.length();
        // dp[i][j]：word1 前 i 个字符转为 word2 前 j 个字符的最少操作数
        int[][] dp = new int[m + 1][n + 1];

        for (int i = 0; i <= m; i++) dp[i][0] = i;
        for (int j = 0; j <= n; j++) dp[0][j] = j;

        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (word1.charAt(i - 1) == word2.charAt(j - 1)) {
                    dp[i][j] = dp[i - 1][j - 1];
                } else {
                    dp[i][j] = Math.min(
                        Math.min(dp[i - 1][j],   // 删除 word1[i-1]（上）
                                 dp[i][j - 1]),  // 插入匹配 word2[j-1]（左）
                        dp[i - 1][j - 1]         // 替换（左上）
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
        '。',
      ],
    },
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'int[][] dp = new int[m + 1][n + 1]',
          structure: '二维 DP 表',
          action: '多开一行一列存空串边界',
          complexity: 'O(mn)',
          tip: ['配合 ', { term: '双串DP' }, ' 初始化首行首列，空串输入直接兼容。'],
        },
        {
          method: 'Math.min(Math.min(a, b), c)',
          structure: 'Math',
          action: '三态转移取最小值',
          complexity: 'O(1)',
          tip: ['Java 的 ', { code: 'Math.min' }, ' 一次只能比两个数，三个值需要嵌套一层。'],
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
        ' 内且只有一个数重复，找出该重复数；要求',
        { red: '不修改原数组且 O(1) 额外空间' },
        '。',
      ],
      example: {
        input: 'nums = [1, 3, 4, 2, 2]',
        output: '2',
        note: '映射路径 0→1→3→2→4→2，环入口 2 即重复数。',
      },
      constraints: ['1 ≤ n ≤ 10⁵', '禁修改数组（不能排序或原地标记）', 'O(1) 空间'],
    },
    derivation: {
      steps: [
        { label: '受限', title: '常规容器全被禁', sub: '禁改数组 + 禁 O(n) 哈希' },
        { label: '建模', title: '下标 → 值看成有向边', sub: '值域 [1,n] 落在下标 [0,n] 内', accent: 'blue' },
        { label: '转化', title: '重复数 = 环入口', sub: '两不同下标指向同一点必成环', accent: 'red' },
        { label: '求解', title: 'Floyd 两阶段判圈', sub: '同 #142 环形链表 II', accent: 'blue' },
      ],
      notes: [
        {
          label: '核心思路',
          body: ['因为下标 0 没有入度（值全 ≥ 1），从 0 沿着 ', { term: '隐式图' }, ' ', { code: 'i -> nums[i]' }, ' 走必定掉进环，而两个不同下标指向同一个重复值，所以环入口就是重复数。直接套用 ', { term: 'Floyd判圈' }, '。'],
        },
        {
          label: '易错',
          kind: 'pitfall',
          body: [{ red: '第一阶段相遇点不是答案，不能直接 return' }, '。必须把一个指针重置回 0，两针同速走 1 步，第二次相遇处才是环入口。'],
        },
        {
          label: '边界',
          kind: 'pitfall',
          body: ['初始 ', { code: 'slow = 0, fast = 0' }, ' 本来就相等，所以第一阶段必须用 ', { code: 'while (true) { ... if (slow == fast) break; }' }, ' 或 ', { code: 'do-while' }, '，写 ', { code: 'while (slow != fast)' }, ' 会直接跳过循环。'],
        },
      ],
    },
    code: {
      approach: '隐式链表 + Floyd 快慢指针判圈',
      java: `class Solution {
    public int findDuplicate(int[] nums) {
        int slow = 0, fast = 0;

        // 阶段 1：快 2 慢 1 在环内相遇（初始都为 0，不能写 while(slow != fast)）
        while (true) {
            slow = nums[slow];
            fast = nums[nums[fast]];
            if (slow == fast) break;
        }

        // 阶段 2：一针回起点 0，同速前进，再次相遇即环入口（重复数）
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
    dataStructures: {
      methods: [
        {
          method: 'slow = nums[slow]; fast = nums[nums[fast]];',
          structure: '隐式链表映射',
          action: '下标值跳转模拟链表 next',
          complexity: 'O(1)',
          tip: ['零额外空间复用链表快慢指针；备选 O(n log n) 思路是对值域 [1, n] 做二分计数。'],
        },
      ],
    },
  },
];
