import { ProblemEntry, TopicMeta } from '../types';

export const READY_PROBLEM_IDS = new Set<number>([
  49, 15, 3, 239, 56, 54, 146, 236, 207, 46, 34, 739, 347, 45, 322, 72, 287,
]);

export const ORDERED_READY_IDS: number[] = [
  49, 15, 3, 239, 56, 54, 146, 236, 207, 46, 34, 739, 347, 45, 322, 72, 287,
];

export const TOPICS: TopicMeta[] = [
  { id: 1, num: '01', name: '哈希表', enName: 'Hash Map & Set', count: 3, repProblemId: 49, oneLiner: '用额外空间把 O(n) 查找、分组和判重降到 O(1)。' },
  { id: 2, num: '02', name: '双指针', enName: 'Two Pointers', count: 4, repProblemId: 15, oneLiner: '靠有序性或边界确定性移动双指针，把 O(n²) 降到 O(n)。' },
  { id: 3, num: '03', name: '滑动窗口', enName: 'Sliding Window', count: 2, repProblemId: 3, oneLiner: '连续区间右扩左缩，左指针单调不回退。' },
  { id: 4, num: '04', name: '子串', enName: 'Subarray · Prefix · Deque', count: 3, repProblemId: 239, oneLiner: '前缀和化区间和为差值，单调队列维护窗口最值。' },
  { id: 5, num: '05', name: '普通数组', enName: 'Array Tricks', count: 5, repProblemId: 56, oneLiner: '排序合并、前后缀拆分、三次翻转与原地置换。' },
  { id: 6, num: '06', name: '矩阵', enName: 'Matrix', count: 4, repProblemId: 54, oneLiner: '四边界收缩模拟、首行首列复用标记与右上角搜索。' },
  { id: 7, num: '07', name: '链表', enName: 'Linked List', count: 14, repProblemId: 146, oneLiner: '哑节点消边界，快慢指针找中点与环，改链先存 next。' },
  { id: 8, num: '08', name: '二叉树', enName: 'Binary Tree', count: 15, repProblemId: 236, oneLiner: '按需选前/中/后/层序，明确递归返回值语义。' },
  { id: 9, num: '09', name: '图论', enName: 'Graph · BFS · Topology', count: 4, repProblemId: 207, oneLiner: '连通块 DFS、多源 BFS 最短路、拓扑排序判环与 Trie。' },
  { id: 10, num: '10', name: '回溯算法', enName: 'Backtracking', count: 8, repProblemId: 46, oneLiner: '做选择、递归、撤销选择，收集结果前深拷贝 path。' },
  { id: 11, num: '11', name: '二分查找', enName: 'Binary Search', count: 6, repProblemId: 34, oneLiner: '利用二段性缩小区间，用 lowerBound 统一边界查找。' },
  { id: 12, num: '12', name: '栈与单调栈', enName: 'Stack & Monotonic Stack', count: 5, repProblemId: 739, oneLiner: '括号嵌套靠 LIFO，找左右首个更值用单调栈存下标。' },
  { id: 13, num: '13', name: '堆与优先队列', enName: 'Heap · PriorityQueue', count: 3, repProblemId: 347, oneLiner: '前 K 大用容量 K 的小顶堆，数据流中位数用对顶堆。' },
  { id: 14, num: '14', name: '贪心算法', enName: 'Greedy', count: 4, repProblemId: 45, oneLiner: '单趟扫描维护历史极值或最远覆盖边界。' },
  { id: 15, num: '15', name: '动态规划', enName: '1D DP & Knapsack', count: 10, repProblemId: 322, oneLiner: '定清 dp[i] 含义，区分 0-1 倒序与完全背包正序。' },
  { id: 16, num: '16', name: '多维动态规划', enName: '2D DP & Grid/Strings', count: 5, repProblemId: 72, oneLiner: '网格看上左，双串看上/左/左上并留第 0 行列作空串。' },
  { id: 17, num: '17', name: '技巧', enName: 'Bit · Math · Invariants', count: 5, repProblemId: 287, oneLiner: '空间和修改受限时，利用异或、投票、三指针或隐式图判圈。' },
];

