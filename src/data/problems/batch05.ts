import { ProblemHandout } from '../../types';

export const BATCH_05_PROBLEMS: ProblemHandout[] = [
  // 11. 二分查找 -> #35 搜索插入位置
  {
    id: 35,
    topicId: 11,
    title: '搜索插入位置',
    enTitle: 'Search Insert Position',
    difficulty: '简单',
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(1)',
    tags: ['二分查找', 'lowerBound', '左闭右闭'],
    brief: {
      summary: [
        '在无重复元素的升序数组 ',
        { code: 'nums' },
        ' 中查找 ',
        { code: 'target' },
        '，找到返回其下标，不存在则返回它按顺序应插入的位置，要求 O(log n)。',
      ],
      example: {
        input: 'nums = [1, 3, 5, 6], target = 2',
        output: '1',
        note: '2 不在数组中，首个大于等于 2 的元素是 3（下标 1），插入到此处。',
      },
      constraints: ['1 ≤ n ≤ 10⁴', '数组严格升序且无重复', '时间复杂度须为 O(log n)'],
    },
    code: {
      approach: '左闭右闭二分查找首个 >= target 的位置',
      java: `class Solution {
    public int searchInsert(int[] nums, int target) {
        int left = 0, right = nums.length - 1;

        // 1. 在闭区间 [left, right] 内二分收缩
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] == target) {
                return mid;
            } else if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }

        // 2. 未命中时，left 恰好落在首个大于 target 的插入位置
        return left;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(log n)' },
        '；空间 ',
        { strong: 'O(1)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '题目本质是找数组中第一个 ',
        { code: '>= target' },
        ' 的位置（与 #34 的 ',
        { term: 'lowerBound' },
        ' 同源）。因为元素互不相同，第 1 块用左闭右闭区间 ',
        { code: '[left, right]' },
        ' 做标准二分，命中 ',
        { code: 'nums[mid] == target' },
        ' 时可直接返回。',
      ],
      [
        '第 1 块有两处边界不能混写：区间两端都是闭的，当 ',
        { code: 'left == right' },
        ' 时还剩 1 个元素没检查，循环条件',
        { red: '必须写 while (left <= right)，不能写 left < right' },
        '；中点用 ',
        { term: '防溢出中点' },
        '，且 ',
        { code: 'mid' },
        ' 已经排查过，两侧更新都要跳过 ',
        { code: 'mid' },
        '（',
        { code: 'mid + 1' },
        ' 与 ',
        { code: 'mid - 1' },
        '）。',
      ],
      [
        '第 2 块直接返回 ',
        { code: 'left' },
        ' 就能覆盖全部插入场景，无需在开头特判首尾。循环过程中 ',
        { code: 'left' },
        ' 左侧的元素严格小于 ',
        { code: 'target' },
        '，',
        { code: 'right' },
        ' 右侧的元素严格大于 ',
        { code: 'target' },
        '；循环在 ',
        { code: 'left == right + 1' },
        ' 结束，此时 ',
        { code: 'left' },
        ' 天然停在 ',
        { code: '0' },
        '、中间首个更大值或 ',
        { code: 'nums.length' },
        '。',
      ],
    ],
    dataStructures: {
      methods: [
        {
          method: 'int mid = left + (right - left) / 2',
          structure: '二分原语',
          action: '计算防溢出的区间中点',
          complexity: 'O(1)',
          tip: ['避免 ', { code: 'left + right' }, ' 在超大区间下整型溢出。'],
        },
        {
          method: 'while (left <= right) { ... } return left;',
          structure: '左闭右闭区间',
          action: '未命中时收敛到插入点',
          complexity: 'O(log n)',
          tip: ['如果把相等分支并入 ', { code: 'nums[mid] >= target' }, '，可直接退化为通用 ', { code: 'lowerBound' }, '。'],
        },
      ],
    },
  },

  // 11. 二分查找 -> #74 搜索二维矩阵
  {
    id: 74,
    topicId: 11,
    title: '搜索二维矩阵',
    enTitle: 'Search a 2D Matrix',
    difficulty: '中等',
    timeComplexity: 'O(log(mn))',
    spaceComplexity: 'O(1)',
    tags: ['二分查找', '坐标映射', '矩阵'],
    brief: {
      summary: [
        '给定 ',
        { code: 'm × n' },
        ' 矩阵，每行从左到右非递减且下一行首元素严格大于上一行尾元素，判断 ',
        { code: 'target' },
        ' 是否存在，要求 O(log(mn))。',
      ],
      example: {
        input: 'matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 3',
        output: 'true',
        note: '按行拉平后整体有序，一维下标 1 映射为 (0, 1)，命中 3。',
      },
      constraints: ['1 ≤ m, n ≤ 100', '行间首尾严格递增衔接', '要求 O(log(mn)) 时间'],
    },
    code: {
      approach: '逻辑一维映射 + 一次标准二分',
      java: `class Solution {
    public boolean searchMatrix(int[][] matrix, int target) {
        int m = matrix.length, n = matrix[0].length;
        int left = 0, right = m * n - 1;

        // 1. 在逻辑展开的一维闭区间 [0, m*n - 1] 上二分
        while (left <= right) {
            int mid = left + (right - left) / 2;

            // 2. 一维下标按列数 n 还原为二维坐标
            int cur = matrix[mid / n][mid % n];
            if (cur == target) {
                return true;
            } else if (cur < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        return false;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(log(mn))' },
        '；空间 ',
        { strong: 'O(1)' },
        '（无需拷贝出真实一维数组）。',
      ],
    },
    walkthrough: [
      [
        '每行内部递增且下行首元素大于上行尾元素，这两个条件合在一起，说明把矩阵按行依次拼接就是一段整体升序的一维序列。第 1 块直接把搜索区间设成 ',
        { code: '[0, m * n - 1]' },
        '，用一次闭区间二分完成查找，不需要先二分找行再二分找列，也省去了“找行失败”的额外分支。',
      ],
      [
        '第 2 块在不真正分配新数组的前提下，靠下标换算把逻辑一维位置 ',
        { code: 'mid' },
        ' 映回二维矩阵：',
        { code: 'row = mid / n' },
        '、',
        { code: 'col = mid % n' },
        '。这里最容易手滑写错变量：',
        { red: '除法和取模用的都是列数 n（每行元素个数），绝不能写成行数 m' },
        '，否则在非方阵上直接越界或读错格子。',
      ],
      [
        '顺带和 #240 搜索二维矩阵 II 做区分：本题有“行间严格衔接”才能一维化二分；如果题目只保证每行递增、每列递增而行间无大小约束，就不能用一维映射，要改用从右上角出发的 Z 字查找。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'matrix[mid / n][mid % n]',
          structure: '二维坐标映射',
          action: '一维下标 O(1) 转行列坐标',
          complexity: 'O(1)',
          tip: ['每行宽度为列数 ', { code: 'n = matrix[0].length' }, '，整除得行、取模得列。'],
        },
      ],
    },
  },

  // 11. 二分查找 -> #33 搜索旋转排序数组
  {
    id: 33,
    topicId: 11,
    title: '搜索旋转排序数组',
    enTitle: 'Search in Rotated Sorted Array',
    difficulty: '中等',
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(1)',
    tags: ['二分查找', '局部有序', '旋转数组'],
    brief: {
      summary: [
        '元素互不相同的升序数组 ',
        { code: 'nums' },
        ' 在未知位置向左旋转一次，在 O(log n) 时间内查找 ',
        { code: 'target' },
        ' 的下标，不存在返回 -1。',
      ],
      example: {
        input: 'nums = [4, 5, 6, 7, 0, 1, 2], target = 0',
        output: '4',
        note: '中点 7 把数组切成有序的 [4..7] 和无序的 [0..2]，0 不在左段值域内，转向右半段。',
      },
      constraints: ['1 ≤ n ≤ 5000', '数组元素互不相同', '要求 O(log n) 时间'],
    },
    code: {
      approach: '二分 + 判断有序半段收缩区间',
      java: `class Solution {
    public int search(int[] nums, int target) {
        int left = 0, right = nums.length - 1;

        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] == target) return mid;

            // 1. 左半段 [left, mid] 有序
            if (nums[left] <= nums[mid]) {
                if (target >= nums[left] && target < nums[mid]) {
                    right = mid - 1;
                } else {
                    left = mid + 1;
                }
            } else {
                // 2. 否则右半段 [mid, right] 必然有序
                if (target > nums[mid] && target <= nums[right]) {
                    left = mid + 1;
                } else {
                    right = mid - 1;
                }
            }
        }
        return -1;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(log n)' },
        '；空间 ',
        { strong: 'O(1)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '旋转数组虽然整体不再单调，但从任意中点 ',
        { code: 'mid' },
        ' 切开，左右两半至少有一半是严格递增的。每一轮先看 ',
        { code: 'nums[mid] == target' },
        ' 是否直接命中，没命中就先找出有序的那一半，再拿 ',
        { code: 'target' },
        ' 跟有序半段的两端比值域：落进去就留在这半，落不进去就果断去另一半。',
      ],
      [
        '第 1 块判断左半段有序的条件',
        { red: '必须写 nums[left] <= nums[mid]，不能漏掉等号' },
        '。当区间只剩两个元素时（例如 ',
        { code: '[3, 1]' },
        ' 找 ',
        { code: '1' },
        '），',
        { code: 'mid' },
        ' 向下取整等于 ',
        { code: 'left' },
        '，此时 ',
        { code: 'nums[left] == nums[mid]' },
        '，左半段仅含单元素必然有序；如果漏写等号误判进第 2 块，就会因为 ',
        { code: '1 > 3' },
        ' 为假把右边界挪到 ',
        { code: '-1' },
        '，直接漏掉正确答案。',
      ],
      [
        '两处值域判断也要盯紧等号：左半段写 ',
        { code: 'target >= nums[left] && target < nums[mid]' },
        '，右半段写 ',
        { code: 'target > nums[mid] && target <= nums[right]' },
        '。',
        { code: 'nums[mid]' },
        ' 已经在开头排除了所以不带等号，但',
        { red: '外侧端点 nums[left] 和 nums[right] 必须带等号' },
        '，不然刚好落在端点上的目标会被踢去错误的半区。',
      ],
    ],
    dataStructures: {
      methods: [
        {
          method: 'if (nums[left] <= nums[mid])',
          structure: '局部有序判定',
          action: '确定 [left, mid] 与 [mid, right] 哪一侧单调',
          complexity: 'O(1)',
          tip: ['依赖数组无重复元素；若允许重复（#81），相等时无法判哪边有序，需 ', { code: 'left++' }, ' 收缩。'],
        },
      ],
    },
  },

  // 11. 二分查找 -> #153 寻找旋转排序数组中的最小值
  {
    id: 153,
    topicId: 11,
    title: '寻找旋转排序数组中的最小值',
    enTitle: 'Find Minimum in Rotated Sorted Array',
    difficulty: '中等',
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(1)',
    tags: ['二分查找', '旋转数组', '右端参照'],
    brief: {
      summary: [
        '元素互不相同的升序数组经若干次旋转后得到 ',
        { code: 'nums' },
        '（可能旋转回原有序状态），在 O(log n) 时间内返回其中的最小元素。',
      ],
      example: {
        input: 'nums = [3, 4, 5, 1, 2]',
        output: '1',
        note: '5 > 2 说明中点在左高段，舍弃左半后区间迅速收敛到断点 1。',
      },
      constraints: ['1 ≤ n ≤ 5000', '数组元素互不相同', '数组可能未发生打断（整体有序）'],
    },
    code: {
      approach: '与右端点比较的二分收缩',
      java: `class Solution {
    public int findMin(int[] nums) {
        int left = 0, right = nums.length - 1;

        while (left < right) {
            int mid = left + (right - left) / 2;

            // 1. 中点大于右端：mid 在左高段，最小值必在 mid 右侧
            if (nums[mid] > nums[right]) {
                left = mid + 1;
            } else {
                // 2. 中点小于右端：mid 在右低段，mid 本身可能是最小值
                right = mid;
            }
        }
        return nums[left];
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(log n)' },
        '；空间 ',
        { strong: 'O(1)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '旋转数组由前后两段升序拼成，前段每个数都大于后段，最小值就在后段开头。这里故意拿 ',
        { code: 'nums[mid]' },
        ' 跟 ',
        { code: 'nums[right]' },
        ' 比，而不是跟 ',
        { code: 'nums[left]' },
        ' 比：不管数组有没有真正旋转（比如 ',
        { code: '[11, 13, 15, 17]' },
        '），最小值一定在 ',
        { code: 'right' },
        ' 的左侧或就是它本身，逻辑完全统一，不需要单独特判整体有序。',
      ],
      [
        '第 1 块中 ',
        { code: 'nums[mid] > nums[right]' },
        ' 说明 ',
        { code: 'mid' },
        ' 还在左侧高段，它自己绝不可能是最小值，放心把左边界推到 ',
        { code: 'mid + 1' },
        '。第 2 块说明 ',
        { code: 'mid' },
        ' 已经落在右侧低段，',
        { red: '右边界只能收成 right = mid，绝不能写成 right = mid - 1' },
        '——例如 ',
        { code: '[3, 1, 2]' },
        ' 中点刚好就是最小值 ',
        { code: '1' },
        '，写成 ',
        { code: 'mid - 1' },
        ' 会把答案直接扔掉。',
      ],
      [
        '配合 ',
        { code: 'right = mid' },
        '，循环条件',
        { red: '必须写成 while (left < right)，不能写 left <= right' },
        '。中点用 ',
        { term: '防溢出中点' },
        ' 向下取整保证 ',
        { code: 'mid < right' },
        '，每轮区间长度严格缩小；如果写成 ',
        { code: 'left <= right' },
        '，在 ',
        { code: 'left == right' },
        ' 时进入 ',
        { code: 'right = mid' },
        ' 会陷入死循环。结束时 ',
        { code: 'left == right' },
        ' 唯一剩下最小值，返回 ',
        { code: 'nums[left]' },
        '。',
      ],
    ],
    dataStructures: {
      methods: [
        {
          method: 'while (left < right) { ... right = mid; }',
          structure: '夹逼二分',
          action: '保留 mid 作为候选并防死循环',
          complexity: 'O(log n)',
          tip: ['向下取整保证 ', { code: 'mid < right' }, '，所以 ', { code: 'right = mid' }, ' 必能缩小区间。'],
        },
      ],
    },
  },

  // 11. 二分查找 -> #4 寻找两个正序数组的中位数
  {
    id: 4,
    topicId: 11,
    title: '寻找两个正序数组的中位数',
    enTitle: 'Median of Two Sorted Arrays',
    difficulty: '困难',
    timeComplexity: 'O(log(min(m, n)))',
    spaceComplexity: 'O(1)',
    tags: ['分割线二分', '哨兵极值'],
    brief: {
      summary: [
        '给定两个升序数组 ',
        { code: 'nums1' },
        '（长 m）和 ',
        { code: 'nums2' },
        '（长 n），在 O(log(m + n)) 时间内返回两者合并后的中位数。',
      ],
      example: {
        input: 'nums1 = [1, 2], nums2 = [3, 4]',
        output: '2.5',
        note: '合并后为 [1, 2, 3, 4]，左半最大 2、右半最小 3，均值 2.5。',
      },
      constraints: ['0 ≤ m, n ≤ 1000 且 m + n ≥ 1', '不能做 O(m + n) 归并', '时间须达到 O(log(m + n))'],
    },
    code: {
      approach: '较短数组上二分分割线',
      java: `class Solution {
    public double findMedianSortedArrays(int[] nums1, int[] nums2) {
        // 1. 保证 nums1 为较短数组，缩小二分范围并防止 j 越界
        if (nums1.length > nums2.length) {
            return findMedianSortedArrays(nums2, nums1);
        }

        int m = nums1.length, n = nums2.length;
        int totalLeft = (m + n + 1) / 2;
        int left = 0, right = m;

        // 2. 二分 nums1 划入左半部分的元素个数 i
        while (left < right) {
            int i = left + (right - left + 1) / 2;
            int j = totalLeft - i;
            if (nums1[i - 1] > nums2[j]) {
                right = i - 1;
            } else {
                left = i;
            }
        }

        // 3. 取分割线两侧四值（空侧用极值兜底），按总长奇偶求中位数
        int i = left, j = totalLeft - i;
        int nums1LeftMax = (i == 0) ? Integer.MIN_VALUE : nums1[i - 1];
        int nums1RightMin = (i == m) ? Integer.MAX_VALUE : nums1[i];
        int nums2LeftMax = (j == 0) ? Integer.MIN_VALUE : nums2[j - 1];
        int nums2RightMin = (j == n) ? Integer.MAX_VALUE : nums2[j];

        if ((m + n) % 2 == 1) {
            return Math.max(nums1LeftMax, nums2LeftMax);
        }
        return (Math.max(nums1LeftMax, nums2LeftMax)
              + Math.min(nums1RightMin, nums2RightMin)) / 2.0;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(log(min(m, n)))' },
        '（优于题目要求的 O(log(m + n))）；空间 ',
        { strong: 'O(1)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '中位数把两个数组共同切成左右两半，左半总个数固定为 ',
        { code: 'totalLeft = (m + n + 1) / 2' },
        '（总长奇数时让左半多 1 个，这样奇数直接取左半最大值）。只要确定 ',
        { code: 'nums1' },
        ' 贡献左半 ',
        { code: 'i' },
        ' 个元素，',
        { code: 'nums2' },
        ' 贡献的个数 ',
        { code: 'j = totalLeft - i' },
        ' 就唯一确定。第 1 块先把较短数组换到前面，既把复杂度压到 ',
        { code: 'O(log(min(m, n)))' },
        '，也保证 ',
        { code: 'i' },
        ' 取 ',
        { code: '[1, m]' },
        ' 时 ',
        { code: 'j' },
        ' 永远落在 ',
        { code: '[0, n - 1]' },
        ' 不会越界。',
      ],
      [
        '合法分割线需要交叉满足 ',
        { code: 'nums1[i - 1] <= nums2[j]' },
        ' 且 ',
        { code: 'nums2[j - 1] <= nums1[i]' },
        '。第 2 块在 ',
        { code: '[0, m]' },
        ' 上找满足第一条的最大 ',
        { code: 'i' },
        '（右界是 ',
        { code: 'm' },
        ' 不是 ',
        { code: 'm - 1' },
        '，因为 ',
        { code: 'nums1' },
        ' 可以全部划给左半）：若 ',
        { code: 'nums1[i - 1] > nums2[j]' },
        ' 说明 ',
        { code: 'i' },
        ' 偏大，令 ',
        { code: 'right = i - 1' },
        '；否则 ',
        { code: 'i' },
        ' 合法且可能还能更大，令 ',
        { code: 'left = i' },
        '。收敛到最大合法 ',
        { code: 'i' },
        ' 时，',
        { code: 'i + 1' },
        ' 不合法也就自动保证了第二条成立。',
      ],
      [
        '第 2 块最隐蔽的坑在中点写法：',
        { red: '必须向上取整写成 left + (right - left + 1) / 2' },
        '。因为 ',
        { code: 'else' },
        ' 分支写的是 ',
        { code: 'left = i' },
        '，如果向下取整，当 ',
        { code: 'right == left + 1' },
        ' 时 ',
        { code: 'i == left' },
        ' 会原地死循环，且 ',
        { code: 'left == 0' },
        ' 时 ',
        { code: 'nums1[i - 1]' },
        ' 还会下标越界。',
      ],
      [
        '第 3 块处理分割线落在数组两端的边界：左空用 ',
        { code: 'Integer.MIN_VALUE' },
        '、右空用 ',
        { code: 'Integer.MAX_VALUE' },
        ' 兜底，让 ',
        { code: 'Math.max' },
        ' 和 ',
        { code: 'Math.min' },
        ' 不必写一堆 ',
        { code: 'if' },
        ' 分支。偶数总长求平均时',
        { red: '务必除以 2.0 而不是 2' },
        '，避免整型除法把小数部分截断。',
      ],
    ],
    dataStructures: {
      methods: [
        {
          method: 'int i = left + (right - left + 1) / 2',
          structure: '向上取整中点',
          action: '配合 left = i 避免区间停滞与 i = 0 越界',
          complexity: 'O(1)',
          tip: ['规律对照：', { code: 'right = mid' }, ' 配向下取整，', { code: 'left = mid' }, ' 配向上取整。'],
        },
        {
          method: 'Integer.MIN_VALUE / Integer.MAX_VALUE',
          structure: '边界哨兵极值',
          action: '统一处理分割线贴边（空左半或空右半）',
          complexity: 'O(1)',
          tip: ['空左半不影响 ', { code: 'Math.max' }, '，空右半不影响 ', { code: 'Math.min' }, '。'],
        },
      ],
    },
  },

  // 12. 栈 -> #20 有效的括号
  {
    id: 20,
    topicId: 12,
    title: '有效的括号',
    enTitle: 'Valid Parentheses',
    difficulty: '简单',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    tags: ['栈', 'ArrayDeque', 'HashMap'],
    brief: {
      summary: [
        '给定仅含 ',
        { code: '()[]{}' },
        ' 的字符串 ',
        { code: 's' },
        '，判断所有左括号是否按正确的类型和嵌套顺序全部闭合。',
      ],
      example: {
        input: 's = "([)]"',
        output: 'false',
        note: '最近未闭合的左括号是 [，遇到 ) 无法匹配。',
      },
      constraints: ['1 ≤ s.length ≤ 10⁴', '仅包含六种括号字符', '奇数长度必为 false'],
    },
    code: {
      approach: 'ArrayDeque 栈 + 哈希映射校验',
      java: `import java.util.*;

class Solution {
    public boolean isValid(String s) {
        if (s.length() % 2 != 0) return false;

        // 1. 建立右括号到对应左括号的映射
        Map<Character, Character> pairs = new HashMap<>();
        pairs.put(')', '(');
        pairs.put(']', '[');
        pairs.put('}', '{');

        // 2. 左括号入栈，右括号与栈顶配对
        Deque<Character> stack = new ArrayDeque<>();
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (pairs.containsKey(ch)) {
                if (stack.isEmpty() || !stack.peek().equals(pairs.get(ch))) {
                    return false;
                }
                stack.pop();
            } else {
                stack.push(ch);
            }
        }

        // 3. 全部配完且无多余左括号
        return stack.isEmpty();
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '；空间 ',
        { strong: 'O(n)' },
        '（最坏全为左括号，哈希表固定 3 对为 O(1)）。',
      ],
    },
    walkthrough: [
      [
        '合法括号的嵌套满足后进先出：最近出现的左括号必须最先闭合。开头先剪掉奇数长度（括号成对出现，奇数必然无效），第 1 块用 ',
        { code: 'HashMap' },
        ' 存三组“右括号 → 左括号”映射，后面既能用 ',
        { code: 'containsKey' },
        ' 区分左右括号，也省掉了多层 ',
        { code: 'if/else' },
        ' 硬编码。',
      ],
      [
        '第 2 块用 ',
        { term: 'ArrayDeque' },
        ' 代替过时的 ',
        { code: 'Stack' },
        '（后者带同步锁）。遇到左括号直接压栈；遇到右括号时，',
        { red: '必须先判 stack.isEmpty() 再调 peek()' },
        '，否则像 ',
        { code: '"]"' },
        ' 这种开头就是右括号的输入会拿到 ',
        { code: 'null' },
        ' 抛空指针。比对两个 ',
        { code: 'Character' },
        ' 包装类时用 ',
        { code: '.equals()' },
        ' 养成习惯，避免包装类直接 ',
        { code: '==' },
        ' 判等隐患。',
      ],
      [
        '第 3 块收尾时',
        { red: '必须返回 stack.isEmpty()，不能直接 return true' },
        '。循环能正常跑完只能说明所有右括号都配上了，但像 ',
        { code: '"(("' },
        ' 这样多出来的左括号会留在栈里，只有栈空才真正有效。',
      ],
    ],
    dataStructures: {
      relatedDs: 'stack-queue',
      methods: [
        {
          method: 'Deque<Character> stack = new ArrayDeque<>()',
          structure: 'ArrayDeque（栈）',
          action: '维护待闭合的左括号序列',
          complexity: 'O(1)',
          tip: ['统一用 ', { code: 'push / pop / peek' }, ' 当栈操作，不要和队列方法混用。'],
        },
        {
          method: 'pairs.containsKey(ch) / pairs.get(ch)',
          structure: 'HashMap',
          action: '判断右括号并查配对左括号',
          complexity: 'O(1)',
          tip: ['如果题目扩展新增括号类型，只需往 Map 加一对映射。'],
        },
      ],
    },
  },

  // 12. 栈 -> #155 最小栈
  {
    id: 155,
    topicId: 12,
    title: '最小栈',
    enTitle: 'Min Stack',
    difficulty: '中等',
    timeComplexity: 'O(1)',
    spaceComplexity: 'O(n)',
    tags: ['栈', '设计', '辅助栈'],
    brief: {
      summary: [
        '设计支持 ',
        { code: 'push' },
        '、',
        { code: 'pop' },
        '、',
        { code: 'top' },
        ' 与 ',
        { code: 'getMin' },
        ' 的栈，要求四个操作的时间复杂度均为 O(1)。',
      ],
      example: {
        input: 'push(-2), push(0), push(-3), getMin(), pop(), top(), getMin()',
        output: '[-3, 0, -2]',
        note: '弹出 -3 后，最小值立即回退到此前记录的 -2。',
      },
      constraints: ['-2³¹ ≤ val ≤ 2³¹ - 1', 'pop / top / getMin 总在非空栈上调用', '所有操作须 O(1)'],
    },
    code: {
      approach: '主栈 + 非严格单调辅助栈',
      java: `import java.util.*;

class MinStack {
    private final Deque<Integer> stack = new ArrayDeque<>();
    private final Deque<Integer> minStack = new ArrayDeque<>();

    public MinStack() {}

    // 1. 入栈：新值小于等于当前最小值时同步压入辅助栈
    public void push(int val) {
        stack.push(val);
        if (minStack.isEmpty() || val <= minStack.peek()) {
            minStack.push(val);
        }
    }

    // 2. 出栈：先拆箱为 int 再与辅助栈顶比较，相等则同步弹出
    public void pop() {
        int val = stack.pop();
        if (!minStack.isEmpty() && val == minStack.peek()) {
            minStack.pop();
        }
    }

    // 3. O(1) 读取栈顶与当前最小值
    public int top() {
        return stack.peek();
    }

    public int getMin() {
        return minStack.peek();
    }
}`,
      complexityNote: [
        '四个操作均为 ',
        { strong: 'O(1)' },
        '；空间 ',
        { strong: 'O(n)' },
        '（最坏单调递减入栈时辅助栈存 n 个元素）。',
      ],
    },
    walkthrough: [
      [
        '只用一个变量记当前最小值会在 ',
        { code: 'pop()' },
        ' 弹出最小值后不知道次小值是谁。解决办法是再开一个 ',
        { term: 'ArrayDeque' },
        ' 作为辅助栈 ',
        { code: 'minStack' },
        '，专门保存历史最小值的快照，让 ',
        { code: 'getMin()' },
        ' 随时 O(1) 读栈顶。',
      ],
      [
        '第 1 块采用“按需入辅助栈”节省空间，但判断条件',
        { red: '必须写 val <= minStack.peek()，不能写成 <' },
        '。假设连续执行 ',
        { code: 'push(1)' },
        '、',
        { code: 'push(1)' },
        '，如果漏了等号，辅助栈里只存了一个 ',
        { code: '1' },
        '；等主栈弹出第二个 ',
        { code: '1' },
        ' 时，辅助栈把唯一的 ',
        { code: '1' },
        ' 也弹没了，剩下那个 ',
        { code: '1' },
        ' 还在主栈里，',
        { code: 'getMin()' },
        ' 就会出错。',
      ],
      [
        '第 2 块藏着经典的 ',
        { term: 'Integer判等坑' },
        '：本题数值范围覆盖整个 32 位整型，',
        { red: '不能直接写 stack.pop() == minStack.peek()' },
        '，因为两端都是 ',
        { code: 'Integer' },
        ' 对象，超出 ',
        { code: '[-128, 127]' },
        ' 缓存区后 ',
        { code: '==' },
        ' 比的是对象地址会返回 ',
        { code: 'false' },
        '。先用 ',
        { code: 'int val = stack.pop()' },
        ' 拆成基本类型（或改用 ',
        { code: '.equals()' },
        '），右端就会自动拆箱按值比较。如果希望 ',
        { code: 'pop()' },
        ' 省掉判断，也可以每次 ',
        { code: 'push' },
        ' 都往 ',
        { code: 'minStack' },
        ' 同步压入 ',
        { code: 'Math.min(minStack.peek(), val)' },
        '。',
      ],
    ],
    dataStructures: {
      relatedDs: 'stack-queue',
      methods: [
        {
          method: 'int val = stack.pop(); if (val == minStack.peek())',
          structure: 'ArrayDeque（辅助栈）',
          action: '安全比较包装类并同步退栈',
          complexity: 'O(1)',
          tip: ['拆箱为 ', { code: 'int' }, ' 或调用 ', { code: '.equals()' }, '，避免大整数引用判等失效。'],
        },
        {
          method: 'minStack.peek()',
          structure: 'ArrayDeque（辅助栈）',
          action: 'O(1) 获取当前栈内最小值',
          complexity: 'O(1)',
          tip: ['若面试追问 O(1) 额外空间做法，可答“栈中存与最小值的差值”，注意用 ', { code: 'long' }, ' 防减法溢出。'],
        },
      ],
    },
  },

  // 12. 栈 -> #394 字符串解码
  {
    id: 394,
    topicId: 12,
    title: '字符串解码',
    enTitle: 'Decode String',
    difficulty: '中等',
    timeComplexity: 'O(L)',
    spaceComplexity: 'O(L)',
    tags: ['双栈', 'ArrayDeque', '嵌套解析'],
    brief: {
      summary: [
        '按 ',
        { code: 'k[encoded_string]' },
        ' 规则解码可多层嵌套的字符串，返回展开后的结果字符串。',
      ],
      example: {
        input: 's = "3[a2[c]]"',
        output: '"accaccacc"',
        note: '先展开内层 2[c] 得 cc，拼上外层前缀 a 得 acc，再重复 3 次。',
      },
      constraints: ['1 ≤ s.length ≤ 30', '重复次数 k ∈ [1, 300]（可能是多位数）', '输入保证合法'],
    },
    code: {
      approach: '双栈法（数字栈 + 前缀字符串栈）',
      java: `import java.util.*;

class Solution {
    public String decodeString(String s) {
        Deque<Integer> numStack = new ArrayDeque<>();
        Deque<StringBuilder> strStack = new ArrayDeque<>();
        int num = 0;
        StringBuilder cur = new StringBuilder();

        for (char c : s.toCharArray()) {
            if (Character.isDigit(c)) {
                // 1. 累积多位数重复次数
                num = num * 10 + (c - '0');
            } else if (c == '[') {
                // 2. 进入新括号层：保存外层状态并重置
                numStack.push(num);
                strStack.push(cur);
                num = 0;
                cur = new StringBuilder();
            } else if (c == ']') {
                // 3. 离开当前层：按倍数展开并接回外层前缀
                int repeat = numStack.pop();
                StringBuilder prev = strStack.pop();
                for (int i = 0; i < repeat; i++) {
                    prev.append(cur);
                }
                cur = prev;
            } else {
                // 4. 普通字母直接追加到当前层
                cur.append(c);
            }
        }
        return cur.toString();
    }
}`,
      complexityNote: [
        '设解码后字符串长度为 L：时间 ',
        { strong: 'O(L)' },
        '；空间 ',
        { strong: 'O(L)' },
        '（栈与 StringBuilder 保存中间拼接串）。',
      ],
    },
    walkthrough: [
      [
        '嵌套括号必须先解内层再拼回外层，所以用两个 ',
        { term: 'ArrayDeque' },
        ' 成对保存外层上下文：',
        { code: 'numStack' },
        ' 存当前括号要重复的次数，',
        { code: 'strStack' },
        ' 存进入括号前已经拼好的外层前缀，当前层用 ',
        { code: 'num' },
        ' 和 ',
        { code: 'cur' },
        ' 实时维护。',
      ],
      [
        '第 1 块处理数字字符时，',
        { red: '必须写成 num = num * 10 + (c - \'0\')，不能直接取单字符' },
        '，因为次数 ',
        { code: 'k' },
        ' 最高可达 300。第 2 块遇到 ',
        { code: '[' },
        ' 把 ',
        { code: 'num' },
        ' 和 ',
        { code: 'cur' },
        ' 压栈后立刻清零并开启新串；这里有个很隐蔽的引用坑：',
        { red: '必须写 cur = new StringBuilder()，绝不能写 cur.setLength(0)' },
        '，否则会把刚刚压入 ',
        { code: 'strStack' },
        ' 的同一个对象一起清空。',
      ],
      [
        '第 3 块遇到 ',
        { code: ']' },
        ' 说明当前层结束：弹出倍数 ',
        { code: 'repeat' },
        ' 和外层前缀 ',
        { code: 'prev' },
        '，把当前层串 ',
        { code: 'cur' },
        ' 循环追加到 ',
        { code: 'prev' },
        ' 后面（顺序别反，外层前缀在前），再把 ',
        { code: 'prev' },
        ' 赋回 ',
        { code: 'cur' },
        ' 继续处理外层。同样逻辑也可以用带全局下标指针的递归 DFS 写出，用系统调用栈代替显式双栈。',
      ],
    ],
    dataStructures: {
      relatedDs: 'stack-queue',
      methods: [
        {
          method: 'Deque<Integer> / Deque<StringBuilder>',
          structure: 'ArrayDeque（双栈）',
          action: '按嵌套层级同步保存次数与前缀',
          complexity: 'O(1)',
          tip: ['遇 ', { code: '[' }, ' 成对 ', { code: 'push' }, '，遇 ', { code: ']' }, ' 成对 ', { code: 'pop' }, '。'],
        },
        {
          method: 'Character.isDigit(c)',
          structure: 'Character',
          action: '判断字符是否为数字',
          complexity: 'O(1)',
          tip: ['比手写 ', { code: 'c >= \'0\' && c <= \'9\'' }, ' 更易读，转数值仍用 ', { code: 'c - \'0\'' }, '。'],
        },
        {
          method: 'cur = new StringBuilder()',
          structure: 'StringBuilder',
          action: '为内层括号分配独立缓冲区',
          complexity: 'O(1)',
          tip: ['避免与已入栈的 ', { code: 'StringBuilder' }, ' 引用冲突。'],
        },
      ],
    },
  },

  // 12. 栈 -> #84 柱状图中最大的矩形
  {
    id: 84,
    topicId: 12,
    title: '柱状图中最大的矩形',
    enTitle: 'Largest Rectangle in Histogram',
    difficulty: '困难',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    tags: ['单调栈', '哨兵补零', '存下标'],
    brief: {
      summary: [
        '给定柱状图各柱子高度数组 ',
        { code: 'heights' },
        '（每根宽为 1），求能勾勒出的最大矩形面积。',
      ],
      example: {
        input: 'heights = [2, 1, 5, 6, 2, 3]',
        output: '10',
        note: '以高度 5 为高可覆盖下标 2..3，宽度 2，面积 5 × 2 = 10。',
      },
      constraints: ['1 ≤ heights.length ≤ 10⁵', '0 ≤ heights[i] ≤ 10⁴', '暴力 O(n²) 会超时'],
    },
    code: {
      approach: '首尾补 0 哨兵 + 单调递增栈',
      java: `import java.util.*;

class Solution {
    public int largestRectangleArea(int[] heights) {
        int n = heights.length;
        // 1. 首尾各补一个高度 0 的哨兵
        int[] padded = new int[n + 2];
        System.arraycopy(heights, 0, padded, 1, n);

        Deque<Integer> stack = new ArrayDeque<>();
        stack.push(0);
        int maxArea = 0;

        // 2. 单调递增栈：遇到更矮柱子就弹出栈顶结算面积
        for (int i = 1; i < padded.length; i++) {
            while (padded[i] < padded[stack.peek()]) {
                int height = padded[stack.pop()];
                int width = i - stack.peek() - 1;
                maxArea = Math.max(maxArea, height * width);
            }
            stack.push(i);
        }
        return maxArea;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（每根柱子最多入栈、出栈各 1 次）；空间 ',
        { strong: 'O(n)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '固定某根柱子作为矩形的高，它往左往右最多能扩到“左右两侧第一个比它矮的柱子”之间，宽度就是 ',
        { code: 'right - left - 1' },
        '。要在线性时间里同时找到两侧首个更矮位置，用 ',
        { term: 'ArrayDeque' },
        ' 维护一个存下标的',
        { strong: '单调递增' },
        ' ',
        { term: '单调栈' },
        '（与 #739 每日温度、#42 接雨水找更高柱子用的递减栈刚好相反）。',
      ],
      [
        '第 1 块把原数组拷进长 ',
        { code: 'n + 2' },
        ' 的新数组，首尾自然保留两个高度为 ',
        { code: '0' },
        ' 的哨兵，并先把左哨兵下标 ',
        { code: '0' },
        ' 压栈。左哨兵让栈永远非空，算左边界时不用判 ',
        { code: 'isEmpty()' },
        '；右哨兵在遍历结束时逼出栈里所有还没结算的柱子，避免循环后再手写一段收尾弹栈逻辑。',
      ],
      [
        '第 2 块 ',
        { code: 'while' },
        ' 循环里有两个关键顺序和符号不能错：一是',
        { red: '必须先 stack.pop() 拿到矩形高，再用新的 stack.peek() 当左边界' },
        '，顺序写反会把当前柱子自己当成左边界；二是',
        { red: '条件必须写严格小于 <，不能写 <=' },
        '，因为所有柱高非负，写成 ',
        { code: '<=' },
        ' 在遇到高度 0 或右哨兵时会把左哨兵 ',
        { code: '0' },
        ' 也弹出去，导致后续 ',
        { code: 'stack.peek()' },
        ' 报空栈异常。',
      ],
    ],
    dataStructures: {
      relatedDs: 'stack-queue',
      methods: [
        {
          method: 'System.arraycopy(heights, 0, padded, 1, n)',
          structure: '数组哨兵',
          action: '前后留出 0 哨兵位',
          complexity: 'O(n)',
          tip: ['Java 新建 ', { code: 'int[]' }, ' 默认填 0，', { code: 'padded[0]' }, ' 和 ', { code: 'padded[n + 1]' }, ' 自动为 0。'],
        },
        {
          method: 'int h = padded[stack.pop()]; int w = i - stack.peek() - 1;',
          structure: 'ArrayDeque（单调栈）',
          action: '弹出高柱并以新栈顶作左边界',
          complexity: 'O(1)',
          tip: ['左边界 ', { code: 'stack.peek()' }, ' 与右边界 ', { code: 'i' }, ' 都不包含在矩形内，所以宽度要减 1。'],
        },
      ],
    },
  },

  // 13. 堆 -> #215 数组中的第 K 个最大元素
  {
    id: 215,
    topicId: 13,
    title: '数组中的第 K 个最大元素',
    enTitle: 'Kth Largest Element in an Array',
    difficulty: '中等',
    timeComplexity: 'O(n log k)',
    spaceComplexity: 'O(k)',
    tags: ['PriorityQueue', '小顶堆', 'Top K'],
    brief: {
      summary: [
        '给定整数数组 ',
        { code: 'nums' },
        ' 和整数 ',
        { code: 'k' },
        '，返回数组排序后的第 k 个最大元素（不去重）。',
      ],
      example: {
        input: 'nums = [3, 2, 3, 1, 2, 4, 5, 5, 6], k = 4',
        output: '4',
        note: '降序排列为 [6, 5, 5, 4, 3, 3, 2, 2, 1]，第 4 大是 4。',
      },
      constraints: ['1 ≤ k ≤ nums.length ≤ 10⁵', '重复元素各自计位（非第 k 个不同元素）'],
    },
    code: {
      approach: '容量为 K 的小顶堆',
      java: `import java.util.*;

class Solution {
    public int findKthLargest(int[] nums, int k) {
        // 1. Java 的 PriorityQueue 默认为小顶堆
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();

        // 2. 维持堆中始终只保留当前最大的 k 个数
        for (int num : nums) {
            minHeap.offer(num);
            if (minHeap.size() > k) {
                minHeap.poll();
            }
        }

        // 3. 最大的 k 个数里最小者即为第 k 大
        return minHeap.peek();
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n log k)' },
        '；空间 ',
        { strong: 'O(k)' },
        '（若面试追问 O(n) 均摊解，可答随机基准三路快选 QuickSelect）。',
      ],
    },
    walkthrough: [
      [
        '找第 k 大最容易选反堆的方向：',
        { red: '必须用小顶堆把容量卡在 k，不要建大顶堆' },
        '。堆里始终放着目前已见过的最大的 k 个数，小顶堆的堆顶正好是这 k 个数里最小的那个门槛；如果错建成容量 k 的大顶堆，',
        { code: 'poll()' },
        ' 踢掉的反而是最大值。',
      ],
      [
        '第 1 块利用 Java ',
        { term: 'PriorityQueue' },
        ' 默认就是小顶堆，不用额外写比较器。第 2 块遍历数组逐个 ',
        { code: 'offer(num)' },
        '，只要 ',
        { code: 'minHeap.size() > k' },
        ' 就把堆顶最小值弹出，单次调整只要 ',
        { code: 'O(log k)' },
        '。',
      ],
      [
        '第 3 块直接 ',
        { code: 'minHeap.peek()' },
        ' 拿到第 k 大元素。题目进阶提到 O(n) 时间对应随机基准的快速选择（QuickSelect），但全等数组或有序数组下普通快选容易退化成 O(n²)，需要额外写三路划分；面试中先交出这版 10 行小顶堆最稳妥，再口述快选优化即可。',
      ],
    ],
    dataStructures: {
      relatedDs: 'heap',
      methods: [
        {
          method: 'new PriorityQueue<>()',
          structure: 'PriorityQueue',
          action: '创建默认小顶堆',
          complexity: 'O(1)',
          tip: ['自然升序排列，堆顶始终为当前堆内最小值。'],
        },
        {
          method: 'minHeap.offer(num) / poll() / peek()',
          structure: 'PriorityQueue',
          action: '入堆 / 弹顶 / 读顶',
          complexity: 'O(log k) / O(1)',
          tip: ['保持 ', { code: 'size <= k' }, '，空间从 O(n) 压到 O(k)。'],
        },
      ],
    },
  },

  // 13. 堆 -> #295 数据流的中位数
  {
    id: 295,
    topicId: 13,
    title: '数据流的中位数',
    enTitle: 'Find Median from Data Stream',
    difficulty: '困难',
    timeComplexity: 'O(log n) / O(1)',
    spaceComplexity: 'O(n)',
    tags: ['对顶堆', 'PriorityQueue', '设计'],
    brief: {
      summary: [
        '设计 ',
        { code: 'MedianFinder' },
        ' 支持动态插入整数 ',
        { code: 'addNum' },
        '，并随时通过 ',
        { code: 'findMedian' },
        ' 返回当前全部数据的中位数。',
      ],
      example: {
        input: 'addNum(1), addNum(2), findMedian(), addNum(3), findMedian()',
        output: '[1.5, 2.0]',
        note: '偶数为两堆顶均值 (1 + 2) / 2.0 = 1.5；奇数为左堆顶 2.0。',
      },
      constraints: ['-10⁵ ≤ num ≤ 10⁵', 'findMedian 调用前至少有一个元素', '最多 5 × 10⁴ 次操作'],
    },
    code: {
      approach: '对顶堆（左大顶堆 + 右小顶堆）',
      java: `import java.util.*;

class MedianFinder {
    private final PriorityQueue<Integer> maxHeap;
    private final PriorityQueue<Integer> minHeap;

    // 1. 左半用大顶堆取最大，右半用小顶堆取最小
    public MedianFinder() {
        maxHeap = new PriorityQueue<>((a, b) -> Integer.compare(b, a));
        minHeap = new PriorityQueue<>();
    }

    // 2. 先按值归堆，再平衡两堆大小差在 0 或 1
    public void addNum(int num) {
        if (maxHeap.isEmpty() || num <= maxHeap.peek()) {
            maxHeap.offer(num);
        } else {
            minHeap.offer(num);
        }

        if (maxHeap.size() > minHeap.size() + 1) {
            minHeap.offer(maxHeap.poll());
        } else if (minHeap.size() > maxHeap.size()) {
            maxHeap.offer(minHeap.poll());
        }
    }

    // 3. 奇数取左顶，偶数取两堆顶平均
    public double findMedian() {
        if (maxHeap.size() > minHeap.size()) {
            return maxHeap.peek();
        }
        return (maxHeap.peek() + minHeap.peek()) / 2.0;
    }
}`,
      complexityNote: [
        { code: 'addNum' },
        ' 为 ',
        { strong: 'O(log n)' },
        '，',
        { code: 'findMedian' },
        ' 为 ',
        { strong: 'O(1)' },
        '；空间 ',
        { strong: 'O(n)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '和 #4 面对静态数组不同，数据流不断有新数进来，每次排序再取中位数会超时。第 1 块开两个 ',
        { term: 'PriorityQueue' },
        ' 组成对顶堆：',
        { code: 'maxHeap' },
        ' 存较小的一半（堆顶即左半最大值），',
        { code: 'minHeap' },
        ' 存较大的一半（堆顶即右半最小值）。大顶堆比较器用 ',
        { code: 'Integer.compare(b, a)' },
        '（遵循 ',
        { term: '比较器防溢出' },
        '，不要写 ',
        { code: 'b - a' },
        '）。',
      ],
      [
        '全程维护两条不变量：左堆任意数 ',
        { code: '<=' },
        ' 右堆任意数；且 ',
        { code: 'maxHeap.size()' },
        ' 要么等于 ',
        { code: 'minHeap.size()' },
        '，要么刚好比它多 1。第 2 块先看 ',
        { code: 'maxHeap.isEmpty() || num <= maxHeap.peek()' },
        ' 决定把新数放哪边（先判空防首元素空指针），再根据数量差把多出一侧的堆顶挪到另一侧。',
      ],
      [
        '第 2 块的平衡判断有个高频手滑坑：',
        { red: '必须是 if ... else if ...，绝对不能把第二个条件省成 else' },
        '，因为两堆相等或左堆刚好只多 1 个时本来就平衡，什么都不该挪。第 3 块按奇偶直接 O(1) 返回，偶数分支',
        { red: '务必除以 2.0 而不是 2' },
        '，避免整型除法丢失小数。',
      ],
    ],
    dataStructures: {
      relatedDs: 'heap',
      methods: [
        {
          method: 'new PriorityQueue<>((a, b) -> Integer.compare(b, a))',
          structure: 'PriorityQueue（大顶堆）',
          action: '维护较小一半元素的最大值',
          complexity: 'O(1)',
          tip: ['也可用 ', { code: 'Collections.reverseOrder()' }, '，都比 ', { code: 'b - a' }, ' 安全。'],
        },
        {
          method: 'minHeap.offer(maxHeap.poll())',
          structure: '对顶堆平衡',
          action: '把左堆最大值挪到右堆恢复平衡',
          complexity: 'O(log n)',
          tip: ['每次插入至多触发一次堆顶迁移，不变量立刻恢复。'],
        },
      ],
    },
  },

  // 14. 贪心算法 -> #121 买卖股票的最佳时机
  {
    id: 121,
    topicId: 14,
    title: '买卖股票的最佳时机',
    enTitle: 'Best Time to Buy and Sell Stock',
    difficulty: '简单',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    tags: ['贪心算法', '一次遍历', '前缀最小值'],
    brief: {
      summary: [
        '给定每日股价数组 ',
        { code: 'prices' },
        '，只能买入一次并在之后的某天卖出一次，返回可获得的最大利润（无法获利则返回 0）。',
      ],
      example: {
        input: 'prices = [7, 1, 5, 3, 6, 4]',
        output: '5',
        note: '第 2 天价格 1 买入、第 5 天价格 6 卖出，利润 6 - 1 = 5（不能用 7 - 1）。',
      },
      constraints: ['1 ≤ prices.length ≤ 10⁵', '0 ≤ prices[i] ≤ 10⁴', '只能交易一次且先买后卖'],
    },
    code: {
      approach: '一次遍历维护历史最低买入价',
      java: `class Solution {
    public int maxProfit(int[] prices) {
        int minPrice = Integer.MAX_VALUE;
        int maxProfit = 0;

        for (int price : prices) {
            // 1. 出现更低价：刷新历史最低买入点
            if (price < minPrice) {
                minPrice = price;
            } else if (price - minPrice > maxProfit) {
                // 2. 否则尝试今天卖出，更新最大利润
                maxProfit = price - minPrice;
            }
        }
        return maxProfit;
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
        '不能直接拿数组最大值减最小值，因为卖出必须在买入之后。换个角度固定卖出日：如果决定在今天卖出，利润最大化的唯一办法就是在今天之前价格最低的那天买入，因此一次扫描只要同步记着 ',
        { code: 'minPrice' },
        ' 和 ',
        { code: 'maxProfit' },
        ' 两个数。',
      ],
      [
        '初值设置容易踩两个坑：一是 ',
        { red: 'minPrice 必须初始化为 Integer.MAX_VALUE（或 prices[0]），不能初始化为 0' },
        '，因为股价非负，设成 0 后 ',
        { code: 'price < minPrice' },
        ' 永远不成立，会把虚拟买价 0 算进利润；二是 ',
        { code: 'maxProfit' },
        ' 必须从 ',
        { code: '0' },
        ' 开始，保证股价一路下跌时返回 0 而不是负数。',
      ],
      [
        '第 1 块遇到更低价就更新 ',
        { code: 'minPrice' },
        '，此时用 ',
        { code: 'else if' },
        ' 跳过第 2 块完全等价于单独写 ',
        { code: 'if' },
        '：当天创了新低说明 ',
        { code: 'price - minPrice' },
        ' 必为负，不可能超过非负的 ',
        { code: 'maxProfit' },
        '。',
      ],
    ],
    dataStructures: {
      methods: [
        {
          method: 'int minPrice = Integer.MAX_VALUE, maxProfit = 0',
          structure: '状态变量',
          action: '边扫边维护前缀最小值与最大差值',
          complexity: 'O(1)',
          tip: ['也可写成 ', { code: 'minPrice = prices[0]' }, ' 从下标 1 开始遍历，逻辑等价。'],
        },
      ],
    },
  },

  // 14. 贪心算法 -> #55 跳跃游戏
  {
    id: 55,
    topicId: 14,
    title: '跳跃游戏',
    enTitle: 'Jump Game',
    difficulty: '中等',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    tags: ['贪心算法', '覆盖范围'],
    brief: {
      summary: [
        '非负整数数组 ',
        { code: 'nums[i]' },
        ' 表示在下标 i 最多可向右跳的长度，从下标 0 出发，判断是否能到达末尾 ',
        { code: 'n - 1' },
        '。',
      ],
      example: {
        input: 'nums = [3, 2, 1, 0, 4]',
        output: 'false',
        note: '无论怎么跳最远都停在下标 3（值为 0），无法越过它到达下标 4。',
      },
      constraints: ['1 ≤ n ≤ 10⁴', '0 ≤ nums[i] ≤ 10⁵', '只需判可达性，不求路径'],
    },
    code: {
      approach: '贪心维护最远可达下标',
      java: `class Solution {
    public boolean canJump(int[] nums) {
        int maxReach = 0;
        int last = nums.length - 1;

        for (int i = 0; i <= last; i++) {
            // 1. 当前位置超出历史可达边界，无法继续前进
            if (i > maxReach) {
                return false;
            }
            // 2. 用当前位置能摸到的最远位置扩展边界
            maxReach = Math.max(maxReach, i + nums[i]);
            if (maxReach >= last) {
                return true;
            }
        }
        return true;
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
        '题目只问“能不能到”，不用枚举具体跳跃方案，属于典型的 ',
        { term: '区间覆盖贪心' },
        '。用 ',
        { code: 'maxReach' },
        ' 维护当前所有可达位置合力能覆盖到的最远下标：只要下标 ',
        { code: 'i <= maxReach' },
        '，就说明存在某条路径能走到 ',
        { code: 'i' },
        '，从而可以拿 ',
        { code: 'i + nums[i]' },
        ' 继续往右推边界。',
      ],
      [
        '第 1 块 ',
        { red: '必须在更新 maxReach 之前先检查 if (i > maxReach) return false' },
        '。一旦 ',
        { code: 'i' },
        ' 越过了当前最远可达位置（如 ',
        { code: '[3, 2, 1, 0, 4]' },
        ' 走到下标 4 时 ',
        { code: 'maxReach' },
        ' 仍为 3），说明这一格本身都走不到，后面更走不到；如果漏掉这句判断，就会错把不可达格子的 ',
        { code: 'nums[i]' },
        ' 也拿来扩展边界。',
      ],
      [
        '第 2 块刷新 ',
        { code: 'maxReach' },
        ' 后，一旦 ',
        { code: 'maxReach >= last' },
        ' 就提前返回 ',
        { code: 'true' },
        '（也兼容单元素数组 ',
        { code: '[0]' },
        '）。如果改写成动态循环头 ',
        { code: 'for (int i = 0; i <= maxReach; i++)' },
        ' 也可以，但',
        { red: '必须保留循环内的提前返回' },
        '，不然 ',
        { code: 'maxReach >= n' },
        ' 时 ',
        { code: 'i' },
        ' 会数组越界。对比 #45 跳跃游戏 II，本题只判可达只需 1 个边界变量，#45 要计最少步数才加了 ',
        { code: 'curEnd' },
        '。',
      ],
    ],
    dataStructures: {
      methods: [
        {
          method: 'if (i > maxReach) return false;',
          structure: '贪心边界守卫',
          action: '拦截不可达位置，避免错误续跳',
          complexity: 'O(1)',
          tip: ['配合 ', { code: 'maxReach >= last' }, ' 提前剪枝，最坏也只扫一遍数组。'],
        },
      ],
    },
  },

  // 14. 贪心算法 -> #763 划分字母区间
  {
    id: 763,
    topicId: 14,
    title: '划分字母区间',
    enTitle: 'Partition Labels',
    difficulty: '中等',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    tags: ['贪心算法', '末位数组', '区间覆盖'],
    brief: {
      summary: [
        '把小写字母字符串 ',
        { code: 's' },
        ' 划分成尽可能多的连续片段，使同一种字母最多只出现在一个片段中，按顺序返回各片段长度。',
      ],
      example: {
        input: 's = "ababcbacadefegdehijhklij"',
        output: '[9, 7, 8]',
        note: '划分为 "ababcbaca"、"defegde"、"hijhklij"，三段字母互不重叠。',
      },
      constraints: ['1 ≤ s.length ≤ 500', 's 仅由小写英文字母组成', '要求片段数尽可能多'],
    },
    code: {
      approach: '预处理末位数组 + 贪心滚动右边界',
      java: `import java.util.*;

class Solution {
    public List<Integer> partitionLabels(String s) {
        // 1. 预处理每个小写字母最后出现的下标
        int[] last = new int[26];
        int n = s.length();
        for (int i = 0; i < n; i++) {
            last[s.charAt(i) - 'a'] = i;
        }

        // 2. 贪心右扩当前段边界，走到尽头立刻切分
        List<Integer> res = new ArrayList<>();
        int start = 0, end = 0;
        for (int i = 0; i < n; i++) {
            end = Math.max(end, last[s.charAt(i) - 'a']);
            if (i == end) {
                res.add(end - start + 1);
                start = end + 1;
            }
        }
        return res;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（两次线性扫描）；不计返回列表的辅助空间 ',
        { strong: 'O(1)' },
        '（固定长度 26 的整型数组）。',
      ],
    },
    walkthrough: [
      [
        '同一种字母不能跨段，意味着字符 ',
        { code: 'c' },
        ' 从首次出现到最后一次出现之间的所有位置都必须留在同一段里。第 1 块先扫一遍字符串，把每个字母最右侧下标覆盖写进 ',
        { code: 'int[26]' },
        '；因为题目限定只有小写字母，数组查表比 ',
        { code: 'HashMap' },
        ' 少了装箱和哈希开销（若字符集不限再换 ',
        { code: 'HashMap' },
        '）。',
      ],
      [
        '第 2 块和 #45 跳跃游戏 II 是同一套 ',
        { term: '区间覆盖贪心' },
        '：扫到下标 ',
        { code: 'i' },
        ' 时，把当前段的右边界 ',
        { code: 'end' },
        ' 扩到至少覆盖当前字母的最后出现位置 ',
        { code: 'last[c - \'a\']' },
        '。一旦 ',
        { code: 'i == end' },
        '，说明 ',
        { code: '[start, end]' },
        ' 里所有字母的最后一次出现都不超过 ',
        { code: 'end' },
        '，在此刻切分既合法又最短，从而得到最多的片段数。',
      ],
      [
        '切分时两处细节别漏写：',
        { red: '区间是闭区间，长度必须写 end - start + 1，随后同步把 start 推进到 end + 1' },
        '。至于 ',
        { code: 'end' },
        ' 不需要手动清零，进入下一段第一个下标 ',
        { code: 'i = end + 1' },
        ' 时，该字母的最末位置一定 ',
        { code: '>= i > end' },
        '，',
        { code: 'Math.max' },
        ' 会自然把它推到新边界。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'int[] last = new int[26]; last[s.charAt(i) - \'a\'] = i;',
          structure: '字符映射数组',
          action: 'O(1) 记录每个小写字母最末下标',
          complexity: 'O(n)',
          tip: ['靠顺序遍历自然覆盖，最终留下的一定是最靠右的位置。'],
        },
        {
          method: 'end = Math.max(end, last[c - \'a\'])',
          structure: '滚动右边界',
          action: '动态收拢当前片段必须覆盖的最远下标',
          complexity: 'O(1)',
          tip: ['与 #56 合并区间同构，因按首现位置天然有序而省去了 O(n log n) 排序。'],
        },
      ],
    },
  },
];
