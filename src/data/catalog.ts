import { ProblemEntry, TopicMeta } from '../types';

export const READY_PROBLEM_IDS = new Set<number>([
  49, 15, 3, 239, 56, 54, 146, 236, 207, 46, 34, 739, 347, 45, 322, 72, 287,
]);

export const ORDERED_READY_IDS: number[] = [
  49, 15, 3, 239, 56, 54, 146, 236, 207, 46, 34, 739, 347, 45, 322, 72, 287,
];

export const TOPICS: TopicMeta[] = [
  {
    id: 1,
    num: '01',
    name: '哈希表',
    enName: 'Hash Map & Set',
    count: 3,
    repProblemId: 49,
    oneLiner: '空间换时间，把 O(n) 查找/分组/判重压成 O(1)。',
  },
  {
    id: 2,
    num: '02',
    name: '双指针',
    enName: 'Two Pointers',
    count: 4,
    repProblemId: 15,
    oneLiner: '用单调性或边界确定性驱动两根指针，O(n²) 降维到 O(n)。',
  },
  {
    id: 3,
    num: '03',
    name: '滑动窗口',
    enName: 'Sliding Window',
    count: 2,
    repProblemId: 3,
    oneLiner: '连续区间右扩探路、不合法左缩，左指针单调不回退。',
  },
  {
    id: 4,
    num: '04',
    name: '子串',
    enName: 'Subarray · Prefix · Deque',
    count: 3,
    repProblemId: 239,
    oneLiner: '前缀和化区间差为查表，单调队列增量维护窗口最值。',
  },
  {
    id: 5,
    num: '05',
    name: '普通数组',
    enName: 'Array Tricks',
    count: 5,
    repProblemId: 56,
    oneLiner: '排序理顺、前后缀拆分、原地哈希归位，消掉冗余遍历。',
  },
  {
    id: 6,
    num: '06',
    name: '矩阵',
    enName: 'Matrix',
    count: 4,
    repProblemId: 54,
    oneLiner: '四边界收缩模拟、首行首列复用标记、右上角抽象 BST。',
  },
  {
    id: 7,
    num: '07',
    name: '链表',
    enName: 'Linked List',
    count: 14,
    repProblemId: 146,
    oneLiner: '哑节点消除头边界，快慢指针找中点/环，改链先暂存 next。',
  },
  {
    id: 8,
    num: '08',
    name: '二叉树',
    enName: 'Binary Tree',
    count: 15,
    repProblemId: 236,
    oneLiner: '明确递归返回值语义：前序传状态、中序利用 BST 有序、后序自底汇总。',
  },
  {
    id: 9,
    num: '09',
    name: '图论',
    enName: 'Graph · BFS · Topology',
    count: 4,
    repProblemId: 207,
    oneLiner: '网格泛洪靠 DFS/多源 BFS，依赖判环靠邻接表 + 入度拓扑排序。',
  },
  {
    id: 10,
    num: '10',
    name: '回溯算法',
    enName: 'Backtracking',
    count: 8,
    repProblemId: 46,
    oneLiner: '多叉决策树三件套：做选择 → 递归 → 撤销选择，收集结果必深拷贝。',
  },
  {
    id: 11,
    num: '11',
    name: '二分查找',
    enName: 'Binary Search',
    count: 6,
    repProblemId: 34,
    oneLiner: '认准「二段性」而非仅单调性，用 lowerBound 统一所有边界查找。',
  },
  {
    id: 12,
    num: '12',
    name: '栈与单调栈',
    enName: 'Stack & Monotonic Stack',
    count: 5,
    repProblemId: 739,
    oneLiner: '括号嵌套靠 LIFO 暂存上下文，找左右首个更大/更小必用单调栈存下标。',
  },
  {
    id: 13,
    num: '13',
    name: '堆与优先队列',
    enName: 'Heap · PriorityQueue',
    count: 3,
    repProblemId: 347,
    oneLiner: 'Top K 求前 k 大用容量 k 的小顶堆，数据流中位数用大小顶对顶堆。',
  },
  {
    id: 14,
    num: '14',
    name: '贪心算法',
    enName: 'Greedy',
    count: 4,
    repProblemId: 45,
    oneLiner: '只求最优标量不求路径时，维护最远覆盖边界或局部极值一步到位。',
  },
  {
    id: 15,
    num: '15',
    name: '动态规划',
    enName: '1D DP & Knapsack',
    count: 10,
    repProblemId: 322,
    oneLiner: '定清 dp[i] 语义，区分 0-1 背包倒序 vs 完全背包正序，防初始值溢出。',
  },
  {
    id: 16,
    num: '16',
    name: '多维动态规划',
    enName: '2D DP & Grid/Strings',
    count: 5,
    repProblemId: 72,
    oneLiner: '网格看上与左，双串对齐看上/左/左上三来源，首行首列做空串边界。',
  },
  {
    id: 17,
    num: '17',
    name: '技巧',
    enName: 'Bit · Math · Clever Tricks',
    count: 5,
    repProblemId: 287,
    oneLiner: '禁空间禁改数组时，向异或、摩尔投票、三指针或隐式图判圈要 O(1)。',
  },
];

