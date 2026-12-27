import { ProblemHandout } from '../../types';

export const PROBLEMS_PART_1: ProblemHandout[] = [
  // 1. Hash -> #49 字母异位词分组
  {
    id: 49,
    topicId: 1,
    title: '字母异位词分组',
    enTitle: 'Group Anagrams',
    difficulty: '中等',
    timeComplexity: 'O(nk log k)',
    spaceComplexity: 'O(nk)',
    tags: ['哈希表', '字符串排序', '分组'],
    brief: {
      summary: [
        '给定字符串数组 ',
        { code: 'strs' },
        '，把由相同字母组成、只是顺序不同的字符串归到同一组并返回，顺序任意。',
      ],
      example: {
        input: 'strs = ["eat","tea","tan","ate","nat","bat"]',
        output: '[["bat"],["nat","tan"],["ate","eat","tea"]]',
        note: '"eat"、"tea"、"ate" 排序后都是 "aet"，归到同一组。',
      },
      constraints: ['1 ≤ strs.length ≤ 10⁴', '仅含小写英文字母', '返回顺序任意'],
    },
    derivation: {
      steps: [
        { label: '痛点', title: '分组缺少统一标识', sub: '两两比较是 O(n²k)' },
        { label: '转换', title: '字符排序消除顺序', sub: '异位词排序后结果相同', accent: 'blue' },
        { label: '存储', title: 'HashMap 按 Key 聚合', sub: 'Key=排序串，Val=原串列表', accent: 'blue' },
        { label: '返回', title: '收集所有分组', sub: 'new ArrayList<>(map.values())' },
      ],
      notes: [
        {
          label: '核心思路',
          body: ['分组题的关键是给等价元素构造同一个 Key。把每个字符串转成 ', { code: 'char[]' }, ' 排序再拼回 ', { code: 'String' }, '，字母异位词就会落到同一个 Key 下。'],
        },
        {
          label: '易错',
          kind: 'pitfall',
          body: ['Java 的 ', { code: 'String' }, ' 不可变，必须 ', { code: 's.toCharArray()' }, ' → ', { code: 'Arrays.sort(chars)' }, ' → ', { code: 'new String(chars)' }, '。', { red: '不要写 chars.toString()' }, '，数组直接转字符串返回的是内存地址。'],
        },
        {
          label: '易错',
          kind: 'pitfall',
          body: [{ code: 'map.values()' }, ' 返回的是 ', { code: 'Collection' }, ' 视图，返回值需要包一层 ', { code: 'new ArrayList<>(map.values())' }, '。'],
        },
      ],
    },
    code: {
      approach: 'HashMap + 排序字符串作 Key',
      java: `import java.util.*;

class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> map = new HashMap<>();

        for (String s : strs) {
            char[] chars = s.toCharArray();
            Arrays.sort(chars);
            String key = new String(chars); // 不能写 chars.toString()

            map.computeIfAbsent(key, k -> new ArrayList<>()).add(s);
        }

        return new ArrayList<>(map.values());
    }
}`,
      complexityNote: [
        '设数组长为 n、单词最大长度为 k：时间 ',
        { strong: 'O(nk log k)' },
        '，空间 ',
        { strong: 'O(nk)' },
        '。',
      ],
    },
    dataStructures: {
      relatedDs: 'map-set',
      methods: [
        {
          method: 'map.computeIfAbsent(key, k -> new ArrayList<>())',
          structure: 'HashMap',
          action: '无则建表并写入，有则直接返回',
          complexity: 'O(1)',
          tip: [{ term: 'computeIfAbsent' }, ' 把查询、建列表、取值压成一行，后面直接接 ', { code: '.add(s)' }, '。'],
        },
        {
          method: 'new ArrayList<>(map.values())',
          structure: 'HashMap',
          action: '提取所有分组列表',
          complexity: 'O(n)',
          tip: ['将 ', { code: 'Collection<List<String>>' }, ' 转为 ', { code: 'List<List<String>>' }, '。'],
        },
        {
          method: 's.toCharArray() / Arrays.sort(chars) / new String(chars)',
          structure: 'String & Arrays',
          action: '字符串按字典序重排',
          complexity: 'O(k log k)',
          tip: ['对 ', { code: 'char[]' }, ' 按 ASCII 原地升序排序，再构造回字符串作 Key。'],
        },
      ],
    },
  },

  // 2. 双指针 -> #15 三数之和
  {
    id: 15,
    topicId: 2,
    title: '三数之和',
    enTitle: '3Sum',
    difficulty: '中等',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(log n)',
    tags: ['排序', '对撞双指针', '去重'],
    brief: {
      summary: [
        '给定整数数组 ',
        { code: 'nums' },
        '，返回所有下标互不相同、三数之和等于 0 且',
        { red: '不重复' },
        '的三元组。',
      ],
      example: {
        input: 'nums = [-1, 0, 1, 2, -1, -4]',
        output: '[[-1, -1, 2], [-1, 0, 1]]',
        note: '排序后相同元素相邻，便于夹逼和去重。',
      },
      constraints: ['3 ≤ n ≤ 3000', '不能含重复三元组', '顺序任意'],
    },
    derivation: {
      steps: [
        { label: '降维', title: '固定 nums[i]', sub: '转化成找两数和 = -nums[i]' },
        { label: '排序', title: 'Arrays.sort(nums)', sub: '解锁双指针单调性 + 相邻去重', accent: 'blue' },
        { label: '查找', title: '对撞双指针', sub: '和偏小移 left，偏大移 right', accent: 'blue' },
        { label: '去重', title: '三处跳过同值', sub: '固定数 i + 命中后 left / right', accent: 'red' },
      ],
      notes: [
        {
          label: '核心思路',
          body: ['先排序再固定 ', { code: 'nums[i]' }, '，内层在 ', { code: '[i + 1, n - 1]' }, ' 上用 ', { term: '对撞双指针' }, ' 找两数之和；外层只循环到 ', { code: 'n - 3' }, '，若 ', { code: 'nums[i] > 0' }, ' 直接 ', { code: 'break' }, '。'],
        },
        {
          label: '易错',
          kind: 'pitfall',
          body: [{ red: '未命中分支（sum < 0 / sum > 0）里不要写去重' }, '。去重是为了不重复录同一组解，但解本身可以含相同数字（反例：', { code: '[0, 0, 0]' }, '、', { code: '[-2, 1, 1]' }, '），在没命中前跳过会漏答案。'],
        },
        {
          label: '易错',
          kind: 'pitfall',
          body: ['固定数去重比的是前一个数 ', { code: 'nums[i] == nums[i - 1]' }, '，不能比 ', { code: 'nums[i + 1]' }, '（否则会漏掉 ', { code: '[-1, -1, 2]' }, '）；内层循环条件是 ', { code: 'left < right' }, ' 不加等号。'],
        },
      ],
    },
    code: {
      approach: '排序 + 对撞双指针 + 三处去重',
      java: `import java.util.*;

class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> ans = new ArrayList<>();

        for (int i = 0; i < nums.length - 2; i++) {
            if (nums[i] > 0) break;                         // 最小数已大于 0，后面无解
            if (i > 0 && nums[i] == nums[i - 1]) continue;  // 去重 1：跳过相同固定数

            int left = i + 1, right = nums.length - 1;
            while (left < right) {
                int sum = nums[i] + nums[left] + nums[right];
                if (sum == 0) {
                    ans.add(Arrays.asList(nums[i], nums[left], nums[right]));
                    // 去重 2、3：只在命中答案后跳过相邻相同值
                    while (left < right && nums[left] == nums[left + 1]) left++;
                    while (left < right && nums[right] == nums[right - 1]) right--;
                    left++;
                    right--;
                } else if (sum < 0) {
                    left++;
                } else {
                    right--;
                }
            }
        }
        return ans;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n²)' },
        '（排序 O(n log n) + 外层 O(n) × 双指针 O(n)）；不计返回结果时额外空间 ',
        { strong: 'O(log n)' },
        '（排序栈）。',
      ],
    },
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'Arrays.sort(nums)',
          structure: 'Arrays',
          action: '原数组升序排序',
          complexity: 'O(n log n)',
          tip: ['对基本类型 ', { code: 'int[]' }, ' 原地排序，额外栈空间 O(log n)。'],
        },
        {
          method: 'Arrays.asList(a, b, c)',
          structure: 'Arrays',
          action: '构造三元组 List',
          complexity: 'O(1)',
          tip: ['返回定长 List 直接放进结果集；不支持后续再 ', { code: 'add / remove' }, '。'],
        },
      ],
    },
  },

  // 3. 滑动窗口 -> #3 无重复字符的最长子串
  {
    id: 3,
    topicId: 3,
    title: '无重复字符的最长子串',
    enTitle: 'Longest Substring Without Repeating Characters',
    difficulty: '中等',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(min(n, |Σ|))',
    tags: ['滑动窗口', '双指针', 'HashSet'],
    brief: {
      summary: [
        '给定字符串 ',
        { code: 's' },
        '，求不含重复字符的最长连续子串的长度。',
      ],
      example: {
        input: 's = "abcabcbb"',
        output: '3',
        note: '最长无重复子串是 "abc"，长度为 3。',
      },
      constraints: ['0 ≤ s.length ≤ 5×10⁴', '含字母、数字、符号和空格'],
    },
    derivation: {
      steps: [
        { label: '题眼', title: '最长 + 连续子串', sub: '优先用滑动窗口' },
        { label: '判重', title: 'HashSet 存窗口字符', sub: 'O(1) 判重与增删', accent: 'blue' },
        { label: '缩窗', title: '遇重 while 左缩', sub: '左指针单调不回退', accent: 'red' },
        { label: '更新', title: '记录窗口长度', sub: 'right - left + 1' },
      ],
      notes: [
        {
          label: '核心思路',
          body: ['右指针 ', { code: 'right' }, ' 逐个扩大窗口，遇到 ', { term: 'HashSet' }, ' 里已有的字符就从左侧删字符并右移 ', { code: 'left' }, '。两根指针都只向右走，总步数不超过 2n，时间 O(n)。'],
        },
        {
          label: '易错',
          kind: 'pitfall',
          body: ['缩窗必须用 ', { red: 'while' }, ' 不能用 ', { code: 'if' }, '（反例：', { code: '"abba"' }, ' 遇到第二个 b 时要连续删掉 a 和第一个 b）。'],
        },
        {
          label: '边界',
          kind: 'pitfall',
          body: ['右指针上界是 ', { code: 'right < s.length()' }, '（不能写成 ', { code: 'length - 1' }, '，否则单字符 ', { code: '"a"' }, ' 直接返回 0）；字符含空格和符号，用 ', { code: 'HashSet' }, ' 或 ', { code: 'int[128]' }, '，不要写死 ', { code: 'int[26]' }, '。'],
        },
      ],
    },
    code: {
      approach: '变长滑动窗口 + HashSet',
      java: `import java.util.*;

class Solution {
    public int lengthOfLongestSubstring(String s) {
        Set<Character> window = new HashSet<>();
        int left = 0, maxLen = 0;

        for (int right = 0; right < s.length(); right++) { // 注意是 < s.length()
            char c = s.charAt(right);
            while (window.contains(c)) {
                window.remove(s.charAt(left));
                left++;
            }
            window.add(c);
            maxLen = Math.max(maxLen, right - left + 1);
        }
        return maxLen;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（每个字符进出 Set 各至多一次）；空间 ',
        { strong: 'O(min(n, |Σ|))' },
        '（|Σ| 为字符集大小）。',
      ],
    },
    dataStructures: {
      relatedDs: 'map-set',
      methods: [
        {
          method: 'set.contains(c) / set.add(c) / set.remove(c)',
          structure: 'HashSet',
          action: '判重 / 入窗 / 出窗',
          complexity: 'O(1)',
          tip: ['只需维护字符在不在窗口里时用 ', { code: 'HashSet' }, ' 最干净。'],
        },
        {
          method: 's.charAt(index)',
          structure: 'String',
          action: '按下标取字符',
          complexity: 'O(1)',
          tip: ['Java 字符串按索引取值用 ', { code: 'charAt(i)' }, '，不能写 ', { code: 's[i]' }, '。'],
        },
      ],
    },
  },

  // 4. 子串 -> #239 滑动窗口最大值
  {
    id: 239,
    topicId: 4,
    title: '滑动窗口最大值',
    enTitle: 'Sliding Window Maximum',
    difficulty: '困难',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(k)',
    tags: ['单调队列', 'ArrayDeque', '滑动窗口'],
    brief: {
      summary: [
        '给定整数数组 ',
        { code: 'nums' },
        ' 和大小为 ',
        { code: 'k' },
        ' 的滑动窗口（每次右移 1 格），返回每个窗口里的最大值。',
      ],
      example: {
        input: 'nums = [1,3,-1,-3,5,3,6,7], k = 3',
        output: '[3, 3, 5, 5, 6, 7]',
        note: '结果数组长度固定为 n - k + 1。',
      },
      constraints: ['1 ≤ n ≤ 10⁵（暴力 O(nk) 超时）', '1 ≤ k ≤ n'],
    },
    derivation: {
      steps: [
        { label: '痛点', title: '最大值会滑出窗口', sub: '单变量失效，重扫窗口 O(nk)' },
        { label: '结构', title: '单调递减双端队列', sub: '队首始终是当前窗口最大值', accent: 'blue' },
        { label: '存什么', title: '队列里存下标', sub: '既能查值又能判断是否过期', accent: 'red' },
        { label: '动作', title: '左踢过期 → 右踢弱者', sub: '窗口满 k 时记队首值' },
      ],
      notes: [
        {
          label: '核心思路',
          body: ['新元素入队尾前，把队尾所有 ', { code: '<= nums[i]' }, ' 的下标全部弹掉：这些旧元素既不比当前大、又比当前更早滑出窗口，后面不可能再当最大值。这样队首永远是当前窗口最大，整体 O(n)。'],
        },
        {
          label: '易错',
          kind: 'pitfall',
          body: ['必须存', { red: '下标' }, '不能存数值：既要用 ', { code: 'nums[idx]' }, ' 比大小，又要用 ', { code: 'deque.peekFirst() < i - k + 1' }, ' 判断队首是否滑出窗口（只存数值遇到重复值分不清该不该踢）。'],
        },
        {
          label: '边界',
          kind: 'pitfall',
          body: ['队尾淘汰条件带等号 ', { code: '<=' }, '（旧的相等元素更早过期，留新的）；窗口凑满判断是 ', { code: 'i + 1 >= k' }, '；需要两端出队所以用 ', { term: 'ArrayDeque' }, ' 而不是普通队列。'],
        },
      ],
    },
    code: {
      approach: '单调递减双端队列（ArrayDeque 存下标）',
      java: `import java.util.*;

class Solution {
    public int[] maxSlidingWindow(int[] nums, int k) {
        Deque<Integer> deque = new ArrayDeque<>(); // 存下标，对应值从队首到队尾递减
        int n = nums.length;
        int[] res = new int[n - k + 1];

        for (int i = 0; i < n; i++) {
            // 1. 队首下标超出当前窗口左边界 [i - k + 1, i]，从队首弹出
            if (!deque.isEmpty() && deque.peekFirst() < i - k + 1) {
                deque.pollFirst();
            }

            // 2. 从队尾弹出所有 <= 当前值的旧下标
            while (!deque.isEmpty() && nums[deque.peekLast()] <= nums[i]) {
                deque.pollLast();
            }

            // 3. 当前下标从队尾入队
            deque.offerLast(i);

            // 4. 窗口满 k 个后记录队首最大值
            if (i + 1 >= k) {
                res[i - k + 1] = nums[deque.peekFirst()];
            }
        }
        return res;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（每个下标至多入队、出队各 1 次）；额外空间 ',
        { strong: 'O(k)' },
        '（不计输出数组）。',
      ],
    },
    dataStructures: {
      relatedDs: 'stack-queue',
      lead: ['本题用到 ', { term: 'ArrayDeque' }, ' 的双端操作套装：'],
      methods: [
        {
          method: 'Deque<Integer> deque = new ArrayDeque<>()',
          structure: 'ArrayDeque',
          action: '创建双端队列',
          complexity: 'O(1)',
          tip: ['基于循环数组，两端增删均 O(1)；不能存 ', { code: 'null' }, '。'],
        },
        {
          method: 'deque.peekFirst() / deque.pollFirst()',
          structure: 'ArrayDeque（队首）',
          action: '查看 / 淘汰过期最大值下标',
          complexity: 'O(1)',
          tip: ['过期条件为 ', { code: 'deque.peekFirst() < i - k + 1' }, '（即 ', { code: '<= i - k' }, '）。'],
        },
        {
          method: 'deque.peekLast() / deque.pollLast()',
          structure: 'ArrayDeque（队尾）',
          action: '淘汰队尾更小或相等的旧下标',
          complexity: 'O(1)',
          tip: ['用 ', { code: 'while' }, ' 循环弹出直到队空或队尾严格大于 ', { code: 'nums[i]' }, '。'],
        },
        {
          method: 'deque.offerLast(i)',
          structure: 'ArrayDeque（队尾）',
          action: '当前下标入队尾',
          complexity: 'O(1)',
          tip: ['统一用带 First/Last 后缀的方法，避免和栈方法混用。'],
        },
      ],
    },
  },

  // 5. 普通数组 -> #56 合并区间
  {
    id: 56,
    topicId: 5,
    title: '合并区间',
    enTitle: 'Merge Intervals',
    difficulty: '中等',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(log n)',
    tags: ['数组', '排序', '贪心'],
    brief: {
      summary: [
        '给定区间数组 ',
        { code: 'intervals' },
        '，合并所有重叠区间（端点相接算重叠），返回互不重叠的结果数组。',
      ],
      example: {
        input: 'intervals = [[1,3],[2,6],[8,10],[15,18]]',
        output: '[[1,6],[8,10],[15,18]]',
        note: '[1,3] 和 [2,6] 重叠，合并为 [1,6]。',
      },
      constraints: ['1 ≤ n ≤ 10⁴', '输入区间无序', '[1,4] 和 [4,5] 算重叠'],
    },
    derivation: {
      steps: [
        { label: '排序', title: '按左端点升序', sub: '重叠区间会排到相邻位置', accent: 'blue' },
        { label: '暂存', title: '维护 [start, end]', sub: '记录当前正在合并的区间' },
        { label: '判断', title: 'curStart <= end?', sub: '重叠扩右端，断开结算', accent: 'blue' },
        { label: '收尾', title: '循环后补录最后一段', sub: 'mergeList.add', accent: 'red' },
      ],
      notes: [
        {
          label: '核心思路',
          body: ['按左端点排序后只需盯住当前暂存的 ', { code: '[start, end]' }, '：下一个区间左端点 ', { code: '<= end' }, ' 就更新 ', { code: 'end = Math.max(end, curEnd)' }, '，否则把上一段写入结果并开启新区间。'],
        },
        {
          label: '易错',
          kind: 'pitfall',
          body: ['循环里只在遇到断开区间时才结算上一段，所以', { red: '循环结束后手里一定还剩最后一段没写入' }, '，必须补一句 ', { code: 'mergeList.add(new int[]{start, end})' }, '。'],
        },
        {
          label: '边界',
          kind: 'pitfall',
          body: ['判断重叠带等号 ', { code: '<=' }, '；合并时右端取 ', { code: 'Math.max' }, ' 防止出现前区间完全包含后区间（如 ', { code: '[1,10]' }, ' 和 ', { code: '[2,5]' }, '）时把右端改小。'],
        },
      ],
    },
    code: {
      approach: '左端点排序 + 双变量暂存',
      java: `import java.util.*;

class Solution {
    public int[][] merge(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));

        List<int[]> mergeList = new ArrayList<>();
        int start = intervals[0][0];
        int end = intervals[0][1];

        for (int i = 1; i < intervals.length; i++) {
            if (intervals[i][0] <= end) {
                end = Math.max(end, intervals[i][1]); // 重叠：右端取较大值
            } else {
                mergeList.add(new int[]{start, end}); // 断开：结算上一段
                start = intervals[i][0];
                end = intervals[i][1];
            }
        }

        mergeList.add(new int[]{start, end}); // 补录最后一段
        return mergeList.toArray(new int[mergeList.size()][]);
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n log n)' },
        '（瓶颈在排序）；不计输出空间为 ',
        { strong: 'O(log n)' },
        '。',
      ],
    },
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]))',
          structure: 'Arrays',
          action: '二维数组按左端点升序',
          complexity: 'O(n log n)',
          tip: ['用 ', { term: '比较器防溢出' }, '，不要直接写 ', { code: 'a[0] - b[0]' }, '。'],
        },
        {
          method: 'mergeList.toArray(new int[mergeList.size()][])',
          structure: 'List → Array',
          action: 'List<int[]> 转 int[][]',
          complexity: 'O(n)',
          tip: [{ term: 'toArray转换' }, '：结果条数事先未知时的标准收尾写法。'],
        },
      ],
    },
  },

  // 6. 矩阵 -> #54 螺旋矩阵
  {
    id: 54,
    topicId: 6,
    title: '螺旋矩阵',
    enTitle: 'Spiral Matrix',
    difficulty: '中等',
    timeComplexity: 'O(mn)',
    spaceComplexity: 'O(1)',
    tags: ['矩阵模拟', '边界收缩'],
    brief: {
      summary: [
        '给定 ',
        { code: 'm × n' },
        ' 矩阵 ',
        { code: 'matrix' },
        '，按顺时针螺旋顺序返回所有元素。',
      ],
      example: {
        input: 'matrix = [[1,2,3],[4,5,6],[7,8,9]]',
        output: '[1,2,3,6,9,8,7,4,5]',
        note: '从最外圈按右→下→左→上逐层向内收缩。',
      },
      constraints: ['1 ≤ m, n ≤ 10', '兼容非方阵、单行和单列', 'O(1) 额外空间'],
    },
    derivation: {
      steps: [
        { label: '建模', title: '按圈向内缩', sub: '省掉 O(mn) 的 visited 数组' },
        { label: '边界', title: '四个闭区间端点', sub: 'top / bottom / left / right', accent: 'blue' },
        { label: '推进', title: '走完一边缩一格', sub: 'top++ / right-- / bottom-- / left++', accent: 'blue' },
        { label: '刹车', title: '每边判元素总数', sub: 'res.size() < m * n', accent: 'red' },
      ],
      notes: [
        {
          label: '核心思路',
          body: ['用四个变量框出当前未访问的闭区间矩形，每走完一条边就把对应边界往里缩一格（', { term: '边界收缩' }, '），直到收集满 ', { code: 'm * n' }, ' 个元素。'],
        },
        {
          label: '边界',
          kind: 'pitfall',
          body: ['单行矩阵（如 ', { code: '[[1,2,3]]' }, '）走完第一条边后 ', { code: 'top' }, ' 已经超过 ', { code: 'bottom' }, '，若不拦住，第三条边（右→左）会倒着再扫一遍。四条边循环条件统一加上 ', { red: '&& res.size() < total' }, ' 最稳妥。'],
        },
      ],
    },
    code: {
      approach: '四边界收缩模拟',
      java: `import java.util.*;

class Solution {
    public List<Integer> spiralOrder(int[][] matrix) {
        List<Integer> res = new ArrayList<>();
        int m = matrix.length, n = matrix[0].length;
        int top = 0, bottom = m - 1, left = 0, right = n - 1;
        int total = m * n;

        while (res.size() < total) {
            for (int j = left; j <= right && res.size() < total; j++) res.add(matrix[top][j]);
            top++;

            for (int i = top; i <= bottom && res.size() < total; i++) res.add(matrix[i][right]);
            right--;

            for (int j = right; j >= left && res.size() < total; j--) res.add(matrix[bottom][j]);
            bottom--;

            for (int i = bottom; i >= top && res.size() < total; i--) res.add(matrix[i][left]);
            left++;
        }
        return res;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(m × n)' },
        '；额外空间 ',
        { strong: 'O(1)' },
        '（不计输出列表）。',
      ],
    },
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'matrix.length / matrix[0].length',
          structure: 'int[][]',
          action: '读取行数 m 与列数 n',
          complexity: 'O(1)',
          tip: ['外层长度是行数 ', { code: 'm' }, '，内层长度是列数 ', { code: 'n' }, '，写边界时别写反。'],
        },
        {
          method: 'res.size() < m * n',
          structure: 'ArrayList',
          action: '控制全部四条边及时停下',
          complexity: 'O(1)',
          tip: ['统一用已收集数量做刹车条件，省去为单行/单列分别写 ', { code: 'if (top <= bottom)' }, '。'],
        },
      ],
    },
  },
];
