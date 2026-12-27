import { ProblemHandout } from '../../types';

export const PROBLEMS_PART_2: ProblemHandout[] = [
  // 7. 链表 -> #146 LRU 缓存
  {
    id: 146,
    topicId: 7,
    title: 'LRU 缓存',
    enTitle: 'LRU Cache',
    difficulty: '中等',
    timeComplexity: 'O(1)',
    spaceComplexity: 'O(capacity)',
    tags: ['HashMap', '双向链表', '双哨兵', '设计'],
    brief: {
      summary: [
        '实现容量为 ',
        { code: 'capacity' },
        ' 的 LRU 缓存：支持 ',
        { code: 'get(key)' },
        ' 和 ',
        { code: 'put(key, value)' },
        '，超容时淘汰最久未使用的键，两个操作都要 O(1)。',
      ],
      example: {
        input: 'cap=2: put(1,1), put(2,2), get(1)→1, put(3,3)[淘汰2], get(2)→-1',
        output: '[1, -1]',
        note: 'get(1) 会把 key=1 移到头部变最新，插入 3 时淘汰尾部最旧的 key=2。',
      },
      constraints: ['get 和 put 均摊 O(1)', 'put 已存在的 key 要更新值并刷新位置'],
    },
    code: {
      approach: 'HashMap + 双向链表（带头尾双哨兵）',
      java: `import java.util.*;

class LRUCache {
    // 1. 双向链表节点（必须同时存 key）
    private static class Node {
        int key, value;
        Node prev, next;
        Node(int key, int value) {
            this.key = key;
            this.value = value;
        }
    }

    private final int capacity;
    private final Map<Integer, Node> map = new HashMap<>();
    private final Node head = new Node(0, 0);
    private final Node tail = new Node(0, 0);

    public LRUCache(int capacity) {
        this.capacity = capacity;
        head.next = tail;
        tail.prev = head;
    }

    // 2. 查询：命中则挪到头部
    public int get(int key) {
        Node node = map.get(key);
        if (node == null) return -1;
        remove(node);
        addToHead(node);
        return node.value;
    }

    // 3. 写入：存在就更新并挪头，不存在就新建，超容淘汰尾部
    public void put(int key, int value) {
        Node node = map.get(key);
        if (node != null) {
            node.value = value;
            remove(node);
            addToHead(node);
            return;
        }
        Node newNode = new Node(key, value);
        map.put(key, newNode);
        addToHead(newNode);
        if (map.size() > capacity) {
            Node oldest = tail.prev;
            map.remove(oldest.key);
            remove(oldest);
        }
    }

    // 4. 链表摘除与头插原语
    private void remove(Node node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }

    private void addToHead(Node node) {
        Node first = head.next;
        node.prev = head;
        node.next = first;
        head.next = node;
        first.prev = node;
    }
}`,
      complexityNote: [
        { code: 'get' },
        ' 和 ',
        { code: 'put' },
        ' 均为 ',
        { strong: 'O(1)' },
        '；空间 ',
        { strong: 'O(capacity)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '同时要求 O(1) 查找和 O(1) 调整访问顺序，所以用 ',
        { code: 'HashMap' },
        ' 做 key 到节点的索引，用 ',
        { term: '双向链表' },
        ' 维护新旧顺序（约定 ',
        { code: 'head.next' },
        ' 最新、',
        { code: 'tail.prev' },
        ' 最旧）。不用单向链表是因为摘除中间节点需要改前驱指针，单向链表找前驱会退化成 O(n)。',
      ],
      [
        '构造函数把两个 ',
        { term: '哨兵节点' },
        ' ',
        { code: 'head' },
        ' 和 ',
        { code: 'tail' },
        ' 首尾相连，所有真实节点都夹在它们之间。这样做最大的好处是第 4 块的 ',
        { code: 'remove' },
        ' 和 ',
        { code: 'addToHead' },
        ' 全程不需要判空，写起来不容易断链。',
      ],
      [
        '第 2 块 ',
        { code: 'get' },
        ' 查不到返回 -1，查到就先 ',
        { code: 'remove' },
        ' 再 ',
        { code: 'addToHead' },
        ' 刷新到最前面。第 3 块 ',
        { code: 'put' },
        ' 分两条路：key 已存在时改值、挪到头部后',
        { red: '直接 return' },
        '（不要走到下面的超容判断）；key 不存在时新建节点写入 Map 并头插，如果 ',
        { code: 'map.size() > capacity' },
        ' 就把 ',
        { code: 'tail.prev' },
        ' 同时从 Map 和链表删掉。第 1 块 ',
        { red: 'Node 里必须存 key' },
        '，正是为了这里能调用 ',
        { code: 'map.remove(oldest.key)' },
        '。',
      ],
    ],
    dataStructures: {
      relatedDs: 'linked-list',
      methods: [
        {
          method: 'Map<Integer, Node> map = new HashMap<>()',
          structure: 'HashMap',
          action: 'key 直接定位到链表节点',
          complexity: 'O(1)',
          tip: ['Value 存 ', { code: 'Node' }, ' 引用而不是 int，拿到节点就能 O(1) 调位置。'],
        },
        {
          method: 'head.next = tail; tail.prev = head;',
          structure: '头尾双哨兵',
          action: '消除所有插入与删除判空',
          complexity: 'O(1)',
          tip: ['抽成私有的 ', { code: 'remove' }, ' 和 ', { code: 'addToHead' }, '，get 和 put 都能复用。'],
        },
      ],
    },
  },

  // 8. 二叉树 -> #236 二叉树的最近公共祖先
  {
    id: 236,
    topicId: 8,
    title: '二叉树的最近公共祖先',
    enTitle: 'Lowest Common Ancestor of a Binary Tree',
    difficulty: '中等',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    tags: ['二叉树', '后序 DFS', '递归'],
    brief: {
      summary: [
        '给定普通二叉树和其中两个不同节点 ',
        { code: 'p, q' },
        '，返回深度最大的公共祖先（节点可以是自己的祖先）。',
      ],
      example: {
        input: 'root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 4',
        output: '5',
        note: '4 在 5 的子树中，5 本身就是最近公共祖先。',
      },
      constraints: ['所有节点值互不相同', 'p 和 q 均存在于树中', '普通二叉树（非 BST）'],
    },
    code: {
      approach: '后序递归自底向上汇总',
      java: `class Solution {
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        // 1. 递归出口：越过叶子或命中 p / q
        if (root == null || root == p || root == q) {
            return root;
        }

        // 2. 后序递归：先查左右子树
        TreeNode left = lowestCommonAncestor(root.left, p, q);
        TreeNode right = lowestCommonAncestor(root.right, p, q);

        // 3. 左右都非空则当前节点是 LCA，否则透传非空侧
        if (left != null && right != null) {
            return root;
        }
        return left != null ? left : right;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '；空间 ',
        { strong: 'O(h)' },
        '（h 为树高，最坏链状树 O(n)）。',
      ],
    },
    walkthrough: [
      [
        '先看函数的返回值含义：在以 ',
        { code: 'root' },
        ' 为根的子树里找 ',
        { code: 'p' },
        ' 和 ',
        { code: 'q' },
        '，找到谁就返回谁，两个都找到就返回它们的最近公共祖先，一个都没找到返回 ',
        { code: 'null' },
        '。本题是普通二叉树没有大小顺序，不能像 BST 那样按值往单侧剪枝，只能用 ',
        { term: '后序汇总' },
        ' 先查完左右再判断。',
      ],
      [
        '第 1 块遇到空节点或命中 ',
        { code: 'p / q' },
        ' 时直接返回 ',
        { code: 'root' },
        '。这里容易犯嘀咕：',
        { red: '遇到 p 就立刻 return，万一 q 藏在 p 下面怎么办？' },
        '其实没关系，题目保证 p、q 都在树里，如果 q 真在 p 子树里，那 p 本身就是 LCA，不用再往下搜；如果 q 在树的另一侧，另一侧分支会把 q 报上来，汇总到公共祖先时刚好进入第 3 块的 ',
        { code: 'left != null && right != null' },
        '。',
      ],
      [
        '第 2 块拿回左右子树的结果后，第 3 块分两种情况收口：两边都非空说明 p 和 q 刚好分居当前节点两侧，当前 ',
        { code: 'root' },
        ' 就是答案；只有一边非空（或者全空）就直接把那一侧的返回值原样往上透传。',
      ],
    ],
    dataStructures: {
      relatedDs: 'tree-graph',
      methods: [
        {
          method: 'root == p || root == q',
          structure: 'TreeNode',
          action: '直接比较节点对象引用',
          complexity: 'O(1)',
          tip: ['参数传入的就是树里的 ', { code: 'TreeNode' }, ' 对象，直接用引用判等。'],
        },
      ],
    },
  },

  // 9. 图论 -> #207 课程表
  {
    id: 207,
    topicId: 9,
    title: '课程表',
    enTitle: 'Course Schedule',
    difficulty: '中等',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V + E)',
    tags: ['图论', '拓扑排序', 'BFS 队列', '邻接表'],
    brief: {
      summary: [
        '共 ',
        { code: 'numCourses' },
        ' 门课，',
        { code: '[a, b]' },
        ' 表示学 ',
        { code: 'a' },
        ' 前必须先学 ',
        { code: 'b' },
        '，判断是否能修完所有课程（即有向图无环）。',
      ],
      example: {
        input: 'numCourses = 2, prerequisites = [[1,0],[0,1]]',
        output: 'false',
        note: '0 和 1 互相依赖成环，无法修完。',
      },
      constraints: ['1 ≤ V ≤ 2000', '0 ≤ E ≤ 5000', '等价于有向图存在拓扑序'],
    },
    code: {
      approach: 'Kahn BFS 拓扑排序（邻接表 + 入度表 + 队列）',
      java: `import java.util.*;

class Solution {
    public boolean canFinish(int numCourses, int[][] prerequisites) {
        // 1. 建邻接表与入度表
        List<List<Integer>> graph = new ArrayList<>();
        int[] indegree = new int[numCourses];
        for (int i = 0; i < numCourses; i++) {
            graph.add(new ArrayList<>());
        }
        for (int[] pre : prerequisites) {
            int course = pre[0], dep = pre[1];
            graph.get(dep).add(course);
            indegree[course]++;
        }

        // 2. 所有入度为 0 的课程先入队
        Queue<Integer> queue = new ArrayDeque<>();
        for (int i = 0; i < numCourses; i++) {
            if (indegree[i] == 0) queue.offer(i);
        }

        // 3. BFS 逐层剥离，统计修完的课程数
        int finished = 0;
        while (!queue.isEmpty()) {
            int cur = queue.poll();
            finished++;
            for (int next : graph.get(cur)) {
                if (--indegree[next] == 0) {
                    queue.offer(next);
                }
            }
        }
        return finished == numCourses;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(V + E)' },
        '；空间 ',
        { strong: 'O(V + E)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '先修关系本质是有向图，能全部修完等价于图里没有环，也就是能跑完 ',
        { term: '拓扑排序' },
        '。第 1 块用 ',
        { term: '邻接表' },
        ' 存每门课解锁哪些后续课，用 ',
        { code: 'indegree[i]' },
        ' 记第 i 门课还差几门先修课。',
      ],
      [
        '第 1 块有两处容易写错：一是 ',
        { red: '必须先循环 numCourses 次往 graph 里填满空 ArrayList' },
        '，不然 ',
        { code: 'graph.get(dep)' },
        ' 直接越界；二是',
        { red: '边方向别建反' },
        '，',
        { code: '[course, dep]' },
        ' 是先学 ',
        { code: 'dep' },
        ' 再学 ',
        { code: 'course' },
        '，所以边从 ',
        { code: 'dep' },
        ' 指向 ',
        { code: 'course' },
        '，入度加在 ',
        { code: 'indegree[course]' },
        ' 上。',
      ],
      [
        '第 2 块把所有入度为 0、没有前置依赖的课放进队列。第 3 块每次弹出当前可学的课 ',
        { code: 'cur' },
        '，把已修计数 ',
        { code: 'finished++' },
        '，同时把所有依赖它的后继课入度减 1；减到 0 就立刻入队。处在环上的课入度永远大于 0，进不了队列，所以最后直接比较 ',
        { code: 'finished == numCourses' },
        ' 即可。',
      ],
    ],
    dataStructures: {
      relatedDs: 'tree-graph',
      methods: [
        {
          method: 'List<List<Integer>> graph = new ArrayList<>()',
          structure: '邻接表',
          action: '存每个顶点的出边列表',
          complexity: 'O(V + E)',
          tip: ['稀疏图标准存法，建完先循环初始化 V 个空 List。'],
        },
        {
          method: 'Queue<Integer> queue = new ArrayDeque<>()',
          structure: 'BFS 队列',
          action: '存放当前入度归零的节点',
          complexity: 'O(1)',
          tip: ['用 ', { code: 'offer / poll / isEmpty' }, '，不混栈方法。'],
        },
        {
          method: 'int[] indegree = new int[numCourses]',
          structure: '入度数组',
          action: '记录每门课剩余前置数',
          complexity: 'O(1)',
          tip: ['只有减到 0 时才入队，保证每个节点最多入队一次。'],
        },
      ],
    },
  },

  // 10. 回溯 -> #46 全排列
  {
    id: 46,
    topicId: 10,
    title: '全排列',
    enTitle: 'Permutations',
    difficulty: '中等',
    timeComplexity: 'O(n · n!)',
    spaceComplexity: 'O(n)',
    tags: ['回溯算法', 'used 数组'],
    brief: {
      summary: [
        '给定不含重复数字的数组 ',
        { code: 'nums' },
        '，返回其所有可能的全排列，顺序任意。',
      ],
      example: {
        input: 'nums = [1, 2, 3]',
        output: '[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]',
        note: '共 3! = 6 种排列。',
      },
      constraints: ['1 ≤ n ≤ 6', '元素互不相同'],
    },
    code: {
      approach: '回溯 + used 数组',
      java: `import java.util.*;

class Solution {
    private final List<List<Integer>> res = new ArrayList<>();

    public List<List<Integer>> permute(int[] nums) {
        List<Integer> path = new ArrayList<>();
        boolean[] used = new boolean[nums.length];
        dfs(nums, used, path);
        return res;
    }

    private void dfs(int[] nums, boolean[] used, List<Integer> path) {
        // 1. 凑满长度，深拷贝收集结果
        if (path.size() == nums.length) {
            res.add(new ArrayList<>(path));
            return;
        }

        // 2. 枚举未用元素：做选择 -> 递归 -> 撤销
        for (int i = 0; i < nums.length; i++) {
            if (used[i]) continue;

            path.add(nums[i]);
            used[i] = true;

            dfs(nums, used, path);

            path.remove(path.size() - 1);
            used[i] = false;
        }
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n · n!)' },
        '（共 n! 个排列，每次深拷贝 O(n)）；不计输出空间为 ',
        { strong: 'O(n)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '排列和组合不同，顺序不同算不同答案（',
        { code: '[1,2]' },
        ' 和 ',
        { code: '[2,1]' },
        ' 都要），所以第 2 块每层循环都必须从 ',
        { code: 'i = 0' },
        ' 重新开始扫，靠一个 ',
        { code: 'boolean[] used' },
        ' 标记当前路径已经选过哪些下标。',
      ],
      [
        '第 1 块到达终止条件 ',
        { code: 'path.size() == nums.length' },
        ' 时收集一个完整排列。这里千万注意：',
        { red: '必须写 res.add(new ArrayList<>(path))' },
        '（',
        { term: '深拷贝收集' },
        '）。整个搜索过程都在改同一个 ',
        { code: 'path' },
        ' 对象，如果直接 ',
        { code: 'res.add(path)' },
        '，等递归退栈撤销完之后，结果集里全是空列表。',
      ],
      [
        '第 2 块递归前后严格成对操作：进入前加入 ',
        { code: 'path' },
        ' 并把 ',
        { code: 'used[i]' },
        ' 置 ',
        { code: 'true' },
        '，返回后删掉末尾并改回 ',
        { code: 'false' },
        '，保证不影响后面的兄弟分支。删末尾务必传下标 ',
        { red: 'path.remove(path.size() - 1)' },
        '，不要传 ',
        { code: 'nums[i]' },
        '，Java 会把 ',
        { code: 'int' },
        ' 参数当下标去删导致越界。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'res.add(new ArrayList<>(path))',
          structure: 'ArrayList',
          action: '深拷贝当前路径',
          complexity: 'O(n)',
          tip: ['保存独立副本，不受后续回溯修改影响。'],
        },
        {
          method: 'path.remove(path.size() - 1)',
          structure: 'ArrayList',
          action: '撤销最后一个选择',
          complexity: 'O(1)',
          tip: ['删末尾元素 O(1)；参数必须传下标而不是元素值。'],
        },
        {
          method: 'boolean[] used = new boolean[nums.length]',
          structure: 'boolean[]',
          action: 'O(1) 判断下标是否已选',
          complexity: 'O(1)',
          tip: ['比 ', { code: 'path.contains()' }, ' 的 O(n) 查找更快。'],
        },
      ],
    },
  },

  // 11. 二分查找 -> #34 查找元素的第一个和最后一个位置
  {
    id: 34,
    topicId: 11,
    title: '查找元素的第一个和最后一个位置',
    enTitle: 'Find First and Last Position of Element in Sorted Array',
    difficulty: '中等',
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(1)',
    tags: ['二分查找', 'lowerBound', '边界收缩'],
    brief: {
      summary: [
        '在非递减数组 ',
        { code: 'nums' },
        ' 中找出 ',
        { code: 'target' },
        ' 出现的起始和结束下标，不存在返回 ',
        { code: '[-1, -1]' },
        '，时间要求 O(log n)。',
      ],
      example: {
        input: 'nums = [5, 7, 7, 8, 8, 10], target = 8',
        output: '[3, 4]',
        note: '第一个 >= 8 在下标 3，第一个 >= 9 在下标 5，减一得 4。',
      },
      constraints: ['0 ≤ n ≤ 10⁵（可能为空数组）', '必须严格 O(log n)'],
    },
    code: {
      approach: '复用闭区间 lowerBound 查找左右边界',
      java: `class Solution {
    public int[] searchRange(int[] nums, int target) {
        if (nums == null || nums.length == 0) return new int[]{-1, -1};

        // 1. 找左边界并校验 target 是否存在
        int leftBound = lowerBound(nums, target);
        if (leftBound == nums.length || nums[leftBound] != target) {
            return new int[]{-1, -1};
        }

        // 2. 找 target + 1 的左边界再减一，即右边界
        int rightBound = lowerBound(nums, target + 1) - 1;
        return new int[]{leftBound, rightBound};
    }

    // 3. 闭区间二分：返回第一个 >= value 的下标
    private int lowerBound(int[] nums, int value) {
        int left = 0, right = nums.length - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] >= value) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        }
        return left;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(log n)' },
        '（两次二分）；空间 ',
        { strong: 'O(1)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '不能用普通二分找到一个 ',
        { code: 'target' },
        ' 再往左右线性扩展，数组全一样时会退化成 O(n)。这里把问题统一到第 3 块的 ',
        { term: 'lowerBound' },
        '：在非递减数组里找第一个 ',
        { code: '>= value' },
        ' 的位置。',
      ],
      [
        '第 3 块用左闭右闭区间 ',
        { code: '[left, right]' },
        '，因为 ',
        { code: 'left == right' },
        ' 时还剩 1 个元素没检查，循环必须写 ',
        { red: 'while (left <= right)' },
        '。中点写 ',
        { term: '防溢出中点' },
        '。核心在于 ',
        { red: 'nums[mid] >= value 时不能直接 return' },
        '，遇到相等说明左边可能还有更靠前的目标，只能压低右界 ',
        { code: 'right = mid - 1' },
        ' 继续往左找；循环结束时 ',
        { code: 'left' },
        ' 停在第一个 ',
        { code: '>= value' },
        ' 的下标（若全都比 value 小，停在 ',
        { code: 'nums.length' },
        '）。',
      ],
      [
        '第 1 块拿到 ',
        { code: 'leftBound' },
        ' 后，校验存在性时',
        { red: '必须先判 leftBound == nums.length 再取 nums[leftBound]' },
        '，利用短路求值防越界。确认 target 存在后，第 2 块直接复用同一个函数找第一个 ',
        { code: '>= target + 1' },
        ' 的位置再减 1，就是最后一个等于 target 的下标，省掉再写第二套右边界二分。',
      ],
    ],
    dataStructures: {
      methods: [
        {
          method: 'lowerBound(nums, target)',
          structure: '二分原语',
          action: '定位首个 >= target 的位置',
          complexity: 'O(log n)',
          tip: ['等价 C++ 的 ', { code: 'std::lower_bound' }, '，#35 搜索插入位置可直接套用。'],
        },
        {
          method: 'lowerBound(nums, target + 1) - 1',
          structure: '二分原语',
          action: '复用同一函数找右边界',
          complexity: 'O(log n)',
          tip: ['题目范围 ', { code: 'target ≤ 10⁹' }, '，', { code: 'target + 1' }, ' 不会溢出。'],
        },
      ],
    },
  },

  // 12. 栈 -> #739 每日温度
  {
    id: 739,
    topicId: 12,
    title: '每日温度',
    enTitle: 'Daily Temperatures',
    difficulty: '中等',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    tags: ['单调栈', 'ArrayDeque', '存下标'],
    brief: {
      summary: [
        '给定每日温度数组 ',
        { code: 'temperatures' },
        '，返回数组 ',
        { code: 'answer' },
        '，',
        { code: 'answer[i]' },
        ' 表示第 i 天后还要等几天才会出现更高温度（之后没有则为 0）。',
      ],
      example: {
        input: 'temperatures = [73, 74, 75, 71, 69, 72, 76, 73]',
        output: '[1, 1, 4, 2, 1, 1, 0, 0]',
        note: '下标 2（75°）等到下标 6（76°），差值 6 - 2 = 4 天。',
      },
      constraints: ['1 ≤ n ≤ 10⁵', '必须严格更高才算升温'],
    },
    code: {
      approach: '单调递减栈（ArrayDeque 存下标）',
      java: `import java.util.*;

class Solution {
    public int[] dailyTemperatures(int[] temperatures) {
        int n = temperatures.length;
        int[] answer = new int[n];
        Deque<Integer> stack = new ArrayDeque<>();

        for (int i = 0; i < n; i++) {
            // 1. 当前温度高于栈顶：循环弹栈结算天数差
            while (!stack.isEmpty() && temperatures[i] > temperatures[stack.peek()]) {
                int prevIndex = stack.pop();
                answer[prevIndex] = i - prevIndex;
            }
            // 2. 当前下标入栈等待更高温度
            stack.push(i);
        }
        return answer;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（每个下标至多入栈、出栈各 1 次）；空间 ',
        { strong: 'O(n)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '这题要对每一天找右侧第一个更高的温度。如果每天往后硬扫，递减数组会退化成 O(n²)。这里用 ',
        { term: 'ArrayDeque' },
        ' 当 ',
        { term: '单调栈' },
        '，专门存那些“还没等到升温”的天的下标，让栈内对应温度从栈底到栈顶保持非递增。',
      ],
      [
        '第 1 块 ',
        { code: 'while' },
        ' 是核心结算逻辑：如果第 ',
        { code: 'i' },
        ' 天比栈顶那天更热，说明栈顶等到了答案，弹出并记下天数差 ',
        { code: 'i - prevIndex' },
        '。因为新的一天可能同时比栈里连续好几天都热，所以必须用 ',
        { code: 'while' },
        ' 循环弹。这里有两个别写错的细节：比较符必须写严格大于 ',
        { red: '>' },
        '（连续两天温度相同不算升温，不能写 ',
        { code: '>=' },
        '）；栈里要存',
        { red: '下标' },
        '而不是温度，不然算不出 ',
        { code: 'i - prevIndex' },
        '。',
      ],
      [
        '第 2 块把当前下标压入栈开始等待。循环结束后栈里还剩的元素说明后面再没出现更高温度，因为 Java 的 ',
        { code: 'int[]' },
        ' 默认初始值本来就是 0，不需要再额外清空栈。',
      ],
    ],
    dataStructures: {
      relatedDs: 'stack-queue',
      methods: [
        {
          method: 'Deque<Integer> stack = new ArrayDeque<>()',
          structure: 'ArrayDeque（栈）',
          action: '创建栈容器',
          complexity: 'O(1)',
          tip: ['代替老旧的 ', { code: 'Stack' }, '，没有同步锁开销。'],
        },
        {
          method: 'stack.push(i) / stack.pop() / stack.peek()',
          structure: 'ArrayDeque（栈）',
          action: '压栈 / 弹栈 / 看栈顶',
          complexity: 'O(1)',
          tip: ['调用 ', { code: 'peek / pop' }, ' 前先判 ', { code: '!stack.isEmpty()' }, '。'],
        },
      ],
    },
  },
];