const RAW_PROBLEMS: Omit<ProblemEntry, 'ready'>[] = [
  // 1. Hash
  { id: 1, title: '两数之和', slug: 'two-sum', topicId: 1, difficulty: '简单', tags: ['数组', '哈希表'] },
  { id: 49, title: '字母异位词分组', slug: 'group-anagrams', topicId: 1, difficulty: '中等', tags: ['哈希表', '字符串', '排序'] },
  { id: 128, title: '最长连续序列', slug: 'longest-consecutive-sequence', topicId: 1, difficulty: '中等', tags: ['哈希集合', '数组'] },

  // 2. 双指针
  { id: 283, title: '移动零', slug: 'move-zeroes', topicId: 2, difficulty: '简单', tags: ['双指针', '原地交换'] },
  { id: 11, title: '盛水最多的容器', slug: 'container-with-most-water', topicId: 2, difficulty: '中等', tags: ['双指针', '贪心'] },
  { id: 15, title: '三数之和', slug: '3sum', topicId: 2, difficulty: '中等', tags: ['排序', '双指针', '去重'] },
  { id: 42, title: '接雨水', slug: 'trapping-rain-water', topicId: 2, difficulty: '困难', tags: ['双指针', '单调栈'] },

  // 3. 滑动窗口
  { id: 3, title: '无重复字符的最长子串', slug: 'longest-substring-without-repeating-characters', topicId: 3, difficulty: '中等', tags: ['滑动窗口', '哈希集合'] },
  { id: 438, title: '找到字符串中所有字母异位词', slug: 'find-all-anagrams-in-a-string', topicId: 3, difficulty: '中等', tags: ['定长滑窗', '频次数组'] },

  // 4. 子串
  { id: 560, title: '和为 K 的子数组', slug: 'subarray-sum-equals-k', topicId: 4, difficulty: '中等', tags: ['前缀和', '哈希表'] },
  { id: 239, title: '滑动窗口最大值', slug: 'sliding-window-maximum', topicId: 4, difficulty: '困难', tags: ['单调队列', '双端队列'] },
  { id: 76, title: '最小覆盖子串', slug: 'minimum-window-substring', topicId: 4, difficulty: '困难', tags: ['变长滑窗', '频次统计'] },

  // 5. 普通数组
  { id: 53, title: '最大子数组和', slug: 'maximum-subarray', topicId: 5, difficulty: '中等', tags: ['Kadane', 'DP'] },
  { id: 56, title: '合并区间', slug: 'merge-intervals', topicId: 5, difficulty: '中等', tags: ['排序', '贪心', '区间'] },
  { id: 189, title: '轮转数组', slug: 'rotate-array', topicId: 5, difficulty: '中等', tags: ['三次翻转', '原地'] },
  { id: 238, title: '除了自身以外数组的乘积', slug: 'product-of-array-except-self', topicId: 5, difficulty: '中等', tags: ['前缀积', '后缀积'] },
  { id: 41, title: '缺失的第一个正数', slug: 'first-missing-positive', topicId: 5, difficulty: '困难', tags: ['原地哈希', '置换'] },

  // 6. 矩阵
  { id: 73, title: '矩阵置零', slug: 'set-matrix-zeroes', topicId: 6, difficulty: '中等', tags: ['原地标记', '矩阵'] },
  { id: 54, title: '螺旋矩阵', slug: 'spiral-matrix', topicId: 6, difficulty: '中等', tags: ['模拟', '边界收缩'] },
  { id: 48, title: '旋转图像', slug: 'rotate-image', topicId: 6, difficulty: '中等', tags: ['转置', '翻转'] },
  { id: 240, title: '搜索二维矩阵 II', slug: 'search-a-2d-matrix-ii', topicId: 6, difficulty: '中等', tags: ['Z字查找', '抽象BST'] },

  // 7. 链表
  { id: 160, title: '相交链表', slug: 'intersection-of-two-linked-lists', topicId: 7, difficulty: '简单', tags: ['双指针', '路径对齐'] },
  { id: 206, title: '反转链表', slug: 'reverse-linked-list', topicId: 7, difficulty: '简单', tags: ['三指针', '迭代'] },
  { id: 234, title: '回文链表', slug: 'palindrome-linked-list', topicId: 7, difficulty: '简单', tags: ['快慢指针', '反转链表'] },
  { id: 141, title: '环形链表', slug: 'linked-list-cycle', topicId: 7, difficulty: '简单', tags: ['快慢指针', '判圈'] },
  { id: 142, title: '环形链表 II', slug: 'linked-list-cycle-ii', topicId: 7, difficulty: '中等', tags: ['Floyd判圈', '数学推导'] },
  { id: 21, title: '合并两个有序链表', slug: 'merge-two-sorted-lists', topicId: 7, difficulty: '简单', tags: ['哑节点', '归并'] },
  { id: 2, title: '两数相加', slug: 'add-two-numbers', topicId: 7, difficulty: '中等', tags: ['模拟', '进位'] },
  { id: 19, title: '删除链表的倒数第 N 个结点', slug: 'remove-nth-node-from-end-of-list', topicId: 7, difficulty: '中等', tags: ['快慢指针', '哑节点'] },
  { id: 24, title: '两两交换链表中的节点', slug: 'swap-nodes-in-pairs', topicId: 7, difficulty: '中等', tags: ['哑节点', '三指针'] },
  { id: 25, title: 'K 个一组翻转链表', slug: 'reverse-nodes-in-k-group', topicId: 7, difficulty: '困难', tags: ['分组反转', '哑节点'] },
  { id: 138, title: '随机链表的复制', slug: 'copy-list-with-random-pointer', topicId: 7, difficulty: '中等', tags: ['哈希映射', '深拷贝'] },
  { id: 148, title: '排序链表', slug: 'sort-list', topicId: 7, difficulty: '中等', tags: ['归并排序', '快慢指针'] },
  { id: 23, title: '合并 K 个升序链表', slug: 'merge-k-sorted-lists', topicId: 7, difficulty: '困难', tags: ['分治', '小顶堆'] },
  { id: 146, title: 'LRU 缓存', slug: 'lru-cache', topicId: 7, difficulty: '中等', tags: ['哈希表', '双向链表', '哨兵'] },

  // 8. 二叉树
  { id: 94, title: '二叉树的中序遍历', slug: 'binary-tree-inorder-traversal', topicId: 8, difficulty: '简单', tags: ['DFS', '栈'] },
  { id: 104, title: '二叉树的最大深度', slug: 'maximum-depth-of-binary-tree', topicId: 8, difficulty: '简单', tags: ['后序DFS', 'BFS'] },
  { id: 226, title: '翻转二叉树', slug: 'invert-binary-tree', topicId: 8, difficulty: '简单', tags: ['递归', 'DFS'] },
  { id: 101, title: '对称二叉树', slug: 'symmetric-tree', topicId: 8, difficulty: '简单', tags: ['双指针递归'] },
  { id: 543, title: '二叉树的直径', slug: 'diameter-of-binary-tree', topicId: 8, difficulty: '简单', tags: ['后序DFS', '全局变量'] },
  { id: 102, title: '二叉树的层序遍历', slug: 'binary-tree-level-order-traversal', topicId: 8, difficulty: '中等', tags: ['BFS', '队列'] },
  { id: 108, title: '将有序数组转换为二叉搜索树', slug: 'convert-sorted-array-to-binary-search-tree', topicId: 8, difficulty: '简单', tags: ['BST', '分治'] },
  { id: 98, title: '验证二叉搜索树', slug: 'validate-binary-search-tree', topicId: 8, difficulty: '中等', tags: ['BST', '中序遍历'] },
  { id: 230, title: '二叉搜索树中第 K 小的元素', slug: 'kth-smallest-element-in-a-bst', topicId: 8, difficulty: '中等', tags: ['BST', '中序'] },
  { id: 199, title: '二叉树的右视图', slug: 'binary-tree-right-side-view', topicId: 8, difficulty: '中等', tags: ['BFS', 'DFS'] },
  { id: 114, title: '二叉树展开为链表', slug: 'flatten-binary-tree-to-linked-list', topicId: 8, difficulty: '中等', tags: ['前序', '原地'] },
  { id: 105, title: '从前序与中序遍历序列构造二叉树', slug: 'construct-binary-tree-from-preorder-and-inorder-traversal', topicId: 8, difficulty: '中等', tags: ['分治', '哈希表'] },
  { id: 437, title: '路径总和 III', slug: 'path-sum-iii', topicId: 8, difficulty: '中等', tags: ['前缀和', 'DFS回溯'] },
  { id: 236, title: '二叉树的最近公共祖先', slug: 'lowest-common-ancestor-of-a-binary-tree', topicId: 8, difficulty: '中等', tags: ['后序DFS', '递归'] },
  { id: 124, title: '二叉树中的最大路径和', slug: 'binary-tree-maximum-path-sum', topicId: 8, difficulty: '困难', tags: ['后序DFS', '树形DP'] },

  // 9. 图论
  { id: 200, title: '岛屿数量', slug: 'number-of-islands', topicId: 9, difficulty: '中等', tags: ['网格DFS', '泛洪'] },
  { id: 994, title: '腐烂的橘子', slug: 'rotting-oranges', topicId: 9, difficulty: '中等', tags: ['多源BFS', '队列'] },
  { id: 207, title: '课程表', slug: 'course-schedule', topicId: 9, difficulty: '中等', tags: ['拓扑排序', 'BFS', '邻接表'] },
  { id: 208, title: '实现 Trie (前缀树)', slug: 'implement-trie-prefix-tree', topicId: 9, difficulty: '中等', tags: ['设计', '字典树'] },

  // 10. 回溯
  { id: 46, title: '全排列', slug: 'permutations', topicId: 10, difficulty: '中等', tags: ['回溯', 'used数组'] },
  { id: 78, title: '子集', slug: 'subsets', topicId: 10, difficulty: '中等', tags: ['回溯', 'startIndex'] },
  { id: 17, title: '电话号码的字母组合', slug: 'letter-combinations-of-a-phone-number', topicId: 10, difficulty: '中等', tags: ['回溯', '映射'] },
  { id: 39, title: '组合总和', slug: 'combination-sum', topicId: 10, difficulty: '中等', tags: ['回溯', '剪枝'] },
  { id: 22, title: '括号生成', slug: 'generate-parentheses', topicId: 10, difficulty: '中等', tags: ['回溯', '合法性剪枝'] },
  { id: 79, title: '单词搜索', slug: 'word-search', topicId: 10, difficulty: '中等', tags: ['网格回溯', 'DFS'] },
  { id: 131, title: '分割回文串', slug: 'palindrome-partitioning', topicId: 10, difficulty: '中等', tags: ['回溯', '切割'] },
  { id: 51, title: 'N 皇后', slug: 'n-queens', topicId: 10, difficulty: '困难', tags: ['回溯', '斜线集合'] },

  // 11. 二分查找
  { id: 35, title: '搜索插入位置', slug: 'search-insert-position', topicId: 11, difficulty: '简单', tags: ['二分', 'lowerBound'] },
  { id: 74, title: '搜索二维矩阵', slug: 'search-a-2d-matrix', topicId: 11, difficulty: '中等', tags: ['二分', '坐标映射'] },
  { id: 34, title: '在排序数组中查找元素的第一个和最后一个位置', slug: 'find-first-and-last-position-of-element-in-sorted-array', topicId: 11, difficulty: '中等', tags: ['二分边界', 'lowerBound'] },
  { id: 33, title: '搜索旋转排序数组', slug: 'search-in-rotated-sorted-array', topicId: 11, difficulty: '中等', tags: ['二分', '局部有序'] },
  { id: 153, title: '寻找旋转排序数组中的最小值', slug: 'find-minimum-in-rotated-sorted-array', topicId: 11, difficulty: '中等', tags: ['二分', '旋转数组'] },
  { id: 4, title: '寻找两个正序数组的中位数', slug: 'median-of-two-sorted-arrays', topicId: 11, difficulty: '困难', tags: ['分割线二分'] },

  // 12. 栈
  { id: 20, title: '有效的括号', slug: 'valid-parentheses', topicId: 12, difficulty: '简单', tags: ['栈', '匹配'] },
  { id: 155, title: '最小栈', slug: 'min-stack', topicId: 12, difficulty: '中等', tags: ['设计', '辅助栈'] },
  { id: 394, title: '字符串解码', slug: 'decode-string', topicId: 12, difficulty: '中等', tags: ['双栈', '嵌套'] },
  { id: 739, title: '每日温度', slug: 'daily-temperatures', topicId: 12, difficulty: '中等', tags: ['单调栈', '存下标'] },
  { id: 84, title: '柱状图中最大的矩形', slug: 'largest-rectangle-in-histogram', topicId: 12, difficulty: '困难', tags: ['单调栈', '哨兵'] },

  // 13. 堆
  { id: 215, title: '数组中的第 K 个最大元素', slug: 'kth-largest-element-in-an-array', topicId: 13, difficulty: '中等', tags: ['小顶堆', '快选'] },
  { id: 347, title: '前 K 个高频元素', slug: 'top-k-frequent-elements', topicId: 13, difficulty: '中等', tags: ['哈希表', '小顶堆', 'TopK'] },
  { id: 295, title: '数据流的中位数', slug: 'find-median-from-data-stream', topicId: 13, difficulty: '困难', tags: ['对顶堆', '设计'] },

  // 14. 贪心算法
  { id: 121, title: '买卖股票的最佳时机', slug: 'best-time-to-buy-and-sell-stock', topicId: 14, difficulty: '简单', tags: ['贪心', '一次遍历'] },
  { id: 55, title: '跳跃游戏', slug: 'jump-game', topicId: 14, difficulty: '中等', tags: ['贪心', '覆盖范围'] },
  { id: 45, title: '跳跃游戏 II', slug: 'jump-game-ii', topicId: 14, difficulty: '中等', tags: ['贪心', '区间覆盖'] },
  { id: 763, title: '划分字母区间', slug: 'partition-labels', topicId: 14, difficulty: '中等', tags: ['贪心', '末位数组'] },

  // 15. 动态规划
  { id: 70, title: '爬楼梯', slug: 'climbing-stairs', topicId: 15, difficulty: '简单', tags: ['一维DP', '滚动变量'] },
  { id: 118, title: '杨辉三角', slug: 'pascals-triangle', topicId: 15, difficulty: '简单', tags: ['递推', '数组'] },
  { id: 198, title: '打家劫舍', slug: 'house-robber', topicId: 15, difficulty: '中等', tags: ['一维DP', '选或不选'] },
  { id: 279, title: '完全平方数', slug: 'perfect-squares', topicId: 15, difficulty: '中等', tags: ['完全背包', 'DP'] },
  { id: 322, title: '零钱兑换', slug: 'coin-change', topicId: 15, difficulty: '中等', tags: ['完全背包', 'DP'] },
  { id: 139, title: '单词拆分', slug: 'word-break', topicId: 15, difficulty: '中等', tags: ['完全背包', 'HashSet'] },
  { id: 300, title: '最长递增子序列', slug: 'longest-increasing-subsequence', topicId: 15, difficulty: '中等', tags: ['子序列DP', '贪心二分'] },
  { id: 152, title: '乘积最大子数组', slug: 'maximum-product-subarray', topicId: 15, difficulty: '中等', tags: ['状态维护', '正负翻转'] },
  { id: 416, title: '分割等和子集', slug: 'partition-equal-subset-sum', topicId: 15, difficulty: '中等', tags: ['0-1背包', 'DP'] },
  { id: 32, title: '最长有效括号', slug: 'longest-valid-parentheses', topicId: 15, difficulty: '困难', tags: ['DP', '栈'] },

  // 16. 多维动态规划
  { id: 62, title: '不同路径', slug: 'unique-paths', topicId: 16, difficulty: '中等', tags: ['网格DP', '计数'] },
  { id: 64, title: '最小路径和', slug: 'minimum-path-sum', topicId: 16, difficulty: '中等', tags: ['网格DP', '最值'] },
  { id: 5, title: '最长回文子串', slug: 'longest-palindromic-substring', topicId: 16, difficulty: '中等', tags: ['中心扩展', '区间DP'] },
  { id: 1143, title: '最长公共子序列', slug: 'longest-common-subsequence', topicId: 16, difficulty: '中等', tags: ['双串DP'] },
  { id: 72, title: '编辑距离', slug: 'edit-distance', topicId: 16, difficulty: '困难', tags: ['双串DP', '三态转移'] },

  // 17. 技巧
  { id: 136, title: '只出现一次的数字', slug: 'single-number', topicId: 17, difficulty: '简单', tags: ['位运算', '异或'] },
  { id: 169, title: '多数元素', slug: 'majority-element', topicId: 17, difficulty: '简单', tags: ['摩尔投票', 'O(1)'] },
  { id: 75, title: '颜色分类', slug: 'sort-colors', topicId: 17, difficulty: '中等', tags: ['荷兰国旗', '三指针'] },
  { id: 31, title: '下一个排列', slug: 'next-permutation', topicId: 17, difficulty: '中等', tags: ['字典序', '双指针'] },
  { id: 287, title: '寻找重复数', slug: 'find-the-duplicate-number', topicId: 17, difficulty: '中等', tags: ['Floyd判圈', '隐式图'] },
];

export const PROBLEMS_CATALOG: ProblemEntry[] = RAW_PROBLEMS.map((p) => ({
  ...p,
  ready: READY_PROBLEM_IDS.has(p.id),
}));

export const PROBLEM_ENTRY_MAP: Record<number, ProblemEntry> = Object.fromEntries(
  PROBLEMS_CATALOG.map((p) => [p.id, p])
);

export const TOPIC_MAP: Record<number, TopicMeta> = Object.fromEntries(
  TOPICS.map((t) => [t.id, t])
);

export function getLeetCodeUrl(slug: string): string {
  return `https://leetcode.cn/problems/${slug}/`;
}
