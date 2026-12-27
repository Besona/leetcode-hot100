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
    mantra: '排序字符串当钥匙，computeIfAbsent 开 list 往里塞',
    tags: ['哈希表', '字符串排序', '分组聚合'],
    brief: {
      summary: [
        '给你一个字符串数组 ',
        { code: 'strs' },
        '，将所有',
        { strong: '字母组成相同、顺序不同' },
        '的字符串归到同一组并返回（顺序任意）。',
      ],
      example: {
        input: 'strs = ["eat","tea","tan","ate","nat","bat"]',
        output: '[["bat"],["nat","tan"],["ate","eat","tea"]]',
        note: '"eat" / "tea" / "ate" 排序后都是 "aet"，自然落进同一组。',
      },
      constraints: ['1 ≤ strs.length ≤ 10⁴', '仅小写英文字母', '返回顺序任意'],
    },
    derivation: {
      steps: [
        { label: '痛点', title: '分组缺统一身份', sub: '两两比对 O(n²k)' },
        { label: '洞察', title: '排序消除顺序', sub: '异位词排序后完全相同', accent: 'blue' },
        { label: '结构', title: 'HashMap 聚合', sub: 'Key=排序串, Val=原串列表', accent: 'red' },
        { label: '收尾', title: '取出全部组', sub: 'new ArrayList<>(map.values())' },
      ],
      bullets: [
        ['分组题的通用套路：为等价元素设计一个', { strong: '规范唯一 Key' }, '，再用 ', { code: 'HashMap<Key, List>' }, ' 按 Key 归组。'],
        ['把每个单词拆成 ', { code: 'char[]' }, ' 排序后再拼回 ', { code: 'String' }, '，就是最简洁零碰撞的分组钥匙。'],
      ],
    },
    pitfalls: {
      items: [
        {
          label: 'Java 字符串不可变',
          title: '不能直接对 String 排序',
          body: [
            '必须先 ',
            { code: 's.toCharArray()' },
            ' 转字符数组，调用 ',
            { code: 'Arrays.sort(chars)' },
            ' 原地排序，再用 ',
            { code: 'new String(chars)' },
            ' 构造 Key。',
          ],
          warning: ['切忌用 ', { code: 'chars.toString()' }, '！数组直接 ', { code: 'toString()' }, ' 返回的是内存地址（如 ', { code: '[C@1b6d3586' }, '），不是字符串内容。'],
        },
        {
          label: '返回值类型',
          title: 'map.values() 不能直接当 List 返回',
          body: [
            { code: 'map.values()' },
            ' 返回类型是 ',
            { code: 'Collection<List<String>>' },
            '，需包装一层 ',
            { code: 'new ArrayList<>(map.values())' },
            '。',
          ],
        },
      ],
    },
    dataStructures: {
      lead: ['本题高频组合：', { code: 'HashMap' }, ' 分组 API + ', { code: 'String / char[]' }, ' 排序三连：'],
      methods: [
        {
          method: 'map.computeIfAbsent(key, k -> new ArrayList<>())',
          structure: 'HashMap',
          action: '查-建-取三合一',
          complexity: 'O(1)',
          tip: [{ term: 'computeIfAbsent' }, '：Key 不存在就新建 List 并放入，存在直接返回旧 List，紧接着链式 ', { code: '.add(s)' }, '。'],
        },
        {
          method: 'new ArrayList<>(map.values())',
          structure: 'HashMap',
          action: '提取全部分组值',
          complexity: 'O(n)',
          tip: ['将 ', { code: 'Collection' }, ' 视图转成题目要求的 ', { code: 'List<List<String>>' }, '。'],
        },
        {
          method: 's.toCharArray() / Arrays.sort(chars) / new String(chars)',
          structure: 'String & Arrays',
          action: '字符串按字典序重排',
          complexity: 'O(k log k)',
          tip: ['对 ', { code: 'char[]' }, ' 原地按 ASCII 升序排序，再构造回字符串作 Key。'],
        },
      ],
    },
    code: {
      approach: 'HashMap + 排序字符串作 Key（推荐）',
      java: `import java.util.*;

class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        // Key: 排序后的规范字符串, Value: 对应的原异位词列表
        Map<String, List<String>> map = new HashMap<>();

        for (String s : strs) {
            char[] chars = s.toCharArray();
            Arrays.sort(chars);
            String key = new String(chars); // 严禁写 chars.toString()

            // Key 不存在则开新列表，存在则直接取出并追加当前字符串
            map.computeIfAbsent(key, k -> new ArrayList<>()).add(s);
        }

        return new ArrayList<>(map.values());
    }
}`,
      complexityNote: [
        '设数组长 n、单词最大长 k：时间 ',
        { strong: 'O(nk log k)' },
        '（每个串排序 O(k log k)），空间 ',
        { strong: 'O(nk)' },
        '（哈希表存全部字符串）。',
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
    mantra: '排序固定第一个，左右指针夹逼找，三处去重是精髓',
    tags: ['排序', '对撞双指针', '去重'],
    brief: {
      summary: [
        '给你一个整数数组 ',
        { code: 'nums' },
        '，找出所有下标互不相同且满足 ',
        { strong: 'nums[i] + nums[j] + nums[k] == 0' },
        ' 的',
        { red: '不重复' },
        '三元组。',
      ],
      example: {
        input: 'nums = [-1, 0, 1, 2, -1, -4]',
        output: '[[-1, -1, 2], [-1, 0, 1]]',
        note: '排序后为 [-4, -1, -1, 0, 1, 2]，相同元素相邻便于去重。',
      },
      constraints: ['3 ≤ n ≤ 3000', '结果不能含重复三元组', '顺序任意'],
    },
    derivation: {
      steps: [
        { label: '降维', title: '固定 nums[i]', sub: '三数 → 找两数和 = -nums[i]' },
        { label: '前提', title: '先排序', sub: '解锁单调性 + 相邻去重', accent: 'blue' },
        { label: '夹逼', title: '对撞双指针', sub: '小移 left / 大移 right', accent: 'blue' },
        { label: '去重', title: '三处跳过同值', sub: '固定数 i + 命中后左右针', accent: 'red' },
      ],
      bullets: [
        ['排序一举两得：既让 ', { term: '对撞双指针' }, ' 能按大小决定移动方向，又把相同元素聚到一起，顺手解决去重。'],
        ['外层只需循环到 ', { code: 'n - 3' }, '（给 ', { code: 'left' }, ' 和 ', { code: 'right' }, ' 留 2 个位置），若 ', { code: 'nums[i] > 0' }, ' 还可直接 ', { code: 'break' }, ' 剪枝。'],
      ],
    },
    pitfalls: {
      items: [
        {
          label: '核心疑惑',
          title: '为什么 sum < 0 / sum > 0 分支里不能顺手去重？',
          body: [
            '去重的目的是',
            { strong: '不重复收录同一组答案' },
            '，而不是禁止答案内部含相同元素！反例：',
            { code: '[0, 0, 0]' },
            '、',
            { code: '[-2, 1, 1]' },
            ' 恰恰需要 ',
            { code: 'left' },
            ' 和 ',
            { code: 'right' },
            ' 取到相同数值。没命中答案前不能贸然跳过。',
          ],
          warning: ['严格遵守 ', { term: '三处去重' }, '：固定数 i 一处，命中 sum == 0 后 left / right 各一处。'],
        },
        {
          label: '首元素边界',
          title: '固定数 i 对比的是 nums[i - 1]，不是 nums[i + 1]',
          body: [
            '必须写 ',
            { code: 'if (i > 0 && nums[i] == nums[i - 1]) continue;' },
            '。如果和 ',
            { code: 'nums[i + 1]' },
            ' 比，会把 ',
            { code: '[-1, -1, 2]' },
            ' 里第一个 ',
            { code: '-1' },
            ' 给提前杀掉！',
          ],
        },
      ],
    },
    dataStructures: {
      methods: [
        {
          method: 'Arrays.sort(nums)',
          structure: 'Arrays',
          action: '原数组升序排序',
          complexity: 'O(n log n)',
          tip: ['基本类型 ', { code: 'int[]' }, ' 使用双轴快排，额外递归栈空间 O(log n)。'],
        },
        {
          method: 'Arrays.asList(a, b, c)',
          structure: 'Arrays',
          action: '一行构造三元组 List',
          complexity: 'O(1)',
          tip: ['返回定长 List 供 ', { code: 'answer.add(...)' }, ' 使用；注意它不支持后续 ', { code: 'add/remove' }, '。'],
        },
      ],
    },
    code: {
      approach: '排序 + 对撞双指针 + 三处去重（最优）',
      java: `import java.util.*;

class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        Arrays.sort(nums); // 1. 先排序：解锁双指针单调性 + 相同元素相邻去重
        List<List<Integer>> ans = new ArrayList<>();

        for (int i = 0; i < nums.length - 2; i++) {
            if (nums[i] > 0) break;                         // 剪枝：最小数已 > 0，不可能凑出 0
            if (i > 0 && nums[i] == nums[i - 1]) continue;  // 去重 ①：跳过相同固定数

            int left = i + 1, right = nums.length - 1;
            while (left < right) {
                int sum = nums[i] + nums[left] + nums[right];
                if (sum == 0) {
                    ans.add(Arrays.asList(nums[i], nums[left], nums[right]));
                    // 去重 ②③：仅在命中答案后跳过相邻重复值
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
    mantra: '右指针探路，遇重左缩窗，HashSet 维护无重复',
    tags: ['滑动窗口', '双指针', 'HashSet'],
    brief: {
      summary: [
        '给你一个字符串 ',
        { code: 's' },
        '，找出其中',
        { strong: '不含重复字符的最长连续子串' },
        '的长度。',
      ],
      example: {
        input: 's = "abcabcbb"',
        output: '3',
        note: '最长无重复子串为 "abc"，长度为 3。',
      },
      constraints: ['0 ≤ s.length ≤ 5×10⁴', '含字母、数字、符号和空格（非仅小写字母）'],
    },
    derivation: {
      steps: [
        { label: '题眼', title: '最长 + 连续子串', sub: '直接锁定滑动窗口' },
        { label: '判重', title: 'HashSet 维护窗口', sub: 'O(1) contains/add/remove', accent: 'blue' },
        { label: '缩窗', title: '遇重 while 左缩', sub: '左指针只进不退', accent: 'red' },
        { label: '结算', title: '更新最大长度', sub: 'right - left + 1' },
      ],
      bullets: [
        ['左指针永不回退：一旦窗口因重复非法，包含旧重复字符的更靠左起点都不可能更长，因此两指针各最多走 n 步 → 严格 O(n)。'],
        ['只需判断字符“在不在当前窗口内”，用 ', { term: 'HashSet' }, ' 最直白干净。'],
      ],
    },
    pitfalls: {
      items: [
        {
          label: '循环条件坑',
          title: '缩窗必须用 while，不能用 if',
          body: [
            '如 ',
            { code: '"abba"' },
            ' 扫到第二个 ',
            { code: 'b' },
            ' 时，窗口里是 ',
            { code: '{a, b}' },
            '，必须连续删掉 ',
            { code: 'a' },
            ' 和旧 ',
            { code: 'b' },
            ' 才能合法，单次 ',
            { code: 'if' },
            ' 删不干净。',
          ],
        },
        {
          label: '右边界与字符集',
          title: 'right < s.length() 且勿硬套 int[26]',
          body: [
            '右指针必须走到 ',
            { code: 's.length() - 1' },
            '（即 ',
            { code: 'right < s.length()' },
            '，不是 ',
            { code: 'length - 1' },
            '）；另外本题包含空格和符号，用 ',
            { code: 'HashSet<Character>' },
            '（或 ',
            { code: 'int[128]' },
            '），不要写死 ',
            { code: 'int[26]' },
            '。',
          ],
        },
      ],
    },
    dataStructures: {
      methods: [
        {
          method: 'set.contains(c)',
          structure: 'HashSet',
          action: '判断字符是否已在窗口中',
          complexity: 'O(1)',
          tip: ['配合 ', { code: 'while' }, ' 持续驱逐左侧字符直到无重复。'],
        },
        {
          method: 'set.add(c) / set.remove(c)',
          structure: 'HashSet',
          action: '右扩入窗 / 左缩出窗',
          complexity: 'O(1)',
          tip: ['每个字符最多入 Set 一次、出 Set 一次，总操作 ≤ 2n。'],
        },
        {
          method: 's.charAt(index)',
          structure: 'String',
          action: '按下标取字符',
          complexity: 'O(1)',
          tip: ['Java 字符串不能像数组一样写 ', { code: 's[i]' }, '，必须调用 ', { code: 's.charAt(i)' }, '。'],
        },
      ],
    },
    code: {
      approach: '变长滑动窗口 + HashSet（推荐）',
      java: `import java.util.*;

class Solution {
    public int lengthOfLongestSubstring(String s) {
        Set<Character> window = new HashSet<>();
        int left = 0, maxLen = 0;

        for (int right = 0; right < s.length(); right++) { // 注意是 < s.length()
            char c = s.charAt(right);
            // 只要窗口里还有当前字符，就不断从左侧移除并右移 left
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
        '（左右指针单调前进，每个字符进出 Set 各至多一次）；空间 ',
        { strong: 'O(min(n, |Σ|))' },
        '（字符集大小上限）。',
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
    mantra: '队列存下标，维护递减序，队首即最大，左出右进淘汰小',
    tags: ['单调队列', 'ArrayDeque', '滑动窗口'],
    brief: {
      summary: [
        '给你整数数组 ',
        { code: 'nums' },
        ' 和大小为 ',
        { code: 'k' },
        ' 的滑动窗口（每次右移 1 格），返回每个窗口内的',
        { strong: '最大值' },
        '组成的数组。',
      ],
      example: {
        input: 'nums = [1,3,-1,-3,5,3,6,7], k = 3',
        output: '[3, 3, 5, 5, 6, 7]',
        note: '结果数组长度固定为 n - k + 1。',
      },
      constraints: ['1 ≤ n ≤ 10⁵（暴力 O(nk) 必超时）', '1 ≤ k ≤ n'],
    },
    derivation: {
      steps: [
        { label: '痛点', title: '最大值会滑出窗口', sub: '单变量失效，暴力 O(nk)' },
        { label: '工具', title: '单调递减双端队列', sub: '队首永远当前最大', accent: 'blue' },
        { label: '核心', title: '队列存下标', sub: '既能取值又能判过期', accent: 'red' },
        { label: '步骤', title: '左踢过期 → 右踢弱者', sub: '入队后窗口成型取队首' },
      ],
      bullets: [
        ['凡是比新元素小（或相等）的旧元素，既比新元素弱、又比新元素先滑出窗口，', { strong: '永远不可能成为未来任何窗口的最大值' }, '，直接从队尾淘汰。'],
        ['每个下标至多入队一次、出队一次，整体严格 ', { blue: 'O(n)' }, '。'],
      ],
    },
    pitfalls: {
      items: [
        {
          label: '核心设计',
          title: '为什么必须存「下标」而不是存「数值」？',
          body: [
            '存下标一箭双雕：用 ',
            { code: 'nums[idx]' },
            ' 比较数值大小，同时用 ',
            { code: 'deque.peekFirst() < i - k + 1' },
            ' 精准判断队首是否已经滑出窗口左边界（若存数值，窗口有重复最大值时分不清该不该踢）。',
          ],
        },
        {
          label: '双端队列选型',
          title: '为什么普通 Queue 不行，必须用 Deque（ArrayDeque）？',
          body: [
            '单调队列需要',
            { strong: '两端同时操作' },
            '：队首淘汰过期下标（',
            { code: 'pollFirst' },
            '），队尾淘汰比当前小的候选（',
            { code: 'pollLast' },
            '）并入队新下标（',
            { code: 'offerLast' },
            '）。',
          ],
          warning: ['切勿写混方法名！固定背熟双端四件套：', { code: 'peekFirst / pollFirst / peekLast / pollLast / offerLast' }, '。'],
        },
      ],
    },
    dataStructures: {
      lead: ['本题是 ', { term: 'ArrayDeque' }, ' 当作', { term: '单调队列' }, '使用的教科书范本：'],
      methods: [
        {
          method: 'Deque<Integer> deque = new ArrayDeque<>()',
          structure: 'ArrayDeque',
          action: '创建双端队列',
          complexity: 'O(1)',
          tip: ['比 ', { code: 'LinkedList' }, ' 内存更连续、速度更快；不支持存 ', { code: 'null' }, '。'],
        },
        {
          method: 'deque.peekFirst() / deque.pollFirst()',
          structure: 'ArrayDeque（队首）',
          action: '查看 / 淘汰过期最大下标',
          complexity: 'O(1)',
          tip: ['过期条件：', { code: 'deque.peekFirst() < i - k + 1' }, '（等价于 ', { code: '<= i - k' }, '）。'],
        },
        {
          method: 'deque.peekLast() / deque.pollLast()',
          structure: 'ArrayDeque（队尾）',
          action: '维护非严格递减，踢出弱者',
          complexity: 'O(1)',
          tip: ['循环淘汰条件：', { code: 'nums[deque.peekLast()] <= nums[i]' }, '。'],
        },
        {
          method: 'deque.offerLast(i)',
          structure: 'ArrayDeque（队尾）',
          action: '当前下标入队尾',
          complexity: 'O(1)',
          tip: ['淘汰完更弱元素后，当前下标必是队尾最小，安全入队。'],
        },
      ],
    },
    code: {
      approach: '单调递减双端队列（ArrayDeque 存下标，最优）',
      java: `import java.util.*;

class Solution {
    public int[] maxSlidingWindow(int[] nums, int k) {
        Deque<Integer> deque = new ArrayDeque<>(); // 存下标，对应值从队首到队尾递减
        int n = nums.length;
        int[] res = new int[n - k + 1];

        for (int i = 0; i < n; i++) {
            // 1. 队首下标已滑出当前窗口 [i - k + 1, i]，从队首淘汰
            if (!deque.isEmpty() && deque.peekFirst() < i - k + 1) {
                deque.pollFirst();
            }

            // 2. 维护递减性：队尾所有 <= 当前值的下标永无出头之日，全部淘汰
            while (!deque.isEmpty() && nums[deque.peekLast()] <= nums[i]) {
                deque.pollLast();
            }

            // 3. 当前下标入队尾
            deque.offerLast(i);

            // 4. 窗口满 k 个后，队首即当前窗口最大值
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
        '（每个下标至多入队/出队各 1 次）；额外空间 ',
        { strong: 'O(k)' },
        '（队列最多存 k 个下标，不计输出数组）。',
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
    mantra: '左端排序定基调，双变量暂存；相交扩尾不交结算，循环结束补一刀',
    tags: ['数组', '排序', '贪心'],
    brief: {
      summary: [
        '给定区间数组 ',
        { code: 'intervals' },
        '（每个元素为 ',
        { code: '[start, end]' },
        '），合并所有重叠区间（端点相接也算重叠），返回互不重叠的结果数组。',
      ],
      example: {
        input: 'intervals = [[1,3],[2,6],[8,10],[15,18]]',
        output: '[[1,6],[8,10],[15,18]]',
        note: '[1,3] 与 [2,6] 重叠合并为 [1,6]。',
      },
      constraints: ['1 ≤ n ≤ 10⁴', '输入区间无序', '端点相接如 [1,4],[4,5] 算重叠'],
    },
    derivation: {
      steps: [
        { label: '破局', title: '按左端点升序排', sub: '重叠区间必然相邻', accent: 'blue' },
        { label: '暂存', title: '维护 [start, end]', sub: '表示当前合并中的区间' },
        { label: '决策', title: 'curStart <= end?', sub: '重叠扩右端，断开则结算', accent: 'blue' },
        { label: '收尾', title: '循环外补一刀', sub: '别漏最后一组 [start, end]', accent: 'red' },
      ],
      bullets: [
        ['排序后左端点单调递增，判断是否重叠简化成唯一条件：', { code: 'intervals[i][0] <= end' }, '。'],
        ['合并时右端点必须取 ', { code: 'Math.max(end, intervals[i][1])' }, '，防止前一个区间完全包住后一个区间（如 ', { code: '[1,10]' }, ' 和 ', { code: '[2,5]' }, '）。'],
      ],
    },
    pitfalls: {
      items: [
        {
          label: '漏收尾坑',
          title: '为什么循环结束后必须再 add 一次？',
          body: [
            '循环内只在',
            { strong: '遇到新断开的区间时才结算上一段' },
            '，并立刻开启新的 ',
            { code: '[start, end]' },
            '。因此循环正常结束时，手里一定还攥着最后一段尚未入列的区间，必须补一句 ',
            { code: 'mergeList.add(new int[]{start, end})' },
            '。',
          ],
        },
        {
          label: '比较器规范',
          title: '二维数组排序推荐用 Integer.compare',
          body: [
            '写成 ',
            { code: 'Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]))' },
            '，养成 ',
            { term: '比较器防溢出' },
            ' 的习惯，遇到含负数的区间题也绝不翻车。',
          ],
        },
      ],
    },
    dataStructures: {
      methods: [
        {
          method: 'Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]))',
          structure: 'Arrays',
          action: '二维数组按第 0 列升序',
          complexity: 'O(n log n)',
          tip: ['int[][] 本质是对象数组，支持传入 Lambda 自定义比较器。'],
        },
        {
          method: 'mergeList.toArray(new int[mergeList.size()][])',
          structure: 'List → Array',
          action: 'List<int[]> 转 int[][]',
          complexity: 'O(n)',
          tip: [{ term: 'toArray转换' }, '：结果条数事先未知时，先用 ', { code: 'List<int[]>' }, ' 收集，返回前一行转二维数组。'],
        },
      ],
    },
    code: {
      approach: '左端点排序 + 双变量暂存贪心（最优）',
      java: `import java.util.*;

class Solution {
    public int[][] merge(int[][] intervals) {
        // 1. 按区间左端点升序排序
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));

        List<int[]> mergeList = new ArrayList<>();
        int start = intervals[0][0];
        int end = intervals[0][1];

        for (int i = 1; i < intervals.length; i++) {
            if (intervals[i][0] <= end) {
                // 有重叠：贪心向右扩展右端点（注意取 max 防被包含）
                end = Math.max(end, intervals[i][1]);
            } else {
                // 无重叠：结算前一段，开启新一段
                mergeList.add(new int[]{start, end});
                start = intervals[i][0];
                end = intervals[i][1];
            }
        }

        // 2. 补一刀：别忘了把循环结束时手里最后一段装进结果集
        mergeList.add(new int[]{start, end});
        return mergeList.toArray(new int[mergeList.size()][]);
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n log n)' },
        '（瓶颈在排序，扫描合并仅 O(n)）；不计输出空间为 ',
        { strong: 'O(log n)' },
        '（排序栈）。',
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
    mantra: '四边界框定未走区，右下左上逐边收，每步判总量防越界',
    tags: ['矩阵模拟', '边界收缩'],
    brief: {
      summary: [
        '给你一个 ',
        { code: 'm × n' },
        ' 矩阵 ',
        { code: 'matrix' },
        '，按',
        { strong: '顺时针螺旋顺序' },
        '返回矩阵中的所有元素。',
      ],
      example: {
        input: 'matrix = [[1,2,3],[4,5,6],[7,8,9]]',
        output: '[1,2,3,6,9,8,7,4,5]',
        note: '先剥最外一圈（右→下→左→上），再向内收缩继续剥。',
      },
      constraints: ['1 ≤ m, n ≤ 10', '非方阵、单行、单列都要兼容', 'O(1) 额外空间'],
    },
    derivation: {
      steps: [
        { label: '建模', title: '逐层剥洋葱', sub: '不需要 visited 数组' },
        { label: '墙体', title: '四边界框范围', sub: 'top / bottom / left / right', accent: 'blue' },
        { label: '收缩', title: '走完一边缩一格', sub: 'top++ / right-- / bottom-- / left++', accent: 'blue' },
        { label: '防越界', title: '每边判总量', sub: 'res.size() < m * n 立刻止步', accent: 'red' },
      ],
      bullets: [
        ['用 4 个整型边界隐式表示“未访问区域”，比维护 ', { code: 'boolean[][] visited' }, ' 更省空间且逻辑干净。'],
        ['按固定顺序走四条边：上边（左→右）→ 右边（上→下）→ 下边（右→左）→ 左边（下→上）。'],
      ],
    },
    pitfalls: {
      items: [
        {
          label: '最高频 Bug',
          title: '单行或单列矩阵为什么会重复遍历？',
          body: [
            '如 ',
            { code: '[[1, 2, 3]]' },
            ' 走完第 1 条边后元素已全部收齐且 ',
            { code: 'top' },
            ' 越过了 ',
            { code: 'bottom' },
            '；若不加停机保护，第 3 条边（右→左）会沿着 ',
            { code: 'bottom' },
            ' 倒着再扫一遍！',
          ],
          warning: ['最省心零出错写法：四条边的 ', { code: 'for' }, ' 条件全部加上 ', { code: '&& res.size() < m * n' }, '，凑齐总量瞬间刹停。'],
        },
      ],
    },
    dataStructures: {
      methods: [
        {
          method: 'matrix.length / matrix[0].length',
          structure: 'int[][] 二维数组',
          action: '获取行数 m 与列数 n',
          complexity: 'O(1)',
          tip: ['行数是外层长度 ', { code: 'm' }, '，列数是内层长度 ', { code: 'n' }, '，不要写反。'],
        },
        {
          method: 'res.size() < m * n',
          structure: 'ArrayList',
          action: '精准控制螺旋终止',
          complexity: 'O(1)',
          tip: ['作为 ', { term: '边界收缩' }, ' 的统一刹车阀，天然免疫单行、单列、奇数中心点等所有奇葩形状。'],
        },
      ],
    },
    code: {
      approach: '四边界收缩模拟（O(1) 额外空间，推荐）',
      java: `import java.util.*;

class Solution {
    public List<Integer> spiralOrder(int[][] matrix) {
        List<Integer> res = new ArrayList<>();
        int m = matrix.length, n = matrix[0].length;
        int top = 0, bottom = m - 1, left = 0, right = n - 1;
        int total = m * n;

        while (res.size() < total) {
            // 1. 上边：从左到右
            for (int j = left; j <= right && res.size() < total; j++) res.add(matrix[top][j]);
            top++;

            // 2. 右边：从上到下
            for (int i = top; i <= bottom && res.size() < total; i++) res.add(matrix[i][right]);
            right--;

            // 3. 下边：从右到左
            for (int j = right; j >= left && res.size() < total; j--) res.add(matrix[bottom][j]);
            bottom--;

            // 4. 左边：从下到上
            for (int i = bottom; i >= top && res.size() < total; i--) res.add(matrix[i][left]);
            left++;
        }
        return res;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(m × n)' },
        '（每个格子恰好访问一次）；额外空间 ',
        { strong: 'O(1)' },
        '（仅 4 个边界变量，不计输出列表）。',
      ],
    },
  },
];
