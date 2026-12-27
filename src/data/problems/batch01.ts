import { ProblemHandout } from '../../types';

export const BATCH_01_PROBLEMS: ProblemHandout[] = [
  // 1. Hash -> #1 两数之和
  {
    id: 1,
    topicId: 1,
    title: '两数之和',
    enTitle: 'Two Sum',
    difficulty: '简单',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    tags: ['哈希表', '数组', '先查后存'],
    brief: {
      summary: [
        '给定整数数组 ',
        { code: 'nums' },
        ' 和目标值 ',
        { code: 'target' },
        '，找出和为 ',
        { code: 'target' },
        ' 的两个元素并返回它们的下标，同一元素不能重复使用。',
      ],
      example: {
        input: 'nums = [2, 7, 11, 15], target = 9',
        output: '[0, 1]',
        note: 'nums[0] + nums[1] == 9，返回两个下标即可，顺序任意。',
      },
      constraints: ['2 ≤ nums.length ≤ 10⁴', '只会存在一个有效答案', '返回顺序任意'],
    },
    code: {
      approach: 'HashMap 一次遍历（先查补数后存当前）',
      java: `import java.util.*;

class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();

        for (int i = 0; i < nums.length; i++) {
            // 1. 计算补数并先查表
            int complement = target - nums[i];
            if (map.containsKey(complement)) {
                return new int[]{map.get(complement), i};
            }

            // 2. 未命中再存入当前值与下标
            map.put(nums[i], i);
        }

        return new int[0];
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（单次遍历，哈希表读写平均 O(1)）；空间 ',
        { strong: 'O(n)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '题目要求返回下标，查补数时只知道数值不够，还得拿到对应位置，所以用 ',
        { code: 'HashMap<Integer, Integer>' },
        ' 存“数值 -> 下标”的映射。注意别把键值写反：查询入口是补数 ',
        { code: 'target - nums[i]' },
        '，所以 Key 必须是数组元素值，Value 才是下标。',
      ],
      [
        '循环内采用 ',
        { term: '先查后存' },
        '：第 1 块先看 ',
        { code: 'complement' },
        ' 是否已在表里，命中就立刻返回历史下标和当前下标 ',
        { code: 'i' },
        '；第 2 块未命中才把 ',
        { code: '(nums[i], i)' },
        ' 放进表里。',
        { red: '两块顺序不能倒过来' },
        '，否则像 ',
        { code: 'nums = [3, 2, 4], target = 6' },
        ' 走到第一个 ',
        { code: '3' },
        ' 时会先存入再查到自己，把同一个下标用两次。',
      ],
      [
        '如果数组里有重复值且正好凑成答案（如 ',
        { code: '[3, 3], target = 6' },
        '），第 2 个 ',
        { code: '3' },
        ' 在覆盖表里的旧值之前就会先查到下标 0 并返回，不会丢失答案。末尾的 ',
        { code: 'return new int[0]' },
        ' 用来满足 Java 编译器的返回值检查。',
      ],
    ],
    dataStructures: {
      relatedDs: 'map-set',
      methods: [
        {
          method: 'map.containsKey(complement)',
          structure: 'HashMap',
          action: '判断补数是否已出现',
          complexity: 'O(1)',
          tip: ['配合 ', { code: 'map.get(complement)' }, ' 取出补数对应的下标。'],
        },
        {
          method: 'map.put(nums[i], i)',
          structure: 'HashMap',
          action: '写入元素值与下标映射',
          complexity: 'O(1)',
          tip: ['放在 ', { code: 'containsKey' }, ' 判断之后，防止元素和自身配对。'],
        },
      ],
    },
  },

  // 1. Hash -> #128 最长连续序列
  {
    id: 128,
    topicId: 1,
    title: '最长连续序列',
    enTitle: 'Longest Consecutive Sequence',
    difficulty: '中等',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    tags: ['HashSet', '数组', '去重'],
    brief: {
      summary: [
        '给定未排序的整数数组 ',
        { code: 'nums' },
        '，在 O(n) 时间内找出数字连续的最长序列长度，元素无需在原数组中相邻。',
      ],
      example: {
        input: 'nums = [100, 4, 200, 1, 3, 2]',
        output: '4',
        note: '最长连续序列是 [1, 2, 3, 4]，长度为 4。',
      },
      constraints: ['0 ≤ nums.length ≤ 10⁵', '允许空数组和重复元素', '要求时间复杂度 O(n)'],
    },
    code: {
      approach: 'HashSet 去重 + 只从连续序列起点计数',
      java: `import java.util.*;

class Solution {
    public int longestConsecutive(int[] nums) {
        // 1. 全部放入 HashSet 去重并支持 O(1) 查询
        Set<Integer> set = new HashSet<>();
        for (int num : nums) {
            set.add(num);
        }

        int maxLength = 0;

        // 2. 遍历去重后的集合，只从起点向上计数
        for (int num : set) {
            if (!set.contains(num - 1)) {
                int cur = num;
                int length = 1;

                // 3. 持续向后扩展并更新最大长度
                while (set.contains(cur + 1)) {
                    cur++;
                    length++;
                }
                maxLength = Math.max(maxLength, length);
            }
        }
        return maxLength;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（每个数字至多进入内层 while 一次）；空间 ',
        { strong: 'O(n)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '题目要求 O(n)，排序会到 O(n log n)，因此第 1 块先把全部元素放进 ',
        { term: 'HashSet' },
        '。这里只需要判断某个数在不在、不需要存下标，用集合比 ',
        { code: 'HashMap' },
        ' 更轻，还能顺手去掉重复数字。',
      ],
      [
        '第 2 块用 ',
        { code: 'if (!set.contains(num - 1))' },
        ' 筛出连续序列的起点：如果 ',
        { code: 'num - 1' },
        ' 存在，说明 ',
        { code: 'num' },
        ' 属于某段更早开始的序列，直接跳过。这样每段连续数字只从最小值往后数一遍，整体均摊仍是 O(n)。',
      ],
      [
        '第 2 块有一个容易超时的小坑：',
        { red: '外层循环必须遍历 set，不要遍历原数组 nums' },
        '。如果原数组里同一个起点重复出现很多次，遍历 ',
        { code: 'nums' },
        ' 会把同一段序列反复数很多遍，最坏退化到 O(n²)。另外 ',
        { code: 'maxLength' },
        ' 初始为 0，输入空数组时直接返回 0。',
      ],
    ],
    dataStructures: {
      relatedDs: 'map-set',
      methods: [
        {
          method: 'set.add(num) / set.contains(x)',
          structure: 'HashSet',
          action: '去重存储与 O(1) 存在性查询',
          complexity: 'O(1)',
          tip: ['外层直接 ', { code: 'for (int num : set)' }, ' 遍历，避免重复起点反复计数。'],
        },
        {
          method: 'Math.max(maxLength, length)',
          structure: 'Math',
          action: '维护最长序列长度',
          complexity: 'O(1)',
          tip: ['只需在每段序列计数结束后更新一次。'],
        },
      ],
    },
  },

  // 2. 双指针 -> #283 移动零
  {
    id: 283,
    topicId: 2,
    title: '移动零',
    enTitle: 'Move Zeroes',
    difficulty: '简单',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    tags: ['快慢双指针', '原地交换', '数组'],
    brief: {
      summary: [
        '原地将数组 ',
        { code: 'nums' },
        ' 中的所有 0 移到末尾，同时保持其余非零元素的相对顺序不变。',
      ],
      example: {
        input: 'nums = [0, 1, 0, 3, 12]',
        output: '[1, 3, 12, 0, 0]',
        note: '非零元素 1、3、12 保持原先后顺序，0 全部落在末尾。',
      },
      constraints: ['1 ≤ nums.length ≤ 10⁴', '必须原地修改，不能复制数组', '元素可为负数'],
    },
    code: {
      approach: '同向快慢指针 + 原地交换',
      java: `class Solution {
    public void moveZeroes(int[] nums) {
        int slow = 0;

        for (int fast = 0; fast < nums.length; fast++) {
            // 1. 快指针找到非零元素，交换到慢指针位置
            if (nums[fast] != 0) {
                int temp = nums[slow];
                nums[slow] = nums[fast];
                nums[fast] = temp;

                // 2. 慢指针前进，维持 [0, slow) 全部非零
                slow++;
            }
        }
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（单次扫描，每次交换 O(1)）；空间 ',
        { strong: 'O(1)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '原地修改且要保留非零元素的相对顺序，适合用同向快慢双指针：',
        { code: 'fast' },
        ' 从左到右扫描全数组找非零数，',
        { code: 'slow' },
        ' 指向下一个非零数该落位的位置。循环过程中，',
        { code: '[0, slow)' },
        ' 永远是排好序的非零区，',
        { code: '[slow, fast)' },
        ' 是已经扫过的 0。',
      ],
      [
        '第 1 块用三行交换把非零元素挪到前面、同时把 ',
        { code: 'nums[slow]' },
        ' 处的 0 换到后面，一遍遍历就完成整理，省去末尾再补 0 的第二趟循环。还没遇到 0 时 ',
        { code: 'slow == fast' },
        '，自己和自己交换不影响结果，不用额外加分支判断。',
      ],
      [
        '写第 1、2 块时留意两处容易手滑的地方：判断条件是 ',
        { red: 'nums[fast] != 0，不要写成 > 0' },
        '（数组允许负数）；',
        { red: 'slow++ 必须放在 if 里面' },
        '，写到外面会让两根指针永远重合，数组纹丝不动。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'nums.length',
          structure: 'int[]',
          action: '获取数组长度作为 fast 上界',
          complexity: 'O(1)',
          tip: ['数组长度是字段 ', { code: 'length' }, '，没有括号。'],
        },
        {
          method: 'temp 交换 nums[slow] 与 nums[fast]',
          structure: '原地双指针',
          action: '单趟完成非零前移与零后移',
          complexity: 'O(1)',
          tip: ['比覆写后补零少一趟循环，且 ', { code: 'slow == fast' }, ' 时同样成立。'],
        },
      ],
    },
  },

  // 2. 双指针 -> #11 盛水最多的容器
  {
    id: 11,
    topicId: 2,
    title: '盛水最多的容器',
    enTitle: 'Container With Most Water',
    difficulty: '中等',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    tags: ['对撞双指针', '贪心', '数组'],
    brief: {
      summary: [
        '给定长度数组 ',
        { code: 'height' },
        '，任选两条垂线与 x 轴构成容器，求能盛水的最大面积。',
      ],
      example: {
        input: 'height = [1, 8, 6, 2, 5, 4, 8, 3, 7]',
        output: '49',
        note: '选下标 1（高 8）和下标 8（高 7），面积为 (8 - 1) × min(8, 7) = 49。',
      },
      constraints: ['2 ≤ height.length ≤ 10⁵', '0 ≤ height[i] ≤ 10⁴', '不能倾斜容器'],
    },
    code: {
      approach: '对撞双指针（每次移动较矮一侧）',
      java: `class Solution {
    public int maxArea(int[] height) {
        int left = 0, right = height.length - 1;
        int maxArea = 0;

        while (left < right) {
            // 1. 按当前左右边界计算面积并更新最大值
            int area = (right - left) * Math.min(height[left], height[right]);
            maxArea = Math.max(maxArea, area);

            // 2. 移动较矮的一侧，尝试换取更大有效高度
            if (height[left] < height[right]) {
                left++;
            } else {
                right--;
            }
        }
        return maxArea;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（两指针合计最多移动 n - 1 步）；空间 ',
        { strong: 'O(1)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '容器面积由 ',
        { code: '(right - left) * Math.min(height[left], height[right])' },
        ' 决定。采用 ',
        { term: '对撞双指针' },
        ' 从两端出发，先把宽度拉到最大，再逐步向中间收缩。注意宽度是两根垂线的坐标差 ',
        { red: 'right - left，不要错写成 right - left + 1' },
        '。',
      ],
      [
        '第 2 块为什么只动较矮的那一边？假设 ',
        { code: 'height[left] < height[right]' },
        '，此时高度已经被 ',
        { code: 'height[left]' },
        ' 卡住。如果向内移动较高的 ',
        { code: 'right' },
        '，宽度变小，新高度也绝不可能超过 ',
        { code: 'height[left]' },
        '，面积只会更小或不变；只有把 ',
        { code: 'left' },
        ' 往右移，才可能遇到更高的垂线来弥补宽度减少。',
      ],
      [
        '循环条件用 ',
        { red: 'while (left < right)' },
        ' 不加等号，因为两条边重合时宽度为 0。两侧等高时走 ',
        { code: 'else' },
        ' 分支移动 ',
        { code: 'right--' },
        '（或移动 ',
        { code: 'left++' },
        '）都安全：保留其中任意一根与更靠内的线配对，高度都不可能超过当前值且宽度更窄，不会错过最优解。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'Math.min(height[left], height[right])',
          structure: 'Math',
          action: '取左右垂线的较矮高度',
          complexity: 'O(1)',
          tip: ['有效盛水高度由较短一侧决定。'],
        },
        {
          method: 'Math.max(maxArea, area)',
          structure: 'Math',
          action: '滚动记录最大面积',
          complexity: 'O(1)',
          tip: ['面积非负，', { code: 'maxArea' }, ' 初始化为 0 即可。'],
        },
      ],
    },
  },

  // 2. 双指针 -> #42 接雨水
  {
    id: 42,
    topicId: 2,
    title: '接雨水',
    enTitle: 'Trapping Rain Water',
    difficulty: '困难',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    tags: ['对撞双指针', '数组', '动态最值'],
    brief: {
      summary: [
        '给定表示柱子高度的非负整数数组 ',
        { code: 'height' },
        '（每根柱宽为 1），计算下雨后全部凹槽一共能接多少单位雨水。',
      ],
      example: {
        input: 'height = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]',
        output: '6',
        note: '每个位置积水等于左右两侧最高柱的较小值减去当前柱高。',
      },
      constraints: ['1 ≤ height.length ≤ 2×10⁴', '0 ≤ height[i] ≤ 10⁵', '可用 O(1) 额外空间求解'],
    },
    code: {
      approach: '对撞双指针 + 动态维护左右最高柱',
      java: `class Solution {
    public int trap(int[] height) {
        int left = 0, right = height.length - 1;
        int leftMax = 0, rightMax = 0;
        int water = 0;

        while (left < right) {
            // 1. 左侧柱子更矮，左侧水位由 leftMax 唯一决定
            if (height[left] < height[right]) {
                if (height[left] >= leftMax) {
                    leftMax = height[left];
                } else {
                    water += leftMax - height[left];
                }
                left++;
            } else {
                // 2. 右侧柱子更矮或相等，右侧水位由 rightMax 唯一决定
                if (height[right] >= rightMax) {
                    rightMax = height[right];
                } else {
                    water += rightMax - height[right];
                }
                right--;
            }
        }
        return water;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（左右指针合走一遍数组）；空间 ',
        { strong: 'O(1)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '任意下标 ',
        { code: 'i' },
        ' 的积水量等于 ',
        { code: 'min(左侧最高, 右侧最高) - height[i]' },
        '。为了省去预处理左右最大值数组的 O(n) 空间，用 ',
        { term: '对撞双指针' },
        ' 从两端向中间走，并用 ',
        { code: 'leftMax' },
        ' 和 ',
        { code: 'rightMax' },
        ' 动态记录已经走过的左右最高柱。',
      ],
      [
        '第 1 块在 ',
        { code: 'height[left] < height[right]' },
        ' 时立刻结算 ',
        { code: 'left' },
        '：历史上的 ',
        { code: 'leftMax' },
        ' 每次更新都发生在对侧存在更高柱子的前提下，因此 ',
        { code: 'left' },
        ' 右侧一定存在不低于 ',
        { code: 'leftMax' },
        ' 的柱子（要么是当前的 ',
        { code: 'right' },
        '，要么是已扫过的 ',
        { code: 'rightMax' },
        '）。也就是说 ',
        { code: 'left' },
        ' 位置的水位只受 ',
        { code: 'leftMax' },
        ' 限制，不用等中间全部扫完就能直接结算。第 2 块对称地结算 ',
        { code: 'right' },
        '。',
      ],
      [
        '分支里有两个易错点：',
        { red: '先更新最大值或累加水量，最后再执行 left++ / right--' },
        '，提前移动指针会算错当前柱子；同时 ',
        { red: 'height[left] >= leftMax 时只能刷新 leftMax，不能累加差值' },
        '，否则会往 ',
        { code: 'water' },
        ' 里加上负数。循环用 ',
        { code: 'while (left < right)' },
        ' 即可，两指针最后相遇的位置必然是全局最高柱之一，本身不蓄水。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'left = 0, right = height.length - 1',
          structure: '对撞双指针',
          action: '从两端相向推进并逐格结算积水',
          complexity: 'O(n)',
          tip: ['每次只移动较矮一侧，每个下标至多处理一次。'],
        },
        {
          method: 'leftMax / rightMax',
          structure: '滚动状态变量',
          action: '替代 O(n) 前后缀最大值数组',
          complexity: 'O(1)',
          tip: ['输入高度全是非负整数，初值设为 0 即可。'],
        },
      ],
    },
  },

  // 3. 滑动窗口 -> #438 找到字符串中所有字母异位词
  {
    id: 438,
    topicId: 3,
    title: '找到字符串中所有字母异位词',
    enTitle: 'Find All Anagrams in a String',
    difficulty: '中等',
    timeComplexity: 'O(m + n)',
    spaceComplexity: 'O(1)',
    tags: ['定长滑窗', '频次数组', '字符串'],
    brief: {
      summary: [
        '给定两个小写字母字符串 ',
        { code: 's' },
        ' 和 ',
        { code: 'p' },
        '，找出 ',
        { code: 's' },
        ' 中所有 ',
        { code: 'p' },
        ' 的字母异位词子串，返回它们的起始下标。',
      ],
      example: {
        input: 's = "cbaebabacd", p = "abc"',
        output: '[0, 6]',
        note: '起始下标 0 的 "cba" 和起始下标 6 的 "bac" 都是 "abc" 的异位词。',
      },
      constraints: ['1 ≤ s.length, p.length ≤ 3×10⁴', 's 和 p 仅含小写英文字母', '返回顺序任意'],
    },
    code: {
      approach: '定长滑动窗口 + int[26] 频次数组',
      java: `import java.util.*;

class Solution {
    public List<Integer> findAnagrams(String s, String p) {
        List<Integer> ans = new ArrayList<>();
        int m = p.length(), n = s.length();
        if (n < m) return ans;

        // 1. 统计目标串 p 的字符频次
        int[] pCount = new int[26];
        int[] sCount = new int[26];
        for (int i = 0; i < m; i++) {
            pCount[p.charAt(i) - 'a']++;
        }

        int left = 0;
        for (int right = 0; right < n; right++) {
            // 2. 右端入窗，窗口超长时左端出窗
            sCount[s.charAt(right) - 'a']++;
            if (right - left + 1 > m) {
                sCount[s.charAt(left) - 'a']--;
                left++;
            }

            // 3. 窗口长度等于 m 时比对两个频次数组
            if (right - left + 1 == m && Arrays.equals(sCount, pCount)) {
                ans.add(left);
            }
        }
        return ans;
    }
}`,
      complexityNote: [
        '设 s 长 n、p 长 m：时间 ',
        { strong: 'O(m + 26n) = O(m + n)' },
        '；额外空间 ',
        { strong: 'O(1)' },
        '（两个定长 26 数组，不计输出列表）。',
      ],
    },
    walkthrough: [
      [
        '异位词要求子串长度固定等于 ',
        { code: 'p.length()' },
        ' 且各字母出现次数一致，因此用定长 ',
        { term: '滑动窗口' },
        ' 维护当前区间。因为题目保证全是小写字母，第 1 块用两个 ',
        { code: 'int[26]' },
        ' 配合 ',
        { code: 'c - \'a\'' },
        ' 代替 ',
        { code: 'HashMap' },
        '，更新和比对都更直接。',
      ],
      [
        '第 2 块每轮往窗口右端加 1 个字符，一旦闭区间长度 ',
        { code: 'right - left + 1 > m' },
        ' 就从左端移出 1 个字符。这里每轮最多超长 1 格，用 ',
        { code: 'if' },
        ' 就够了；注意 ',
        { red: '出窗必须先减频次 sCount[s.charAt(left) - \'a\']--，再执行 left++' },
        '，顺序写反会扣错字符。',
      ],
      [
        '第 3 块必须先确认 ',
        { code: 'right - left + 1 == m' },
        ' 再比较，防止前 ',
        { code: 'm - 1' },
        ' 步窗口还没凑齐。Java 里 ',
        { red: '比较两个数组内容要用 Arrays.equals(sCount, pCount)，不能写 sCount == pCount 或 sCount.equals(pCount)' },
        '，后两种比的都是数组对象地址，永远返回 false。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'new int[26] + (c - \'a\')',
          structure: '频次数组',
          action: '把小写字母映射到 0~25 槽位计数',
          complexity: 'O(1)',
          tip: ['字符集固定且较小时，优先用定长数组替代 HashMap。'],
        },
        {
          method: 'Arrays.equals(sCount, pCount)',
          structure: 'Arrays',
          action: '逐槽位比较两个 int[] 是否相等',
          complexity: 'O(26)',
          tip: ['数组没有重写 ', { code: 'equals' }, '，必须调用 ', { code: 'Arrays.equals' }, '。'],
        },
      ],
    },
  },

  // 4. 子串 -> #560 和为 K 的子数组
  {
    id: 560,
    topicId: 4,
    title: '和为 K 的子数组',
    enTitle: 'Subarray Sum Equals K',
    difficulty: '中等',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    tags: ['前缀和', '哈希表', '计数'],
    brief: {
      summary: [
        '给定整数数组 ',
        { code: 'nums' },
        '（可含负数与 0）和整数 ',
        { code: 'k' },
        '，统计连续非空子数组中元素和等于 ',
        { code: 'k' },
        ' 的个数。',
      ],
      example: {
        input: 'nums = [1, 1, 1], k = 2',
        output: '2',
        note: '区间 [0..1] 和 [1..2] 的元素和都为 2。',
      },
      constraints: ['1 ≤ nums.length ≤ 2×10⁴', '-1000 ≤ nums[i] ≤ 1000（含负数）', '-10⁷ ≤ k ≤ 10⁷'],
    },
    code: {
      approach: '前缀和 + HashMap 频次统计',
      java: `import java.util.*;

class Solution {
    public int subarraySum(int[] nums, int k) {
        // 1. 预置空前缀 (0 -> 1)，覆盖从下标 0 开始的子数组
        Map<Integer, Integer> map = new HashMap<>();
        map.put(0, 1);

        int sum = 0, count = 0;

        for (int num : nums) {
            // 2. 更新当前前缀和，先查历史中 sum - k 的出现次数
            sum += num;
            count += map.getOrDefault(sum - k, 0);

            // 3. 再将当前前缀和记入哈希表
            map.put(sum, map.getOrDefault(sum, 0) + 1);
        }
        return count;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（单次遍历，哈希表读写平均 O(1)）；空间 ',
        { strong: 'O(n)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '数组里可能出现负数，窗口右扩或左缩时区间和没有单调性，',
        { term: '滑动窗口' },
        ' 在这题会失效。改用 ',
        { term: '前缀和' },
        ' 后，以当前位置结尾且和为 ',
        { code: 'k' },
        ' 的子数组，等价于之前出现过多少次前缀和 ',
        { code: 'sum - k' },
        '。因为同一前缀和可能因负数或 0 多次出现，所以用 ',
        { code: 'HashMap' },
        ' 存出现次数。',
      ],
      [
        '第 1 块的 ',
        { red: 'map.put(0, 1) 最容易漏写' },
        '。它代表遍历开始前的空前缀和 0：如果某个合法子数组正好从下标 0 开始（比如 ',
        { code: 'nums = [3], k = 3' },
        '），查询 ',
        { code: 'sum - k = 0' },
        ' 时就靠这条预置记录计入答案。',
      ],
      [
        '第 2 块和第 3 块必须严格遵循 ',
        { term: '先查后存' },
        '：',
        { red: '先查 sum - k 累加到 count，再把当前 sum 写进 map' },
        '。若顺序反了，当 ',
        { code: 'k == 0' },
        ' 时当前前缀和会匹配到自己，把长度为 0 的空区间算进结果。两次读写都配合 ',
        { term: 'getOrDefault' },
        ' 省去判空分支。',
      ],
    ],
    dataStructures: {
      relatedDs: 'map-set',
      methods: [
        {
          method: 'map.getOrDefault(sum - k, 0)',
          structure: 'HashMap',
          action: '读取历史前缀和出现次数',
          complexity: 'O(1)',
          tip: ['键不存在时直接返回 0，不会触发空指针异常。'],
        },
        {
          method: 'map.put(sum, map.getOrDefault(sum, 0) + 1)',
          structure: 'HashMap',
          action: '累加当前前缀和频次',
          complexity: 'O(1)',
          tip: ['初始化别忘了先执行 ', { code: 'map.put(0, 1)' }, '。'],
        },
      ],
    },
  },

  // 4. 子串 -> #76 最小覆盖子串
  {
    id: 76,
    topicId: 4,
    title: '最小覆盖子串',
    enTitle: 'Minimum Window Substring',
    difficulty: '困难',
    timeComplexity: 'O(m + n)',
    spaceComplexity: 'O(1)',
    tags: ['变长滑窗', '频次数组', '字符串'],
    brief: {
      summary: [
        '给定字符串 ',
        { code: 's' },
        ' 和 ',
        { code: 't' },
        '，返回 ',
        { code: 's' },
        ' 中包含 ',
        { code: 't' },
        ' 所有字符（含重复次数）的最短连续子串；不存在则返回空串。',
      ],
      example: {
        input: 's = "ADOBECODEBANC", t = "ABC"',
        output: '"BANC"',
        note: '"BANC" 包含 A、B、C 且长度最短。',
      },
      constraints: ['1 ≤ s.length, t.length ≤ 10⁵', '由大小写英文字母组成', '要求时间复杂度 O(m + n)'],
    },
    code: {
      approach: '变长滑动窗口 + 双 ASCII 频次数组 + 达标种类计数',
      java: `class Solution {
    public String minWindow(String s, String t) {
        if (s.length() < t.length()) return "";

        // 1. 统计 t 的字符需求与不同字符种类数
        int[] need = new int[128];
        int[] window = new int[128];
        for (char c : t.toCharArray()) {
            need[c]++;
        }
        int needCount = 0;
        for (int count : need) {
            if (count > 0) needCount++;
        }

        int left = 0, matched = 0;
        int minLen = Integer.MAX_VALUE, start = 0;

        for (int right = 0; right < s.length(); right++) {
            // 2. 右端入窗，该字符数量刚好达标时 matched++
            char c = s.charAt(right);
            window[c]++;
            if (window[c] == need[c]) {
                matched++;
            }

            // 3. 全部种类达标后，持续左缩并记录最短区间
            while (matched == needCount) {
                if (right - left + 1 < minLen) {
                    minLen = right - left + 1;
                    start = left;
                }
                char d = s.charAt(left);
                window[d]--;
                if (window[d] < need[d]) {
                    matched--;
                }
                left++;
            }
        }

        // 4. 未找到有效窗口则返回空串
        return minLen == Integer.MAX_VALUE ? "" : s.substring(start, start + minLen);
    }
}`,
      complexityNote: [
        '设 s 长 m、t 长 n：时间 ',
        { strong: 'O(m + n)' },
        '（左右指针各最多扫一遍 s）；空间 ',
        { strong: 'O(1)' },
        '（固定 128 大小数组）。',
      ],
    },
    walkthrough: [
      [
        '这题用变长 ',
        { term: '滑动窗口' },
        ' 维护当前子串，用 ',
        { code: 'need' },
        ' 存目标需求、',
        { code: 'window' },
        ' 存当前频次。因为输入同时包含大小写字母，',
        { red: '数组长度要开 int[128] 覆盖 ASCII，不能开 int[26]' },
        '；用基本类型数组还能顺带避开 ',
        { code: 'HashMap' },
        ' 里的 ',
        { term: 'Integer判等坑' },
        '。',
      ],
      [
        '第 1 块的 ',
        { code: 'needCount' },
        ' 统计的是 ',
        { code: 't' },
        ' 里',
        { red: '不同字符的种类数，而不是 t.length()' },
        '（比如 ',
        { code: '"aabc"' },
        ' 的 ',
        { code: 'needCount' },
        ' 是 3）。对应地，第 2 块入窗判断必须是 ',
        { red: 'window[c] == need[c]，不能写 >=' },
        '：某种字符已经达标后再多进来一个，不能重复给 ',
        { code: 'matched' },
        ' 加 1。',
      ],
      [
        '第 3 块一旦 ',
        { code: 'matched == needCount' },
        '，说明窗口已覆盖 ',
        { code: 't' },
        '，立刻在 ',
        { code: 'while' },
        ' 里先尝试更新 ',
        { code: 'minLen' },
        ' 和 ',
        { code: 'start' },
        '，再把左端字符 ',
        { code: 'd' },
        ' 移出窗口。只要移出后 ',
        { code: 'window[d] < need[d]' },
        '，说明该字符数量首次掉到需求以下，立刻 ',
        { code: 'matched--' },
        ' 跳出收缩循环。',
      ],
      [
        '第 4 块收尾时判断 ',
        { code: 'minLen == Integer.MAX_VALUE' },
        ' 来区分“无解”和“找到子串”。截取结果用 ',
        { code: 's.substring(start, start + minLen)' },
        '，注意第二个参数是开区间右端点 ',
        { code: 'start + minLen' },
        '，不要写成长度 ',
        { code: 'minLen' },
        '。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'new int[128]',
          structure: 'ASCII 频次数组',
          action: '直接用 char 下标统计大小写字母频次',
          complexity: 'O(1)',
          tip: ['免去装箱拆箱和 ', { code: 'Integer.equals' }, ' 判断。'],
        },
        {
          method: 's.substring(start, start + minLen)',
          structure: 'String',
          action: '按左闭右开区间截取最短子串',
          complexity: 'O(minLen)',
          tip: ['循环中只记 ', { code: 'start' }, ' 和 ', { code: 'minLen' }, '，结束后只截一次，避免循环内反复建字符串。'],
        },
      ],
    },
  },

  // 5. 普通数组 -> #53 最大子数组和
  {
    id: 53,
    topicId: 5,
    title: '最大子数组和',
    enTitle: 'Maximum Subarray',
    difficulty: '中等',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    tags: ['Kadane', '动态规划', '数组'],
    brief: {
      summary: [
        '给定整数数组 ',
        { code: 'nums' },
        '，找出一个至少包含一个元素的连续子数组，返回它的最大和。',
      ],
      example: {
        input: 'nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]',
        output: '6',
        note: '连续子数组 [4, -1, 2, 1] 的和最大，为 6。',
      },
      constraints: ['1 ≤ nums.length ≤ 10⁵', '-10⁴ ≤ nums[i] ≤ 10⁴', '子数组非空，输入可能全为负数'],
    },
    code: {
      approach: 'Kadane 算法（滚动一维 DP）',
      java: `class Solution {
    public int maxSubArray(int[] nums) {
        // 1. 用首元素初始化当前最大和与全局最大和
        int curMax = nums[0];
        int globalMax = nums[0];

        // 2. 从下标 1 开始，决定接上前段还是从当前重开
        for (int i = 1; i < nums.length; i++) {
            curMax = Math.max(nums[i], curMax + nums[i]);
            globalMax = Math.max(globalMax, curMax);
        }

        return globalMax;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（单次扫描）；空间 ',
        { strong: 'O(1)' },
        '（只维护两个滚动变量）。',
      ],
    },
    walkthrough: [
      [
        '设 ',
        { code: 'curMax' },
        ' 表示“以当前下标 ',
        { code: 'i' },
        ' 结尾的最大连续子数组和”。走到 ',
        { code: 'nums[i]' },
        ' 时只有两种选法：接在以 ',
        { code: 'i - 1' },
        ' 结尾的子数组后面（',
        { code: 'curMax + nums[i]' },
        '），或者舍弃前面、从 ',
        { code: 'nums[i]' },
        ' 单独重开。只要前一段和为负数，接上只会拉低总和，',
        { code: 'Math.max(nums[i], curMax + nums[i])' },
        ' 会自动抛弃负前缀。',
      ],
      [
        '第 1 块有两个经典初始化坑：',
        { red: 'curMax 和 globalMax 都必须初始化为 nums[0]，不能初始化为 0' },
        '。题目要求子数组至少包含 1 个元素，如果数组全为负数（如 ',
        { code: '[-3, -2, -5]' },
        '），初值设为 0 会错把空数组当答案返回 0。',
      ],
      [
        '第 2 块对应地',
        { red: '必须从 i = 1 开始循环，不要从 i = 0 开始' },
        '，否则 ',
        { code: 'nums[0]' },
        ' 会和自己再加一遍。因为最优子数组可以停在任意位置，每算完一步 ',
        { code: 'curMax' },
        ' 都要同步更新 ',
        { code: 'globalMax' },
        '。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'Math.max(nums[i], curMax + nums[i])',
          structure: 'Math / 滚动变量',
          action: '决定延续前段或另起新子数组',
          complexity: 'O(1)',
          tip: ['只依赖前一步状态，不需要开 ', { code: 'int[] dp' }, ' 数组。'],
        },
        {
          method: 'globalMax = Math.max(globalMax, curMax)',
          structure: 'Math',
          action: '记录遍历过程中的历史最大子数组和',
          complexity: 'O(1)',
          tip: ['不能在循环结束后直接返回 ', { code: 'curMax' }, '，末尾未必是最优终点。'],
        },
      ],
    },
  },

  // 5. 普通数组 -> #189 轮转数组
  {
    id: 189,
    topicId: 5,
    title: '轮转数组',
    enTitle: 'Rotate Array',
    difficulty: '中等',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    tags: ['三次翻转', '原地算法', '数组'],
    brief: {
      summary: [
        '给定整数数组 ',
        { code: 'nums' },
        ' 和非负整数 ',
        { code: 'k' },
        '，原地将数组中的元素向右轮转 ',
        { code: 'k' },
        ' 个位置。',
      ],
      example: {
        input: 'nums = [1, 2, 3, 4, 5, 6, 7], k = 3',
        output: '[5, 6, 7, 1, 2, 3, 4]',
        note: '末尾 3 个元素 [5, 6, 7] 移到最前，其余元素顺序后移。',
      },
      constraints: ['1 ≤ nums.length ≤ 10⁵', '0 ≤ k ≤ 10⁵（k 可能大于 n）', '进阶要求 O(1) 原地空间'],
    },
    code: {
      approach: '三次原地翻转',
      java: `class Solution {
    public void rotate(int[] nums, int k) {
        int n = nums.length;
        // 1. k 先对 n 取模，去掉整圈轮转并防越界
        k %= n;

        // 2. 整体翻转，再分别翻转前 k 个与后 n - k 个
        reverse(nums, 0, n - 1);
        reverse(nums, 0, k - 1);
        reverse(nums, k, n - 1);
    }

    private void reverse(int[] nums, int start, int end) {
        while (start < end) {
            int tmp = nums[start];
            nums[start++] = nums[end];
            nums[end--] = tmp;
        }
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（每个元素恰好被翻转 2 次）；空间 ',
        { strong: 'O(1)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '向右轮转 ',
        { code: 'k' },
        ' 位等价于把数组末尾 ',
        { code: 'k' },
        ' 个元素（B 段）整体搬到前 ',
        { code: 'n - k' },
        ' 个元素（A 段）前面，且两段各自内部顺序不变。第 2 块先整体翻转，把 ',
        { code: 'A + B' },
        ' 变成 ',
        { code: 'rev(B) + rev(A)' },
        '，此时两段位置已经互换，再分别翻转前 ',
        { code: 'k' },
        ' 个和后 ',
        { code: 'n - k' },
        ' 个，各自顺序就恢复回来了。',
      ],
      [
        '第 1 块的 ',
        { red: 'k %= n 绝对不能漏' },
        '：题目允许 ',
        { code: 'k >= n' },
        '（例如 ',
        { code: 'n = 1, k = 3' },
        '），不取模会让 ',
        { code: 'reverse(nums, 0, k - 1)' },
        ' 直接数组越界。取模后 ',
        { code: '0 <= k < n' },
        '；即使 ',
        { code: 'k == 0' },
        '，第二次调用 ',
        { code: 'reverse(nums, 0, -1)' },
        ' 不进入循环，第三次把整体再翻回原样，边界同样安全。',
      ],
      [
        '写第 2 块区间端点时别把方向搞混：先整体翻转再局部翻转时，',
        { red: '向右轮转的分界点是 k（[0, k - 1] 与 [k, n - 1]）' },
        '，如果写成了 ',
        { code: 'n - k' },
        ' 就会变成向左轮转。辅助方法 ',
        { code: 'reverse' },
        ' 是标准的闭区间 ',
        { term: '对撞双指针' },
        '，条件写 ',
        { code: 'while (start < end)' },
        '。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'k %= nums.length',
          structure: '取模归一化',
          action: '消除整圈轮转并把 k 压进 [0, n - 1]',
          complexity: 'O(1)',
          tip: ['n ≥ 1 题目已保证，取模不会除零。'],
        },
        {
          method: 'reverse(nums, start, end)',
          structure: '闭区间对撞翻转',
          action: '原地反转数组闭区间 [start, end]',
          complexity: 'O(end - start)',
          tip: ['传入 ', { code: 'start > end' }, ' 时 ', { code: 'while (start < end)' }, ' 自动跳过。'],
        },
      ],
    },
  },

  // 5. 普通数组 -> #238 除了自身以外数组的乘积
  {
    id: 238,
    topicId: 5,
    title: '除了自身以外数组的乘积',
    enTitle: 'Product of Array Except Self',
    difficulty: '中等',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    tags: ['前缀积', '后缀积', '数组'],
    brief: {
      summary: [
        '给定整数数组 ',
        { code: 'nums' },
        '，不使用除法并在 O(n) 时间内返回数组 ',
        { code: 'answer' },
        '，使 ',
        { code: 'answer[i]' },
        ' 等于除 ',
        { code: 'nums[i]' },
        ' 外其余元素的乘积。',
      ],
      example: {
        input: 'nums = [1, 2, 3, 4]',
        output: '[24, 12, 8, 6]',
        note: '例如 answer[1] = 1 × (3 × 4) = 12。',
      },
      constraints: ['2 ≤ nums.length ≤ 10⁵', '禁止使用除法，元素可能为 0', '输出数组不计入额外空间'],
    },
    code: {
      approach: '前缀积 × 后缀积（复用输出数组）',
      java: `class Solution {
    public int[] productExceptSelf(int[] nums) {
        int n = nums.length;
        int[] answer = new int[n];

        // 1. 左到右扫描，answer[i] 暂存左侧前缀积 nums[0..i-1]
        int prefix = 1;
        for (int i = 0; i < n; i++) {
            answer[i] = prefix;
            prefix *= nums[i];
        }

        // 2. 右到左扫描，将右侧后缀积 nums[i+1..n-1] 乘入 answer[i]
        int suffix = 1;
        for (int i = n - 1; i >= 0; i--) {
            answer[i] *= suffix;
            suffix *= nums[i];
        }

        return answer;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（两趟线性扫描）；额外空间 ',
        { strong: 'O(1)' },
        '（不计返回数组 answer）。',
      ],
    },
    walkthrough: [
      [
        '禁用除法且数组里可能带 0，无法先算总乘积再相除，所以把除 ',
        { code: 'nums[i]' },
        ' 外的乘积拆成两段：左边 ',
        { code: 'nums[0..i-1]' },
        ' 的前缀积乘以右边 ',
        { code: 'nums[i+1..n-1]' },
        ' 的后缀积。',
      ],
      [
        '为了满足进阶的 O(1) 额外空间，不单独开 ',
        { code: 'prefix[]' },
        ' 和 ',
        { code: 'suffix[]' },
        ' 两个辅助数组：第 1 块直接把前缀积写进返回数组 ',
        { code: 'answer' },
        '，第 2 块倒序扫一遍，用单个变量 ',
        { code: 'suffix' },
        ' 滚动累积后缀积并乘到 ',
        { code: 'answer[i]' },
        ' 上。',
      ],
      [
        '两趟循环里有三处容易写错：',
        { red: 'prefix 和 suffix 初值必须是 1，不能是 0' },
        '；每轮循环内',
        { red: '必须先写入或乘入 answer[i]，再把 nums[i] 乘进 prefix / suffix' },
        '，这样才不会把 ',
        { code: 'nums[i]' },
        ' 自己算进去；第 2 块写的是 ',
        { code: 'answer[i] *= suffix' },
        ' 而不是直接覆盖赋值，且边界要走到 ',
        { code: 'i >= 0' },
        '。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'int[] answer = new int[n]',
          structure: 'int[]（复用输出数组）',
          action: '先存前缀积，再就地乘入后缀积',
          complexity: 'O(n)',
          tip: ['题目规定输出数组不算额外空间，复用即可做到 O(1) 额外空间。'],
        },
        {
          method: 'prefix = 1 / suffix = 1',
          structure: '滚动乘积变量',
          action: '动态维护当前下标左/右两侧元素乘积',
          complexity: 'O(1)',
          tip: ['题目保证任意前后缀乘积都在 32 位 int 范围内，无需改用 ', { code: 'long' }, '。'],
        },
      ],
    },
  },

  // 5. 普通数组 -> #41 缺失的第一个正数
  {
    id: 41,
    topicId: 5,
    title: '缺失的第一个正数',
    enTitle: 'First Missing Positive',
    difficulty: '困难',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    tags: ['原地哈希', '置换', '数组'],
    brief: {
      summary: [
        '给定未排序整数数组 ',
        { code: 'nums' },
        '，在 O(n) 时间和 O(1) 额外空间内找出其中没有出现的最小正整数。',
      ],
      example: {
        input: 'nums = [3, 4, -1, 1]',
        output: '2',
        note: '1 已出现，最小缺失的正整数是 2。',
      },
      constraints: ['1 ≤ nums.length ≤ 10⁵', '-2³¹ ≤ nums[i] ≤ 2³¹ - 1', '要求 O(n) 时间与 O(1) 额外空间'],
    },
    code: {
      approach: '原地哈希置换（值 x 归位到下标 x - 1）',
      java: `class Solution {
    public int firstMissingPositive(int[] nums) {
        int n = nums.length;

        // 1. 将落在 [1, n] 内的值 x 不断交换到下标 x - 1
        for (int i = 0; i < n; i++) {
            while (nums[i] > 0 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
                swap(nums, i, nums[i] - 1);
            }
        }

        // 2. 找第一个 nums[i] != i + 1 的错位位置
        for (int i = 0; i < n; i++) {
            if (nums[i] != i + 1) {
                return i + 1;
            }
        }

        // 3. 1..n 全部就位，缺失的是 n + 1
        return n + 1;
    }

    private void swap(int[] nums, int i, int j) {
        int tmp = nums[i];
        nums[i] = nums[j];
        nums[j] = tmp;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（每次 swap 至少让 1 个数归位，总交换次数不超过 n）；空间 ',
        { strong: 'O(1)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '长度为 ',
        { code: 'n' },
        ' 的数组，缺失的最小正整数一定落在 ',
        { code: '[1, n + 1]' },
        ' 内，小于等于 0 或大于 ',
        { code: 'n' },
        ' 的数都不会影响答案。因为 O(1) 空间不能另开 ',
        { term: 'HashSet' },
        '，直接把原数组当哈希槽，约定正整数 ',
        { code: 'x' },
        ' 归位到下标 ',
        { code: 'x - 1' },
        '。',
      ],
      [
        '第 1 块有三个不能写错的细节：',
        { red: '内层必须是 while 不能是 if' },
        '，因为从目标槽换回来的新值可能也落在 ',
        { code: '[1, n]' },
        ' 内，需要继续换到它该去的地方；',
        { red: '范围判断 nums[i] > 0 && nums[i] <= n 必须写在访问 nums[nums[i] - 1] 前面' },
        '，依靠短路避免下标越界。',
      ],
      [
        '第三个条件 ',
        { red: '必须写 nums[nums[i] - 1] != nums[i]，不能写成 nums[i] != i + 1' },
        '。当数组含重复值（如 ',
        { code: '[1, 1]' },
        '）时，下标 1 处的 1 和下标 0 处的 1 相等，若只判断 ',
        { code: 'nums[i] != i + 1' },
        ' 会陷入死循环反复互换。每次成功交换都至少固定一个数，所以整体时间仍是 O(n)。',
      ],
      [
        '第 2 块从左到右找第一个不满足 ',
        { code: 'nums[i] == i + 1' },
        ' 的下标，返回 ',
        { code: 'i + 1' },
        '；如果 1 到 n 全部就位，第 3 块兜底返回 ',
        { code: 'n + 1' },
        '。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'nums[nums[i] - 1] != nums[i]',
          structure: '原地哈希槽',
          action: '检查值 x 对应的目标槽位 x - 1 是否已就位',
          complexity: 'O(1)',
          tip: ['同时起到判重和防止死循环交换的作用。'],
        },
        {
          method: 'swap(nums, i, nums[i] - 1)',
          structure: '原地置换',
          action: '把当前值放到下标 x - 1',
          complexity: 'O(1)',
          tip: ['全过程总交换次数 ≤ n，均摊每个位置 O(1)。'],
        },
      ],
    },
  },

  // 6. 矩阵 -> #73 矩阵置零
  {
    id: 73,
    topicId: 6,
    title: '矩阵置零',
    enTitle: 'Set Matrix Zeroes',
    difficulty: '中等',
    timeComplexity: 'O(mn)',
    spaceComplexity: 'O(1)',
    tags: ['矩阵', '原地标记', 'O(1)空间'],
    brief: {
      summary: [
        '给定 ',
        { code: 'm × n' },
        ' 矩阵 ',
        { code: 'matrix' },
        '，如果某个元素为 0，则原地将其所在整行和整列都置为 0。',
      ],
      example: {
        input: 'matrix = [[0, 1, 2, 0], [3, 4, 5, 2], [1, 3, 1, 5]]',
        output: '[[0, 0, 0, 0], [0, 4, 5, 0], [0, 3, 1, 0]]',
        note: '先收集所有需要清零的行列，再统一执行置零。',
      },
      constraints: ['1 ≤ m, n ≤ 200', '-2³¹ ≤ matrix[i][j] ≤ 2³¹ - 1', '进阶要求 O(1) 额外空间'],
    },
    code: {
      approach: '复用首行首列作标记 + 双布尔变量保原态',
      java: `class Solution {
    public void setZeroes(int[][] matrix) {
        int m = matrix.length, n = matrix[0].length;
        boolean row0 = false, col0 = false;

        // 1. 先检查首列和首行原本是否含 0
        for (int i = 0; i < m; i++) {
            if (matrix[i][0] == 0) {
                col0 = true;
                break;
            }
        }
        for (int j = 0; j < n; j++) {
            if (matrix[0][j] == 0) {
                row0 = true;
                break;
            }
        }

        // 2. 用首行和首列记录内部区域的 0
        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                if (matrix[i][j] == 0) {
                    matrix[i][0] = 0;
                    matrix[0][j] = 0;
                }
            }
        }

        // 3. 根据首行首列标记清零内部区域
        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                if (matrix[i][0] == 0 || matrix[0][j] == 0) {
                    matrix[i][j] = 0;
                }
            }
        }

        // 4. 最后按初始布尔值清零首列和首行
        if (col0) {
            for (int i = 0; i < m; i++) matrix[i][0] = 0;
        }
        if (row0) {
            for (int j = 0; j < n; j++) matrix[0][j] = 0;
        }
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(m × n)' },
        '（固定几趟线性扫描）；额外空间 ',
        { strong: 'O(1)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '如果边扫边清零，新写进去的 0 会被后面误当成原始 0，把不该清零的行列全清掉。要做到 O(1) 空间又不污染判断，就把矩阵自己的第 0 列 ',
        { code: 'matrix[i][0]' },
        ' 当行标记、第 0 行 ',
        { code: 'matrix[0][j]' },
        ' 当列标记，省去额外的 ',
        { code: 'O(m + n)' },
        ' 布尔数组。',
      ],
      [
        '第 2 块往首行首列写标记会覆盖它们原来的值，所以第 1 块必须在写标记之前先扫一遍，用 ',
        { code: 'col0' },
        ' 和 ',
        { code: 'row0' },
        ' 分别记下第 0 列和第 0 行原本有没有 0。注意别写混维度：',
        { red: 'col0 扫的是 matrix[i][0]（上限 m），row0 扫的是 matrix[0][j]（上限 n）' },
        '。',
      ],
      [
        '第 2 块和第 3 块都必须',
        { red: '从 i = 1、j = 1 开始，绝不能从 0 开始清零' },
        '。如果第 3 块提前改写了首行或首列，后面的格点读到的标记会被篡改。等内部区域全部清零完毕，第 4 块再根据 ',
        { code: 'col0' },
        ' 和 ',
        { code: 'row0' },
        ' 收尾处理首列和首行。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'matrix.length / matrix[0].length',
          structure: 'int[][]',
          action: '分别取行数 m 和列数 n',
          complexity: 'O(1)',
          tip: ['非方阵场景下，行循环用 ', { code: 'm' }, '，列循环用 ', { code: 'n' }, '。'],
        },
        {
          method: 'matrix[i][0] / matrix[0][j]',
          structure: '原地标记复用',
          action: '借用第 0 列和第 0 行存储行列清零标记',
          complexity: 'O(1)',
          tip: ['必须配合 ', { code: 'row0 / col0' }, ' 先存首行首列原始状态。'],
        },
      ],
    },
  },

  // 6. 矩阵 -> #48 旋转图像
  {
    id: 48,
    topicId: 6,
    title: '旋转图像',
    enTitle: 'Rotate Image',
    difficulty: '中等',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(1)',
    tags: ['矩阵', '转置', '翻转'],
    brief: {
      summary: [
        '给定 ',
        { code: 'n × n' },
        ' 二维方阵 ',
        { code: 'matrix' },
        '，原地将其顺时针旋转 90 度，不能另开新矩阵。',
      ],
      example: {
        input: 'matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]',
        output: '[[7, 4, 1], [8, 5, 2], [9, 6, 3]]',
        note: '先沿主对角线转置，再逐行左右翻转即可完成顺时针 90° 旋转。',
      },
      constraints: ['n == matrix.length == matrix[i].length', '1 ≤ n ≤ 20', '必须原地修改'],
    },
    code: {
      approach: '主对角线转置 + 逐行左右翻转',
      java: `class Solution {
    public void rotate(int[][] matrix) {
        int n = matrix.length;

        // 1. 沿主对角线转置（只遍历下三角 j < i）
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < i; j++) {
                int tmp = matrix[i][j];
                matrix[i][j] = matrix[j][i];
                matrix[j][i] = tmp;
            }
        }

        // 2. 逐行左右翻转
        for (int i = 0; i < n; i++) {
            int left = 0, right = n - 1;
            while (left < right) {
                int tmp = matrix[i][left];
                matrix[i][left++] = matrix[i][right];
                matrix[i][right--] = tmp;
            }
        }
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n²)' },
        '（转置与逐行翻转各访问一次矩阵）；空间 ',
        { strong: 'O(1)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '顺时针旋转 90 度会把 ',
        { code: '(i, j)' },
        ' 送到 ',
        { code: '(j, n - 1 - i)' },
        '。直接写四点循环替换容易把下标算晕，拆成两步对称交换更稳：第 1 块转置先把 ',
        { code: '(i, j)' },
        ' 变成 ',
        { code: '(j, i)' },
        '，第 2 块把每一行左右翻转，再把 ',
        { code: '(j, i)' },
        ' 变成 ',
        { code: '(j, n - 1 - i)' },
        '。',
      ],
      [
        '第 1 块转置有个高频错误：',
        { red: '内层循环必须只扫一半（j < i 或 j = i + 1 起），绝不能写 j < n' },
        '。遍历全矩阵会把每一对 ',
        { code: '(i, j)' },
        ' 和 ',
        { code: '(j, i)' },
        ' 交换两次，结果等于原封不动。主对角线上 ',
        { code: 'i == j' },
        ' 的元素不动，写 ',
        { code: 'j < i' },
        ' 自然跳过。',
      ],
      [
        '第 2 块对每一行跑一遍 ',
        { term: '对撞双指针' },
        ' 完成水平镜像。记住方向对应关系：',
        { red: '转置 + 逐行左右翻转是顺时针 90°' },
        '；如果改成转置 + 逐列上下翻转，得到的是逆时针 90°。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'for (int j = 0; j < i; j++)',
          structure: '方阵下三角遍历',
          action: '每对对称位置 (i, j) 与 (j, i) 只交换一次',
          complexity: 'O(n²)',
          tip: ['等价写法是上三角 ', { code: 'for (int j = i + 1; j < n; j++)' }, '。'],
        },
        {
          method: 'while (left < right)',
          structure: '逐行对撞翻转',
          action: '原地完成每行左右镜像',
          complexity: 'O(n)',
          tip: ['每一行独立翻转，总开销 O(n²)，额外空间 O(1)。'],
        },
      ],
    },
  },

  // 6. 矩阵 -> #240 搜索二维矩阵 II
  {
    id: 240,
    topicId: 6,
    title: '搜索二维矩阵 II',
    enTitle: 'Search a 2D Matrix II',
    difficulty: '中等',
    timeComplexity: 'O(m + n)',
    spaceComplexity: 'O(1)',
    tags: ['矩阵', 'Z字查找', '抽象BST'],
    brief: {
      summary: [
        '给定每行从左到右升序、每列从上到下升序的 ',
        { code: 'm × n' },
        ' 矩阵 ',
        { code: 'matrix' },
        '，判断目标值 ',
        { code: 'target' },
        ' 是否存在。',
      ],
      example: {
        input: 'matrix = [[1,4,7,11,15],[2,5,8,12,19],[3,6,9,16,22],[10,13,14,17,24],[18,21,23,26,30]], target = 5',
        output: 'true',
        note: '从右上角 15 出发：15>5 左移 -> 11>5 左移 -> 7>5 左移 -> 4<5 下移 -> 命中 5。',
      },
      constraints: ['1 ≤ m, n ≤ 300', '每行升序、每列升序', '-10⁹ ≤ matrix[i][j], target ≤ 10⁹'],
    },
    code: {
      approach: '从右上角出发的 Z 字形搜索',
      java: `class Solution {
    public boolean searchMatrix(int[][] matrix, int target) {
        // 1. 从右上角起手（向左变小、向下变大）
        int row = 0, col = matrix[0].length - 1;

        // 2. 遇大向左排除当前列，遇小向下排除当前行
        while (row < matrix.length && col >= 0) {
            if (matrix[row][col] == target) {
                return true;
            } else if (matrix[row][col] > target) {
                col--;
            } else {
                row++;
            }
        }

        return false;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(m + n)' },
        '（row 最多下移 m 次，col 最多左移 n 次）；空间 ',
        { strong: 'O(1)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '矩阵四个角里，左上角向右向下都变大、右下角向左向上都变小，比较后无法确定走哪边；只有右上角（或左下角）具备相反的两个单调方向。第 1 块选右上角 ',
        { code: '(0, n - 1)' },
        ' 作为起点，向左一定变小、向下一定变大，搜索过程类似在二叉搜索树里选左右子树。',
      ],
      [
        '第 2 块每次比较都能排掉一整行或一整列：当 ',
        { code: 'matrix[row][col] > target' },
        ' 时，当前列下方的数只会更大，直接 ',
        { code: 'col--' },
        ' 排除整列；当 ',
        { code: 'matrix[row][col] < target' },
        ' 时，当前行左侧的数只会更小，直接 ',
        { code: 'row++' },
        ' 排除整行。两根坐标单向移动互不回头，最多走 ',
        { code: 'm + n' },
        ' 步。',
      ],
      [
        '初始化和循环边界容易手滑：',
        { red: 'col 初值是 matrix[0].length - 1，循环条件是 row < matrix.length && col >= 0' },
        '。把 ',
        { code: 'col >= 0' },
        ' 漏写等号成 ',
        { code: 'col > 0' },
        ' 会漏查第 0 列；把 ',
        { code: 'matrix.length' },
        ' 和 ',
        { code: 'matrix[0].length' },
        ' 写反则在非方阵上越界。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'matrix.length / matrix[0].length',
          structure: 'int[][]',
          action: '分别限定行下界与列初值',
          complexity: 'O(1)',
          tip: ['右上角起手时，', { code: 'row = 0' }, '，', { code: 'col = matrix[0].length - 1' }, '。'],
        },
        {
          method: 'col-- / row++',
          structure: '单调坐标剪枝',
          action: '每次比较排除一整列或一整行',
          complexity: 'O(m + n)',
          tip: ['等价也可从左下角 ', { code: '(m - 1, 0)' }, ' 出发，遇大上移、遇小右移。'],
        },
      ],
    },
  },
];
