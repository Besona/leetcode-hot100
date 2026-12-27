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
    code: {
      approach: 'HashMap + 排序字符串作 Key',
      java: `import java.util.*;

class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> map = new HashMap<>();

        for (String s : strs) {
            // 1. 排序生成统一 Key
            char[] chars = s.toCharArray();
            Arrays.sort(chars);
            String key = new String(chars);

            // 2. 按 Key 归组
            map.computeIfAbsent(key, k -> new ArrayList<>()).add(s);
        }

        // 3. 取出所有分组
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
    walkthrough: [
      [
        '分组题需要先给同一类元素找一个统一标识，再用 ',
        { code: 'HashMap<String, List<String>>' },
        ' 按标识把原字符串收拢到一起。字母异位词字符组成相同、顺序不同，所以第 1 块先把每个串拆成 ',
        { code: 'char[]' },
        ' 排序再拼回字符串，让互为异位词的单词产出同一个 ',
        { code: 'key' },
        '。',
      ],
      [
        '第 1 块里有个 Java 常见坑：',
        { red: '拼回字符串必须用 new String(chars)，不能写 chars.toString()' },
        '，数组直接调用 ',
        { code: 'toString()' },
        ' 返回的是对象地址，会导致所有异位词的 Key 都不一样。',
      ],
      [
        '第 2 块用 ',
        { term: 'computeIfAbsent' },
        ' 把“查 Key、不存在就建空 List、取出列表”合成一行，后面直接 ',
        { code: '.add(s)' },
        '。第 3 块收尾时，因为 ',
        { code: 'map.values()' },
        ' 返回的是 ',
        { code: 'Collection' },
        ' 而不是 ',
        { code: 'List' },
        '，别忘了外面包一层 ',
        { code: 'new ArrayList<>(...)' },
        '。',
      ],
    ],
    dataStructures: {
      relatedDs: 'map-set',
      methods: [
        {
          method: 'map.computeIfAbsent(key, k -> new ArrayList<>())',
          structure: 'HashMap',
          action: '无则建表并写入，有则直接返回',
          complexity: 'O(1)',
          tip: ['后面可直接链式 ', { code: '.add(s)' }, '。'],
        },
        {
          method: 'new ArrayList<>(map.values())',
          structure: 'HashMap',
          action: '提取所有分组列表',
          complexity: 'O(n)',
          tip: ['把 ', { code: 'Collection<List<String>>' }, ' 转成题目要求的 ', { code: 'List<List<String>>' }, '。'],
        },
        {
          method: 's.toCharArray() / Arrays.sort(chars) / new String(chars)',
          structure: 'String & Arrays',
          action: '字符串按字典序重排',
          complexity: 'O(k log k)',
          tip: ['String 不可变，必须先转 ', { code: 'char[]' }, ' 才能排序。'],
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
        '，返回所有下标互不相同、三数之和等于 0 且不重复的三元组。',
      ],
      example: {
        input: 'nums = [-1, 0, 1, 2, -1, -4]',
        output: '[[-1, -1, 2], [-1, 0, 1]]',
        note: '排序后相同元素相邻，便于夹逼和去重。',
      },
      constraints: ['3 ≤ n ≤ 3000', '不能含重复三元组', '顺序任意'],
    },
    code: {
      approach: '排序 + 对撞双指针 + 三处去重',
      java: `import java.util.*;

class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        // 1. 排序
        Arrays.sort(nums);
        List<List<Integer>> ans = new ArrayList<>();

        for (int i = 0; i < nums.length - 2; i++) {
            // 2. 剪枝与固定数去重
            if (nums[i] > 0) break;
            if (i > 0 && nums[i] == nums[i - 1]) continue;

            // 3. 对撞双指针查找两数之和
            int left = i + 1, right = nums.length - 1;
            while (left < right) {
                int sum = nums[i] + nums[left] + nums[right];
                if (sum == 0) {
                    ans.add(Arrays.asList(nums[i], nums[left], nums[right]));
                    // 4. 命中后再给左右指针去重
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
        '。',
      ],
    },
    walkthrough: [
      [
        '三层暴力循环是 O(n³)，为了降维，外层先固定第一个数 ',
        { code: 'nums[i]' },
        '，问题就变成在右侧找两个数相加等于 ',
        { code: '-nums[i]' },
        '。第 1 块先做 ',
        { code: 'Arrays.sort(nums)' },
        ' 是一举两得：既能让第 3 块的 ',
        { term: '对撞双指针' },
        ' 按和偏大偏小决定动哪边，又把相同元素聚到相邻位置，方便去重。',
      ],
      [
        '外层循环只跑到 ',
        { code: 'nums.length - 2' },
        '，因为后面要给 ',
        { code: 'left' },
        ' 和 ',
        { code: 'right' },
        ' 留出两个位置。第 2 块的两个判断分别是剪枝（最小数都大于 0 就不可能凑出 0）和固定数去重；注意这里比的是 ',
        { red: 'nums[i] == nums[i - 1]' },
        ' 而不是 ',
        { code: 'nums[i + 1]' },
        '，和后面比会把 ',
        { code: '[-1, -1, 2]' },
        ' 里的第一个 ',
        { code: '-1' },
        ' 提前跳过。',
      ],
      [
        '第 3 块内层用 ',
        { code: 'while (left < right)' },
        ' 不加等号，因为不能把同一个位置选两次。第 4 块两段 ',
        { code: 'while' },
        ' 用来跳过相邻重复值，跳完别忘了再把 ',
        { code: 'left++' },
        ' 和 ',
        { code: 'right--' },
        ' 各往前推一格。尤其要注意：',
        { red: '去重只能写在 sum == 0 命中后，不要写进 sum < 0 或 sum > 0 分支' },
        '，否则像 ',
        { code: '[0, 0, 0]' },
        '、',
        { code: '[-2, 1, 1]' },
        ' 这种答案本身包含相同数的组合会被跳过。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'Arrays.sort(nums)',
          structure: 'Arrays',
          action: '原数组升序排序',
          complexity: 'O(n log n)',
          tip: ['对 ', { code: 'int[]' }, ' 原地排序，额外递归栈空间 O(log n)。'],
        },
        {
          method: 'Arrays.asList(a, b, c)',
          structure: 'Arrays',
          action: '构造三元组 List',
          complexity: 'O(1)',
          tip: ['返回定长列表直接放进结果集；不支持后续 ', { code: 'add / remove' }, '。'],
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
    code: {
      approach: '变长滑动窗口 + HashSet',
      java: `import java.util.*;

class Solution {
    public int lengthOfLongestSubstring(String s) {
        Set<Character> window = new HashSet<>();
        int left = 0, maxLen = 0;

        for (int right = 0; right < s.length(); right++) {
            char c = s.charAt(right);

            // 1. 遇到重复，持续左缩窗口
            while (window.contains(c)) {
                window.remove(s.charAt(left));
                left++;
            }

            // 2. 当前字符入窗并更新最大长度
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
        '。',
      ],
    },
    walkthrough: [
      [
        '题目找的是连续子串，所以用 ',
        { code: '[left, right]' },
        ' 维护当前无重复的窗口，用 ',
        { term: 'HashSet' },
        ' 存窗口里的字符以便 O(1) 判重。因为 ',
        { code: 'left' },
        ' 只会向右移、永不回退，两根指针各最多走 n 步，整体是 O(n)。',
      ],
      [
        '循环里第 1 块 ',
        { code: 'while' },
        ' 处理冲突：只要当前字符 ',
        { code: 'c' },
        ' 还在窗口里，就把最左端的字符移出集合并把 ',
        { code: 'left' },
        ' 右移。',
        { red: '这里必须写 while 不能写 if' },
        '，比如 ',
        { code: '"abba"' },
        ' 走到第二个 ',
        { code: 'b' },
        ' 时，需要连续移出 ',
        { code: 'a' },
        ' 和第一个 ',
        { code: 'b' },
        ' 才能消除重复。',
      ],
      [
        '第 2 块把 ',
        { code: 'c' },
        ' 放进窗口并按闭区间长度 ',
        { code: 'right - left + 1' },
        ' 更新答案。外层循环边界容易手滑：',
        { red: '是 right < s.length()，不要写成 length - 1' },
        '（单字符 ',
        { code: '"a"' },
        ' 会直接返回 0）。另外输入可能带空格和符号，用 ',
        { code: 'HashSet' },
        ' 最省心，不要写死 ',
        { code: 'int[26]' },
        '。',
      ],
    ],
    dataStructures: {
      relatedDs: 'map-set',
      methods: [
        {
          method: 'window.contains(c) / add(c) / remove(c)',
          structure: 'HashSet',
          action: '判重 / 入窗 / 出窗',
          complexity: 'O(1)',
          tip: ['只需要判断字符是否在窗口内时，直接用 HashSet。'],
        },
        {
          method: 's.charAt(index)',
          structure: 'String',
          action: '按下标取字符',
          complexity: 'O(1)',
          tip: ['Java 字符串按索引取值用 ', { code: 'charAt(i)' }, '，不能用 ', { code: 's[i]' }, '。'],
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
    code: {
      approach: '单调递减双端队列（ArrayDeque 存下标）',
      java: `import java.util.*;

class Solution {
    public int[] maxSlidingWindow(int[] nums, int k) {
        Deque<Integer> deque = new ArrayDeque<>();
        int n = nums.length;
        int[] res = new int[n - k + 1];

        for (int i = 0; i < n; i++) {
            // 1. 队首过期出队
            if (!deque.isEmpty() && deque.peekFirst() < i - k + 1) {
                deque.pollFirst();
            }

            // 2. 维护队尾递减
            while (!deque.isEmpty() && nums[deque.peekLast()] <= nums[i]) {
                deque.pollLast();
            }

            // 3. 当前下标入队
            deque.offerLast(i);

            // 4. 窗口凑满 k 个后记录队首最大值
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
    walkthrough: [
      [
        '这题用 ',
        { term: 'ArrayDeque' },
        ' 维护一个单调递减队列，只存',
        { red: '下标' },
        '不存数值：下标既能用 ',
        { code: 'nums[idx]' },
        ' 比大小，又能直接判断队首是否已经滑出窗口（如果只存数值，窗口里出现重复最大值时分不清该不该踢）。因为需要队首出队、队尾既出又进，所以必须用双端队列。',
      ],
      [
        '循环里第 1 块 ',
        { code: 'if' },
        ' 负责清理滑出窗口左边界的旧最大值。当前窗口是闭区间 ',
        { code: '[i - k + 1, i]' },
        '，队首下标只要 ',
        { code: '< i - k + 1' },
        '（等价于 ',
        { code: '<= i - k' },
        '）就已经过期，用 ',
        { code: 'pollFirst()' },
        ' 踢掉。',
      ],
      [
        '第 2 块 ',
        { code: 'while' },
        ' 在新下标进来前，把队尾所有 ',
        { red: '<= nums[i]' },
        ' 的旧下标全弹出：这些元素既不比当前大，又比当前更早滑出窗口，后面永远不可能当最大值。注意这里要带等号 ',
        { code: '<=' },
        '，相等的旧下标更早过期，留着没意义。',
      ],
      [
        '第 3 块把 ',
        { code: 'i' },
        ' 从队尾放进去，此时队首一定就是当前窗口的最大值。第 4 块的 ',
        { red: 'if (i + 1 >= k)' },
        ' 别漏掉：前 ',
        { code: 'k - 1' },
        ' 步窗口还没凑齐，不能急着写结果；写入位置是 ',
        { code: 'res[i - k + 1]' },
        '。',
      ],
    ],
    dataStructures: {
      relatedDs: 'stack-queue',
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
          tip: ['过期条件为 ', { code: 'peekFirst() < i - k + 1' }, '。'],
        },
        {
          method: 'deque.peekLast() / deque.pollLast()',
          structure: 'ArrayDeque（队尾）',
          action: '淘汰队尾更小或相等的旧下标',
          complexity: 'O(1)',
          tip: ['配合 ', { code: 'while' }, ' 维持队列对应值严格递减。'],
        },
        {
          method: 'deque.offerLast(i)',
          structure: 'ArrayDeque（队尾）',
          action: '当前下标入队尾',
          complexity: 'O(1)',
          tip: ['统一用 First/Last 后缀方法，不要和栈方法混写。'],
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
    code: {
      approach: '左端点排序 + 双变量暂存',
      java: `import java.util.*;

class Solution {
    public int[][] merge(int[][] intervals) {
        // 1. 按左端点升序排序
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));

        List<int[]> mergeList = new ArrayList<>();
        int start = intervals[0][0];
        int end = intervals[0][1];

        // 2. 逐个判断是否与当前暂存区间重叠
        for (int i = 1; i < intervals.length; i++) {
            if (intervals[i][0] <= end) {
                end = Math.max(end, intervals[i][1]);
            } else {
                mergeList.add(new int[]{start, end});
                start = intervals[i][0];
                end = intervals[i][1];
            }
        }

        // 3. 补录最后一段并转为二维数组
        mergeList.add(new int[]{start, end});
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
    walkthrough: [
      [
        '输入区间是乱序的，第 1 块先按左端点升序排序，排序后可能重叠的区间一定会排到一起。比较器习惯写 ',
        { term: '比较器防溢出' },
        ' ',
        { code: 'Integer.compare(a[0], b[0])' },
        '，比直接相减更稳妥。',
      ],
      [
        '接着用 ',
        { code: 'start' },
        ' 和 ',
        { code: 'end' },
        ' 暂存当前正在合并的区间，初值取第 0 个区间，循环从 ',
        { code: 'i = 1' },
        ' 开始。第 2 块里的判断条件要带等号 ',
        { red: 'intervals[i][0] <= end' },
        '，因为像 ',
        { code: '[1, 4]' },
        ' 和 ',
        { code: '[4, 5]' },
        ' 端点相接也算重叠。重叠时更新右端点必须用 ',
        { code: 'Math.max(end, intervals[i][1])' },
        '，不能直接赋值，防止前一段完全包住后一段（如 ',
        { code: '[1, 10]' },
        ' 遇上 ',
        { code: '[2, 5]' },
        '）时把右端改小。',
      ],
      [
        '最容易漏掉的是第 3 块的 ',
        { red: 'mergeList.add(new int[]{start, end})' },
        '：循环里只在遇到断开区间时才把上一段存进列表，所以退出循环时手里一定还攥着最后一段没入列，必须补这一句。最后通过 ',
        { term: 'toArray转换' },
        ' 把动态列表转回 ',
        { code: 'int[][]' },
        '。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]))',
          structure: 'Arrays',
          action: '二维数组按左端点升序',
          complexity: 'O(n log n)',
          tip: ['int[][] 本质是对象数组，支持传入 Lambda 比较器。'],
        },
        {
          method: 'mergeList.toArray(new int[mergeList.size()][])',
          structure: 'List → Array',
          action: 'List<int[]> 转 int[][]',
          complexity: 'O(n)',
          tip: ['结果条数未知时，先用 ', { code: 'List<int[]>' }, ' 收集，返回前转数组。'],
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
            // 1. 上边：左 -> 右
            for (int j = left; j <= right && res.size() < total; j++) res.add(matrix[top][j]);
            top++;

            // 2. 右边：上 -> 下
            for (int i = top; i <= bottom && res.size() < total; i++) res.add(matrix[i][right]);
            right--;

            // 3. 下边：右 -> 左
            for (int j = right; j >= left && res.size() < total; j--) res.add(matrix[bottom][j]);
            bottom--;

            // 4. 左边：下 -> 上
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
    walkthrough: [
      [
        '用 ',
        { code: 'top / bottom / left / right' },
        ' 四个闭区间端点框住还没走过的矩形区域，比开 ',
        { code: 'boolean[][] visited' },
        ' 省空间也不容易转向出错。因为四个边界都是闭区间端点，所以四条边的循环条件全带等号（',
        { code: '<=' },
        ' 或 ',
        { code: '>=' },
        '）。',
      ],
      [
        '外层 ',
        { code: 'while' },
        ' 按“上边→右边→下边→左边”的顺序走完一圈，每走完一条边立刻把对应边界往里缩一格（',
        { code: 'top++' },
        '、',
        { code: 'right--' },
        '、',
        { code: 'bottom--' },
        '、',
        { code: 'left++' },
        '），这样四个拐角元素不会重复访问。',
      ],
      [
        '每条边的 ',
        { code: 'for' },
        ' 条件里都加了 ',
        { red: '&& res.size() < total' },
        '，这是防非方阵越界的关键：比如单行矩阵 ',
        { code: '[[1, 2, 3]]' },
        '，第 1 块走完就收齐了全部元素，但 ',
        { code: 'bottom' },
        ' 还没动，如果不加这个刹车条件，第 3 块会沿着 ',
        { code: 'bottom' },
        ' 倒着再扫一遍。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'matrix.length / matrix[0].length',
          structure: 'int[][]',
          action: '获取行数 m 与列数 n',
          complexity: 'O(1)',
          tip: ['外层长度是行数 ', { code: 'm' }, '，内层长度是列数 ', { code: 'n' }, '，初始化 bottom 和 right 时别写反。'],
        },
        {
          method: 'res.size() < total',
          structure: 'ArrayList',
          action: '统一拦截四条边的越界与重走',
          complexity: 'O(1)',
          tip: ['比分别写 ', { code: 'if (top <= bottom)' }, ' 和 ', { code: 'if (left <= right)' }, ' 更不容易漏。'],
        },
      ],
    },
  },
];
