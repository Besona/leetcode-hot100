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
    derivation: {
      steps: [
        { label: '需求', title: 'O(1) 查找 + O(1) 调序', sub: '单用 Map 或单用链表都不够' },
        { label: '组合', title: 'HashMap + 双向链表', sub: 'Map 存节点引用，链表排新旧', accent: 'blue' },
        { label: '简化', title: '头尾双哨兵', sub: '消除所有空指针特判', accent: 'blue' },
        { label: '同步', title: 'Node 同时存 key', sub: '淘汰尾节点时同步删 Map', accent: 'red' },
      ],
      notes: [
        {
          label: '核心思路',
          body: ['约定 ', { code: 'head.next' }, ' 最新、', { code: 'tail.prev' }, ' 最旧。任何被 ', { code: 'get' }, ' 或更新的节点都执行 ', { code: 'remove(node)' }, ' + ', { code: 'addToHead(node)' }, '；超容时淘汰 ', { code: 'tail.prev' }, '。'],
        },
        {
          label: '易错',
          kind: 'pitfall',
          body: ['必须用', { term: '双向链表' }, '，因为摘除中间节点需要改前驱的 ', { code: 'next' }, '，单向链表拿不到前驱会退化为 O(n)。'],
        },
        {
          label: '易错',
          kind: 'pitfall',
          body: [{ red: 'Node 里必须保存 key' }, '。超容删尾节点 ', { code: 'oldest = tail.prev' }, ' 时要同步执行 ', { code: 'map.remove(oldest.key)' }, '，只存 value 删不掉 Map 里的对应项。更新已有 key 时别误触发超容淘汰。'],
        },
      ],
    },
    code: {
      approach: 'HashMap + 双向链表（带头尾双哨兵）',
      java: `import java.util.*;

class LRUCache {
    private static class Node {
        int key, value; // 存 key 用于淘汰尾部时同步删除 Map
        Node prev, next;
        Node(int key, int value) {
            this.key = key;
            this.value = value;
        }
    }

    private final int capacity;
    private final Map<Integer, Node> map = new HashMap<>();
    private final Node head = new Node(0, 0); // 头哨兵（最新侧）
    private final Node tail = new Node(0, 0); // 尾哨兵（最旧侧）

    public LRUCache(int capacity) {
        this.capacity = capacity;
        head.next = tail;
        tail.prev = head;
    }

    public int get(int key) {
        Node node = map.get(key);
        if (node == null) return -1;
        remove(node);
        addToHead(node);
        return node.value;
    }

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
    dataStructures: {
      relatedDs: 'linked-list',
      methods: [
        {
          method: 'Map<Integer, Node> map = new HashMap<>()',
          structure: 'HashMap',
          action: 'key 直接定位到链表节点',
          complexity: 'O(1)',
          tip: ['Value 存 ', { code: 'Node' }, ' 引用而不是裸值，拿到节点就能 O(1) 调链表位置。'],
        },
        {
          method: 'head.next = tail; tail.prev = head;',
          structure: '头尾双哨兵',
          action: '初始化永不为空的链表框架',
          complexity: 'O(1)',
          tip: ['配合 ', { term: '哨兵节点' }, '，', { code: 'remove' }, ' 与 ', { code: 'addToHead' }, ' 都不需要判空。'],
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
    derivation: {
      steps: [
        { label: '定义', title: '明确递归返回值', sub: '子树里找到的 p / q / LCA', accent: 'blue' },
        { label: '出口', title: '遇 null / p / q 直返', sub: '不用再往 p 或 q 下方搜' },
        { label: '遍历', title: '后序拿左右结果', sub: '先查 left 再查 right', accent: 'blue' },
        { label: '汇总', title: '双非空即当前 root', sub: '单非空原样往上透传', accent: 'red' },
      ],
      notes: [
        {
          label: '核心思路',
          body: ['典型的 ', { term: '后序汇总' }, '：父节点拿到左右子树返回结果后，如果两边都非空，说明 p、q 分布在两侧，当前 ', { code: 'root' }, ' 就是 LCA；如果只有一边非空，就把那一边的结果往上传递。'],
        },
        {
          label: '易错',
          kind: 'pitfall',
          body: ['遇到 ', { code: 'root == p' }, ' 立刻返回不会漏掉 q 在 p 子树里的情况：因为题目保证 p、q 都在树中，如果 q 在 p 下方，p 本身就是答案；如果 q 在别处，另一侧分支会把 q 报上来，到公共祖先处刚好合并。'],
        },
        {
          label: '区分',
          body: ['本题是普通二叉树，不能按节点值大小剪枝（那是 #235 二叉搜索树的做法）。'],
        },
      ],
    },
    code: {
      approach: '后序递归自底向上汇总',
      java: `class Solution {
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        if (root == null || root == p || root == q) {
            return root;
        }

        TreeNode left = lowestCommonAncestor(root.left, p, q);
        TreeNode right = lowestCommonAncestor(root.right, p, q);

        // 左右都找到了目标，说明 p、q 在当前节点两侧
        if (left != null && right != null) {
            return root;
        }
        // 只有一侧有结果（或全空），直接向上传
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
    dataStructures: {
      relatedDs: 'tree-graph',
      methods: [
        {
          method: 'root == p || root == q',
          structure: 'TreeNode',
          action: '直接比较节点对象引用',
          complexity: 'O(1)',
          tip: ['参数传入的就是树里的 ', { code: 'TreeNode' }, ' 对象，直接用引用判等即可。'],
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
    derivation: {
      steps: [
        { label: '建模', title: '依赖转有向边', sub: '[a, b] 建边 b → a', accent: 'blue' },
        { label: '建图', title: '邻接表 + 入度表', sub: 'indegree[a] 记前置课数量', accent: 'blue' },
        { label: '入队', title: '入度为 0 先入队', sub: '无前置依赖可直接修' },
        { label: '判环', title: '出队数 == V ?', sub: '有环节点永远无法入队', accent: 'red' },
      ],
      notes: [
        {
          label: '核心思路',
          body: ['用 ', { term: '拓扑排序' }, ' 不断出队入度为 0 的课程，并把依赖它的后继课程入度减 1；入度降为 0 就入队。环里的节点入度永远大于 0，所以 ', { code: 'finished == numCourses' }, ' 等价于无环。'],
        },
        {
          label: '易错',
          kind: 'pitfall',
          body: [{ red: '边方向别建反' }, '：', { code: '[a, b]' }, ' 是先学 b 再学 a，所以边是 ', { code: 'b -> a' }, '，入度加在 ', { code: 'indegree[a]' }, ' 上。'],
        },
        {
          label: '易错',
          kind: 'pitfall',
          body: ['Java 建邻接表 ', { code: 'List<List<Integer>>' }, ' 时，必须先循环 ', { code: 'numCourses' }, ' 次 ', { code: 'graph.add(new ArrayList<>())' }, '，否则后面 ', { code: 'graph.get(dep)' }, ' 会越界。'],
        },
      ],
    },
    code: {
      approach: 'Kahn BFS 拓扑排序（邻接表 + 入度表 + 队列）',
      java: `import java.util.*;

class Solution {
    public boolean canFinish(int numCourses, int[][] prerequisites) {
        List<List<Integer>> graph = new ArrayList<>();
        int[] indegree = new int[numCourses];
        for (int i = 0; i < numCourses; i++) {
            graph.add(new ArrayList<>());
        }
        for (int[] pre : prerequisites) {
            int course = pre[0], dep = pre[1];
            graph.get(dep).add(course); // 边：dep -> course
            indegree[course]++;
        }

        Queue<Integer> queue = new ArrayDeque<>();
        for (int i = 0; i < numCourses; i++) {
            if (indegree[i] == 0) queue.offer(i);
        }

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
    dataStructures: {
      relatedDs: 'tree-graph',
      methods: [
        {
          method: 'List<List<Integer>> graph = new ArrayList<>()',
          structure: '邻接表',
          action: '存每个顶点的出边列表',
          complexity: 'O(V + E)',
          tip: ['稀疏图标准存法，比邻接矩阵省空间。'],
        },
        {
          method: 'Queue<Integer> queue = new ArrayDeque<>()',
          structure: 'BFS 队列',
          action: '维护入度归零的可学课程',
          complexity: 'O(1)',
          tip: ['用 ', { code: 'offer / poll / isEmpty' }, '，不要和栈方法混写。'],
        },
        {
          method: 'int[] indegree = new int[numCourses]',
          structure: '入度数组',
          action: '记录剩余先修课数',
          complexity: 'O(1)',
          tip: ['减到 0 的那一刻立刻入队，保证每个顶点至多入队一次。'],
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
    derivation: {
      steps: [
        { label: '决策树', title: '逐位填数', sub: '每层从 0 到 n-1 枚举' },
        { label: '防重', title: 'boolean[] used', sub: '跳过当前路径已选下标', accent: 'blue' },
        { label: '回溯', title: '选 → 递归 → 撤销', sub: '对称恢复 path 和 used', accent: 'blue' },
        { label: '收集', title: '深拷贝快照', sub: 'new ArrayList<>(path)', accent: 'red' },
      ],
      notes: [
        {
          label: '核心思路',
          body: ['排列看顺序，所以每层循环都从 ', { code: '0' }, ' 开始，用 ', { code: 'used[i]' }, ' 标记哪些下标已经在当前路径里。走完递归返回时按 ', { term: '回溯三步' }, ' 原样撤销。'],
        },
        {
          label: '易错',
          kind: 'pitfall',
          body: ['收集结果必须写 ', { red: 'res.add(new ArrayList<>(path))' }, '（', { term: '深拷贝收集' }, '）。直接传 ', { code: 'path' }, ' 引用，递归退栈清空后答案里全是空列表。'],
        },
        {
          label: '易错',
          kind: 'pitfall',
          body: ['撤销末尾元素写 ', { code: 'path.remove(path.size() - 1)' }, '，不能传 ', { code: 'nums[i]' }, '（', { code: 'List<Integer>.remove(int)' }, ' 会把参数当下标去删）。'],
        },
      ],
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
        if (path.size() == nums.length) {
            res.add(new ArrayList<>(path)); // 必须深拷贝，不能直接 add(path)
            return;
        }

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
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'res.add(new ArrayList<>(path))',
          structure: 'ArrayList',
          action: '深拷贝当前路径',
          complexity: 'O(n)',
          tip: ['保存当前快照，不受后续回溯撤销影响。'],
        },
        {
          method: 'path.remove(path.size() - 1)',
          structure: 'ArrayList',
          action: '撤销最后一个选择',
          complexity: 'O(1)',
          tip: ['删末尾元素不触发数组搬移；参数传下标而不是值。'],
        },
        {
          method: 'boolean[] used = new boolean[nums.length]',
          structure: 'boolean[]',
          action: 'O(1) 判断下标是否已选',
          complexity: 'O(1)',
          tip: ['比 ', { code: 'path.contains()' }, ' 的 O(n) 查找快。'],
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
    derivation: {
      steps: [
        { label: '痛点', title: '普通二分不保边界', sub: '找到后线性向两侧扩最坏 O(n)' },
        { label: '原语', title: '手写 lowerBound', sub: '找第一个 >= value 的位置', accent: 'blue' },
        { label: '校验', title: '查左界判是否存在', sub: '越界或值不等返 [-1, -1]', accent: 'red' },
        { label: '复用', title: '右界 = lowerBound(t+1)-1', sub: '只写一套二分逻辑', accent: 'blue' },
      ],
      notes: [
        {
          label: '核心思路',
          body: ['写一个闭区间 ', { term: 'lowerBound' }, ' 找第一个 ', { code: '>= value' }, ' 的下标：左界就是 ', { code: 'lowerBound(target)' }, '，因为元素都是整数，最后一个 ', { code: '== target' }, ' 的位置等于 ', { code: 'lowerBound(target + 1) - 1' }, '。'],
        },
        {
          label: '边界',
          kind: 'pitfall',
          body: ['找左边界时', { red: '不能在 nums[mid] == value 时提前 return' }, '，必须把等号并进 ', { code: 'nums[mid] >= value' }, ' 分支并执行 ', { code: 'right = mid - 1' }, ' 继续往左压；循环条件用 ', { code: 'while (left <= right)' }, '。'],
        },
        {
          label: '边界',
          kind: 'pitfall',
          body: ['校验存在性必须先判越界再取值：', { code: 'if (leftBound == nums.length || nums[leftBound] != target)' }, '，否则 target 大于全数组时下标越界。中点写 ', { term: '防溢出中点' }, '。'],
        },
      ],
    },
    code: {
      approach: '复用闭区间 lowerBound 查找左右边界',
      java: `class Solution {
    public int[] searchRange(int[] nums, int target) {
        if (nums == null || nums.length == 0) return new int[]{-1, -1};

        int leftBound = lowerBound(nums, target);
        if (leftBound == nums.length || nums[leftBound] != target) {
            return new int[]{-1, -1};
        }

        int rightBound = lowerBound(nums, target + 1) - 1;
        return new int[]{leftBound, rightBound};
    }

    // 返回非递减数组中第一个 >= value 的下标（全小于则返回 nums.length）
    private int lowerBound(int[] nums, int value) {
        int left = 0, right = nums.length - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] >= value) {
                right = mid - 1; // 找最左边界：命中相等也要继续向左缩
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
    dataStructures: {
      methods: [
        {
          method: 'lowerBound(nums, target)',
          structure: '二分原语',
          action: '找首个 >= target 下标',
          complexity: 'O(log n)',
          tip: ['等价 C++ 的 ', { code: 'std::lower_bound' }, '，#35 搜索插入位置可直接复用。'],
        },
        {
          method: 'lowerBound(nums, target + 1) - 1',
          structure: '二分原语',
          action: '定位右边界',
          complexity: 'O(log n)',
          tip: ['题目限制 ', { code: 'target ≤ 10⁹' }, '，', { code: 'target + 1' }, ' 不会 int 溢出。'],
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
    derivation: {
      steps: [
        { label: '归类', title: '找右侧首个更大', sub: '单调栈典型信号' },
        { label: '栈义', title: '存未升温的下标', sub: '栈底到栈顶温度非递增', accent: 'blue' },
        { label: '结算', title: '新温 > 栈顶循环弹', sub: 'answer[prev] = i - prev', accent: 'red' },
        { label: '善后', title: '栈内剩余不处理', sub: 'int[] 默认初值就是 0' },
      ],
      notes: [
        {
          label: '核心思路',
          body: ['用 ', { term: '单调栈' }, ' 存还没等到升温的下标。新一天温度高于栈顶时，它可能同时是栈里连续多天的答案，所以用 ', { code: 'while' }, ' 循环弹出结算天数差。'],
        },
        {
          label: '边界',
          kind: 'pitfall',
          body: ['判断条件必须写严格大于 ', { red: '>' }, '，不能写 ', { code: '>=' }, '（连续两天一样热不算升温）。'],
        },
        {
          label: '易错',
          kind: 'pitfall',
          body: ['栈里存', { strong: '下标' }, '不存温度：既能通过 ', { code: 'temperatures[idx]' }, ' 比较大小，又能直接算差值 ', { code: 'i - prevIndex' }, ' 并填进 ', { code: 'answer[prevIndex]' }, '。'],
        },
      ],
    },
    code: {
      approach: '单调递减栈（ArrayDeque 存下标）',
      java: `import java.util.*;

class Solution {
    public int[] dailyTemperatures(int[] temperatures) {
        int n = temperatures.length;
        int[] answer = new int[n]; // 默认为 0，遍历完留在栈里的下标无需再处理
        Deque<Integer> stack = new ArrayDeque<>(); // 存下标，对应温度从底到顶非递增

        for (int i = 0; i < n; i++) {
            while (!stack.isEmpty() && temperatures[i] > temperatures[stack.peek()]) {
                int prevIndex = stack.pop();
                answer[prevIndex] = i - prevIndex;
            }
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
    dataStructures: {
      relatedDs: 'stack-queue',
      lead: ['用 ', { term: 'ArrayDeque' }, ' 当栈的标准写法（只用栈方法，不混队列方法）：'],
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