const RAW_PROBLEMS: Omit<ProblemEntry, 'ready'>[] = [
  // 1. Hash
  { id: 1, title: '两数之和', slug: 'two-sum', topicId: 1, difficulty: '简单', tags: ['数组', '哈希表'], mantra: 'map 存补数，边查边存一次过' },
  { id: 49, title: '字母异位词分组', slug: 'group-anagrams', topicId: 1, difficulty: '中等', tags: ['哈希表', '字符串', '排序'], mantra: '排序字符串当钥匙，computeIfAbsent 开 list 往里塞' },
  { id: 128, title: '最长连续序列', slug: 'longest-consecutive-sequence', topicId: 1, difficulty: '中等', tags: ['哈希集合', '数组'], mantra: '只从起点数，num-1 不在 set 才开工' },

  // 2. 双指针
  { id: 283, title: '移动零', slug: 'move-zeroes', topicId: 2, difficulty: '简单', tags: ['双指针', '原地交换'], mantra: '快指针找非零，慢指针等交换' },
  { id: 11, title: '盛水最多的容器', slug: 'container-with-most-water', topicId: 2, difficulty: '中等', tags: ['双指针', '贪心'], mantra: '左右夹逼算面积，谁矮谁挪找新高' },
  { id: 15, title: '三数之和', slug: '3sum', topicId: 2, difficulty: '中等', tags: ['排序', '双指针', '去重'], mantra: '排序固定第一个，左右指针夹逼找，三处去重是精髓' },
  { id: 42, title: '接雨水', slug: 'trapping-rain-water', topicId: 2, difficulty: '困难', tags: ['双指针', '单调栈'], mantra: '左右夹逼维护最大，矮侧积水累加，谁矮谁挪' },

  // 3. 滑动窗口
  { id: 3, title: '无重复字符的最长子串', slug: 'longest-substring-without-repeating-characters', topicId: 3, difficulty: '中等', tags: ['滑动窗口', '哈希集合'], mantra: '右指针探路，遇重左缩窗，Set 维护无重复' },
  { id: 438, title: '找到字符串中所有字母异位词', slug: 'find-all-anagrams-in-a-string', topicId: 3, difficulty: '中等', tags: ['定长滑窗', '频次数组'], mantra: '固定窗口滑动，int[26] 计数匹配录起点' },

  // 4. 子串
  { id: 560, title: '和为 K 的子数组', slug: 'subarray-sum-equals-k', topicId: 4, difficulty: '中等', tags: ['前缀和', '哈希表'], mantra: '前缀和之差等于 k，哈希表记频次边查边存' },
  { id: 239, title: '滑动窗口最大值', slug: 'sliding-window-maximum', topicId: 4, difficulty: '困难', tags: ['单调队列', '双端队列'], mantra: '队列存下标，维护递减序，队首即最大，左出右进淘汰小' },
  { id: 76, title: '最小覆盖子串', slug: 'minimum-window-substring', topicId: 4, difficulty: '困难', tags: ['变长滑窗', '频次统计'], mantra: '双数组记需求与现状，右扩达标左缩求最短' },

  // 5. 普通数组
  { id: 53, title: '最大子数组和', slug: 'maximum-subarray', topicId: 5, difficulty: '中等', tags: ['Kadane', 'DP'], mantra: '负前缀必抛弃，当前和即时更新，全局最大全程记' },
  { id: 56, title: '合并区间', slug: 'merge-intervals', topicId: 5, difficulty: '中等', tags: ['排序', '贪心', '区间'], mantra: '左端排序定基调，双变量暂存，相交扩尾不交结算，末尾补一刀' },
  { id: 189, title: '轮转数组', slug: 'rotate-array', topicId: 5, difficulty: '中等', tags: ['三次翻转', '原地'], mantra: 'k 先取模防越界，整体翻转再局部翻转' },
  { id: 238, title: '除了自身以外数组的乘积', slug: 'product-of-array-except-self', topicId: 5, difficulty: '中等', tags: ['前缀积', '后缀积'], mantra: '左前缀积先入列，右后缀积动态乘，两遍扫描 O(1) 额外空间' },
  { id: 41, title: '缺失的第一个正数', slug: 'first-missing-positive', topicId: 5, difficulty: '困难', tags: ['原地哈希', '置换'], mantra: '下标 i 存值 i+1，原地置换归位，首个错位即答案' },

  // 6. 矩阵
  { id: 73, title: '矩阵置零', slug: 'set-matrix-zeroes', topicId: 6, difficulty: '中等', tags: ['原地标记', '矩阵'], mantra: '首行首列当标记牌，两布尔记自身，先标后清零' },
  { id: 54, title: '螺旋矩阵', slug: 'spiral-matrix', topicId: 6, difficulty: '中等', tags: ['模拟', '边界收缩'], mantra: '四边界框定未走区，右下左上逐边收，每步判总量防越界' },
  { id: 48, title: '旋转图像', slug: 'rotate-image', topicId: 6, difficulty: '中等', tags: ['转置', '翻转'], mantra: '顺时针 90° = 先转置再逐行水平翻转' },
  { id: 240, title: '搜索二维矩阵 II', slug: 'search-a-2d-matrix-ii', topicId: 6, difficulty: '中等', tags: ['Z字查找', '抽象BST'], mantra: '右上角起手当指针，遇大向左遇小向下' },

  // 7. 链表
  { id: 160, title: '相交链表', slug: 'intersection-of-two-linked-lists', topicId: 7, difficulty: '简单', tags: ['双指针', '路径对齐'], mantra: '走完自己走对方，路程相等必相逢' },
  { id: 206, title: '反转链表', slug: 'reverse-linked-list', topicId: 7, difficulty: '简单', tags: ['三指针', '迭代'], mantra: '暂存后继防断链，掉转箭头指向前' },
  { id: 234, title: '回文链表', slug: 'palindrome-linked-list', topicId: 7, difficulty: '简单', tags: ['快慢指针', '反转链表'], mantra: '快慢找中点，反转后半再双指针比对' },
  { id: 141, title: '环形链表', slug: 'linked-list-cycle', topicId: 7, difficulty: '简单', tags: ['快慢指针', '判圈'], mantra: '快二慢一齐步走，有环必相遇，无环快先空' },
  { id: 142, title: '环形链表 II', slug: 'linked-list-cycle-ii', topicId: 7, difficulty: '中等', tags: ['Floyd判圈', '数学推导'], mantra: '环内相遇后一针回起点，同速再遇即入口' },
  { id: 21, title: '合并两个有序链表', slug: 'merge-two-sorted-lists', topicId: 7, difficulty: '简单', tags: ['哑节点', '归并'], mantra: '哑节点定头，双指针尾插比大小，剩余直接接' },
  { id: 2, title: '两数相加', slug: 'add-two-numbers', topicId: 7, difficulty: '中等', tags: ['模拟', '进位'], mantra: '哑节点尾插，逐位求和加进位，别忘最后一位进位' },
  { id: 19, title: '删除链表的倒数第 N 个结点', slug: 'remove-nth-node-from-end-of-list', topicId: 7, difficulty: '中等', tags: ['快慢指针', '哑节点'], mantra: '哑节点起步，快针先走 N+1 步，同速到底慢删下一格' },
  { id: 24, title: '两两交换链表中的节点', slug: 'swap-nodes-in-pairs', topicId: 7, difficulty: '中等', tags: ['哑节点', '三指针'], mantra: '哑节点牵头，三指针两两倒钩不丢链' },
  { id: 25, title: 'K 个一组翻转链表', slug: 'reverse-nodes-in-k-group', topicId: 7, difficulty: '困难', tags: ['分组反转', '哑节点'], mantra: '哑节点定头逐组找尾，断链反转再接回，不足 K 保留' },
  { id: 138, title: '随机链表的复制', slug: 'copy-list-with-random-pointer', topicId: 7, difficulty: '中等', tags: ['哈希映射', '深拷贝'], mantra: 'HashMap 存旧→新映射，两轮遍历连 next 与 random' },
  { id: 148, title: '排序链表', slug: 'sort-list', topicId: 7, difficulty: '中等', tags: ['归并排序', '快慢指针'], mantra: '快慢找中点断两半，递归排好再合并' },
  { id: 23, title: '合并 K 个升序链表', slug: 'merge-k-sorted-lists', topicId: 7, difficulty: '困难', tags: ['分治', '小顶堆'], mantra: '小顶堆存 K 个头节点，每次弹出最小并推入其 next' },
  { id: 146, title: 'LRU 缓存', slug: 'lru-cache', topicId: 7, difficulty: '中等', tags: ['哈希表', '双向链表', '哨兵'], mantra: '哈希配双向，查移皆 O(1)；头尾双哨兵，访问挪头超容杀尾' },

  // 8. 二叉树
  { id: 94, title: '二叉树的中序遍历', slug: 'binary-tree-inorder-traversal', topicId: 8, difficulty: '简单', tags: ['DFS', '栈'], mantra: '指针一路向左压栈，弹栈记录转向右' },
  { id: 104, title: '二叉树的最大深度', slug: 'maximum-depth-of-binary-tree', topicId: 8, difficulty: '简单', tags: ['后序DFS', 'BFS'], mantra: '后序取左右深度最大加一' },
  { id: 226, title: '翻转二叉树', slug: 'invert-binary-tree', topicId: 8, difficulty: '简单', tags: ['递归', 'DFS'], mantra: '前序或后序递归交换每个节点的左右子树' },
  { id: 101, title: '对称二叉树', slug: 'symmetric-tree', topicId: 8, difficulty: '简单', tags: ['双指针递归'], mantra: '同步比较外侧对与内侧对' },
  { id: 543, title: '二叉树的直径', slug: 'diameter-of-binary-tree', topicId: 8, difficulty: '简单', tags: ['后序DFS', '全局变量'], mantra: '后序返单边深度，左右相加顺手更新全局直径' },
  { id: 102, title: '二叉树的层序遍历', slug: 'binary-tree-level-order-traversal', topicId: 8, difficulty: '中等', tags: ['BFS', '队列'], mantra: '队列存节点，每层先锁定 size 再循环出队' },
  { id: 108, title: '将有序数组转换为二叉搜索树', slug: 'convert-sorted-array-to-binary-search-tree', topicId: 8, difficulty: '简单', tags: ['BST', '分治'], mantra: '有序数组取中作根，递归分治自然平衡' },
  { id: 98, title: '验证二叉搜索树', slug: 'validate-binary-search-tree', topicId: 8, difficulty: '中等', tags: ['BST', '中序遍历'], mantra: 'BST 中序严格递增，维护前驱或上下界递归判' },
  { id: 230, title: '二叉搜索树中第 K 小的元素', slug: 'kth-smallest-element-in-a-bst', topicId: 8, difficulty: '中等', tags: ['BST', '中序'], mantra: '中序遍历即升序，计数减到零提前返回' },
  { id: 199, title: '二叉树的右视图', slug: 'binary-tree-right-side-view', topicId: 8, difficulty: '中等', tags: ['BFS', 'DFS'], mantra: '层序取每层最后一个，或右优先 DFS 首次到该深度入列' },
  { id: 114, title: '二叉树展开为链表', slug: 'flatten-binary-tree-to-linked-list', topicId: 8, difficulty: '中等', tags: ['前序', '原地'], mantra: '左子树最右接原右子树，左移到右再置空左' },
  { id: 105, title: '从前序与中序遍历序列构造二叉树', slug: 'construct-binary-tree-from-preorder-and-inorder-traversal', topicId: 8, difficulty: '中等', tags: ['分治', '哈希表'], mantra: '前序定根，中序切左右，哈希表 O(1) 找根下标' },
  { id: 437, title: '路径总和 III', slug: 'path-sum-iii', topicId: 8, difficulty: '中等', tags: ['前缀和', 'DFS回溯'], mantra: '树上前缀和 + HashMap 计数，回溯退出必减一清场' },
  { id: 236, title: '二叉树的最近公共祖先', slug: 'lowest-common-ancestor-of-a-binary-tree', topicId: 8, difficulty: '中等', tags: ['后序DFS', '递归'], mantra: '后序自底上报，遇空/目标即返；左右皆非空则当前为祖，单边非空透传' },
  { id: 124, title: '二叉树中的最大路径和', slug: 'binary-tree-maximum-path-sum', topicId: 8, difficulty: '困难', tags: ['后序DFS', '树形DP'], mantra: '负贡献剪枝归零，左右相加更新答案，单边最大向上汇报' },

  // 9. 图论
  { id: 200, title: '岛屿数量', slug: 'number-of-islands', topicId: 9, difficulty: '中等', tags: ['网格DFS', '泛洪'], mantra: '遇陆地计数加一，四方向 DFS 将连通岛屿沉没为水' },
  { id: 994, title: '腐烂的橘子', slug: 'rotting-oranges', topicId: 9, difficulty: '中等', tags: ['多源BFS', '队列'], mantra: '所有腐烂橘子齐入队，按层扩散计分钟，最后查新鲜余数' },
  { id: 207, title: '课程表', slug: 'course-schedule', topicId: 9, difficulty: '中等', tags: ['拓扑排序', 'BFS', '邻接表'], mantra: '建邻接表与入度表，入度 0 先入队，逐层剥离看计数是否满全员' },
  { id: 208, title: '实现 Trie (前缀树)', slug: 'implement-trie-prefix-tree', topicId: 9, difficulty: '中等', tags: ['设计', '字典树'], mantra: '26 叉树路径记字符，isEnd 标词尾，查词查前缀共用 helper' },

  // 10. 回溯
  { id: 46, title: '全排列', slug: 'permutations', topicId: 10, difficulty: '中等', tags: ['回溯', 'used数组'], mantra: '选未用 → 递归 → 撤销，满长必 new ArrayList<>(path) 深拷贝' },
  { id: 78, title: '子集', slug: 'subsets', topicId: 10, difficulty: '中等', tags: ['回溯', 'startIndex'], mantra: '每进一层都收当前 path，for 从 startIndex 往后选防重复' },
  { id: 17, title: '电话号码的字母组合', slug: 'letter-combinations-of-a-phone-number', topicId: 10, difficulty: '中等', tags: ['回溯', '映射'], mantra: '按数字下标逐层展开映射字母，StringBuilder 追加与删除末尾' },
  { id: 39, title: '组合总和', slug: 'combination-sum', topicId: 10, difficulty: '中等', tags: ['回溯', '剪枝'], mantra: '排序后超额直接 break 剪枝，可重复选故下层起点仍传 i' },
  { id: 22, title: '括号生成', slug: 'generate-parentheses', topicId: 10, difficulty: '中等', tags: ['回溯', '合法性剪枝'], mantra: '左括号未满可加左，右小于左才可加右' },
  { id: 79, title: '单词搜索', slug: 'word-search', topicId: 10, difficulty: '中等', tags: ['网格回溯', 'DFS'], mantra: '逐格起搜四方向，原地临时改字符防回头，返回前恢复原值' },
  { id: 131, title: '分割回文串', slug: 'palindrome-partitioning', topicId: 10, difficulty: '中等', tags: ['回溯', '切割'], mantra: '枚举切割右端，前缀是回文才切入下一层' },
  { id: 51, title: 'N 皇后', slug: 'n-queens', topicId: 10, difficulty: '困难', tags: ['回溯', '斜线集合'], mantra: '逐行放皇后，列与两条对角线（r-c / r+c）O(1) 判冲突' },

  // 11. 二分查找
  { id: 35, title: '搜索插入位置', slug: 'search-insert-position', topicId: 11, difficulty: '简单', tags: ['二分', 'lowerBound'], mantra: '直接套 lowerBound 找第一个 >= target 的位置' },
  { id: 74, title: '搜索二维矩阵', slug: 'search-a-2d-matrix', topicId: 11, difficulty: '中等', tags: ['二分', '坐标映射'], mantra: '拉直为一维有序数组，mid 映射为 [mid/n][mid%n]' },
  { id: 34, title: '在排序数组中查找元素的第一个和最后一个位置', slug: 'find-first-and-last-position-of-element-in-sorted-array', topicId: 11, difficulty: '中等', tags: ['二分边界', 'lowerBound'], mantra: '复用 lowerBound：target 找左界，target+1 减一找右界' },
  { id: 33, title: '搜索旋转排序数组', slug: 'search-in-rotated-sorted-array', topicId: 11, difficulty: '中等', tags: ['二分', '局部有序'], mantra: '一刀切开必有一半有序，先判哪半有序再判目标是否落入' },
  { id: 153, title: '寻找旋转排序数组中的最小值', slug: 'find-minimum-in-rotated-sorted-array', topicId: 11, difficulty: '中等', tags: ['二分', '旋转数组'], mantra: 'nums[mid] 与右端比大小，大于右丢左半，否则收缩右界' },
  { id: 4, title: '寻找两个正序数组的中位数', slug: 'median-of-two-sorted-arrays', topicId: 11, difficulty: '困难', tags: ['分割线二分'], mantra: '只在短数组上二分切分线，左半最大值 <= 右半最小值即合法' },

  // 12. 栈
  { id: 20, title: '有效的括号', slug: 'valid-parentheses', topicId: 12, difficulty: '简单', tags: ['栈', '匹配'], mantra: '遇左压对应右（或压左查表），遇右验栈顶，结束栈须空' },
  { id: 155, title: '最小栈', slug: 'min-stack', topicId: 12, difficulty: '中等', tags: ['设计', '辅助栈'], mantra: '主栈存原值，辅栈同步存当前最小值，getMin O(1)' },
  { id: 394, title: '字符串解码', slug: 'decode-string', topicId: 12, difficulty: '中等', tags: ['双栈', '嵌套'], mantra: '遇 [ 压入当前倍数与前串，遇 ] 弹栈重复拼接' },
  { id: 739, title: '每日温度', slug: 'daily-temperatures', topicId: 12, difficulty: '中等', tags: ['单调栈', '存下标'], mantra: '单调递减栈存下标，当前大于栈顶就循环弹栈算差值' },
  { id: 84, title: '柱状图中最大的矩形', slug: 'largest-rectangle-in-histogram', topicId: 12, difficulty: '困难', tags: ['单调栈', '哨兵'], mantra: '单调递增栈存下标，遇矮弹栈算面积，首尾加 0 哨兵清空栈' },

  // 13. 堆
  { id: 215, title: '数组中的第 K 个最大元素', slug: 'kth-largest-element-in-an-array', topicId: 13, difficulty: '中等', tags: ['小顶堆', '快选'], mantra: '容量 K 小顶堆淘汰最小，遍历完堆顶即第 K 大' },
  { id: 347, title: '前 K 个高频元素', slug: 'top-k-frequent-elements', topicId: 13, difficulty: '中等', tags: ['哈希表', '小顶堆', 'TopK'], mantra: '哈希计频次，容量 K 小顶堆按频次筛，低于门槛不进堆' },
  { id: 295, title: '数据流的中位数', slug: 'find-median-from-data-stream', topicId: 13, difficulty: '困难', tags: ['对顶堆', '设计'], mantra: '左大顶堆存小半、右小顶堆存大半，维持数量差 <= 1' },

  // 14. 贪心算法
  { id: 121, title: '买卖股票的最佳时机', slug: 'best-time-to-buy-and-sell-stock', topicId: 14, difficulty: '简单', tags: ['贪心', '一次遍历'], mantra: '实时维护历史最低价，每天试算卖出利润取最大' },
  { id: 55, title: '跳跃游戏', slug: 'jump-game', topicId: 14, difficulty: '中等', tags: ['贪心', '覆盖范围'], mantra: '边走边更新 maxReach，一旦 i > maxReach 就跳不到' },
  { id: 45, title: '跳跃游戏 II', slug: 'jump-game-ii', topicId: 14, difficulty: '中等', tags: ['贪心', '区间覆盖'], mantra: '在当前步边界 curEnd 内探最远 nextEnd，撞线才加步换界' },
  { id: 763, title: '划分字母区间', slug: 'partition-labels', topicId: 14, difficulty: '中等', tags: ['贪心', '末位数组'], mantra: '先记各字母最远下标，遍历扩右界，i 追上右界即切段' },

  // 15. 动态规划
  { id: 70, title: '爬楼梯', slug: 'climbing-stairs', topicId: 15, difficulty: '简单', tags: ['一维DP', '滚动变量'], mantra: 'f(n) = f(n-1) + f(n-2)，两变量滚动省空间' },
  { id: 118, title: '杨辉三角', slug: 'pascals-triangle', topicId: 15, difficulty: '简单', tags: ['递推', '数组'], mantra: '首尾填 1，中间等于上一行两相邻数之和' },
  { id: 198, title: '打家劫舍', slug: 'house-robber', topicId: 15, difficulty: '中等', tags: ['一维DP', '选或不选'], mantra: '偷当前加 dp[i-2] vs 不偷承 dp[i-1]，取 max' },
  { id: 279, title: '完全平方数', slug: 'perfect-squares', topicId: 15, difficulty: '中等', tags: ['完全背包', 'DP'], mantra: '完全平方数当物品，dp[i] = min(dp[i - j*j] + 1)' },
  { id: 322, title: '零钱兑换', slug: 'coin-change', topicId: 15, difficulty: '中等', tags: ['完全背包', 'DP'], mantra: '金额做下标、硬币做物品，初始化 amount+1 防溢出，转移取 min' },
  { id: 139, title: '单词拆分', slug: 'word-break', topicId: 15, difficulty: '中等', tags: ['完全背包', 'HashSet'], mantra: 'dp[i] 表前 i 字符能否拆，枚举切点 j 且字典 O(1) 判后段' },
  { id: 300, title: '最长递增子序列', slug: 'longest-increasing-subsequence', topicId: 15, difficulty: '中等', tags: ['子序列DP', '贪心二分'], mantra: 'dp[i] 记以 nums[i] 结尾最长 LIS，或 tails 数组 + 二分 O(n log n)' },
  { id: 152, title: '乘积最大子数组', slug: 'maximum-product-subarray', topicId: 15, difficulty: '中等', tags: ['状态维护', '正负翻转'], mantra: '同时维护 curMax 与 curMin，遇负数先交换两者再乘' },
  { id: 416, title: '分割等和子集', slug: 'partition-equal-subset-sum', topicId: 15, difficulty: '中等', tags: ['0-1背包', 'DP'], mantra: '容量 sum/2 的 0-1 背包，内层容量必须倒序遍历' },
  { id: 32, title: '最长有效括号', slug: 'longest-valid-parentheses', topicId: 15, difficulty: '困难', tags: ['DP', '栈'], mantra: 'DP 看以右括号结尾，或栈底压 -1 哨兵存下标算长度' },

  // 16. 多维动态规划
  { id: 62, title: '不同路径', slug: 'unique-paths', topicId: 16, difficulty: '中等', tags: ['网格DP', '计数'], mantra: '首行首列全为 1，内部 dp[i][j] = 上 + 左' },
  { id: 64, title: '最小路径和', slug: 'minimum-path-sum', topicId: 16, difficulty: '中等', tags: ['网格DP', '最值'], mantra: '首行首列累加初始化，内部取 min(上, 左) + grid[i][j]' },
  { id: 5, title: '最长回文子串', slug: 'longest-palindromic-substring', topicId: 16, difficulty: '中等', tags: ['中心扩展', '区间DP'], mantra: '中心扩展分奇偶向两边扩 O(1) 空间，或区间 DP 由短推长' },
  { id: 1143, title: '最长公共子序列', slug: 'longest-common-subsequence', topicId: 16, difficulty: '中等', tags: ['双串DP'], mantra: '字符相等承左上 +1，不等取 max(上, 左)' },
  { id: 72, title: '编辑距离', slug: 'edit-distance', topicId: 16, difficulty: '困难', tags: ['双串DP', '三态转移'], mantra: '首行首列为空串代价，同承左上，异取 min(删上, 插左, 替左上) + 1' },

  // 17. 技巧
  { id: 136, title: '只出现一次的数字', slug: 'single-number', topicId: 17, difficulty: '简单', tags: ['位运算', '异或'], mantra: 'a^a=0、a^0=a，全员异或成对抵消留唯一' },
  { id: 169, title: '多数元素', slug: 'majority-element', topicId: 17, difficulty: '简单', tags: ['摩尔投票', 'O(1)'], mantra: '同阵营票+1，异阵营同归于尽票-1，归零换候选' },
  { id: 75, title: '颜色分类', slug: 'sort-colors', topicId: 17, difficulty: '中等', tags: ['荷兰国旗', '三指针'], mantra: '0 换左、1 直走、2 换右但当前指针原地复检' },
  { id: 31, title: '下一个排列', slug: 'next-permutation', topicId: 17, difficulty: '中等', tags: ['字典序', '双指针'], mantra: '从右找首个降序点，找右侧最小更大数交换，再反转后缀' },
  { id: 287, title: '寻找重复数', slug: 'find-the-duplicate-number', topicId: 17, difficulty: '中等', tags: ['Floyd判圈', '隐式图'], mantra: '下标→值映射成隐式链表，Floyd 快慢指针找环入口即重复数' },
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
