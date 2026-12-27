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
    mantra: '哈希配双向，查移皆 O(1)；头尾双哨兵，访问挪头超容杀尾',
    tags: ['HashMap', '双向链表', '双哨兵', '系统设计'],
    brief: {
      summary: [
        '设计容量为 ',
        { code: 'capacity' },
        ' 的 ',
        { strong: 'LRU（最近最少使用）缓存' },
        '：支持 ',
        { code: 'get(key)' },
        ' 与 ',
        { code: 'put(key, value)' },
        '，超容时淘汰最久未使用的键，两操作均须 ',
        { red: 'O(1)' },
        '。',
      ],
      example: {
        input: 'cap=2: put(1,1), put(2,2), get(1)→1, put(3,3)[淘汰2], get(2)→-1',
        output: '[1, -1]',
        note: 'get(1) 会把 key=1 刷新为最新，因此放入 3 时淘汰最旧的 key=2。',
      },
      constraints: ['get / put 必须均摊 O(1)', 'put 已存在 key 需更新值并刷新活跃度'],
    },
    derivation: {
      steps: [
        { label: '瓶颈', title: '查要快 + 移顺序要快', sub: '单用 Map 无顺序，单用链表查 O(n)' },
        { label: '组合', title: 'HashMap + 双向链表', sub: 'Map 雷达定位，链表维护新旧轴', accent: 'blue' },
        { label: '技巧', title: '头尾双哨兵', sub: '彻底消灭判空分支', accent: 'blue' },
        { label: '关键', title: 'Node 同时存 key', sub: '杀尾节点时同步删 Map', accent: 'red' },
      ],
      bullets: [
        ['链表约定：', { blue: '头部（head.next）最新' }, '，', { red: '尾部（tail.prev）最旧' }, '。'],
        ['凡是被 ', { code: 'get' }, ' 或更新 ', { code: 'put' }, ' 的节点，统一执行「摘除 ', { code: 'remove' }, ' + 插到头部 ', { code: 'addToHead' }, '」。'],
      ],
    },
    pitfalls: {
      items: [
        {
          label: '面试必问 ①',
          title: '为什么一定要「双向」链表，单向链表不行吗？',
          body: [
            '把链表中间某节点摘出来挪到头部，必须修改它',
            { strong: '前驱节点的 next' },
            '。单向链表拿不到前驱，只能 O(n) 从头找；',
            { term: '双向链表' },
            '有 ',
            { code: 'node.prev' },
            '，O(1) 瞬间摘除。',
          ],
        },
        {
          label: '面试必问 ②',
          title: '为什么 Node 里必须存 key，光存 value 不够吗？',
          body: [
            '超容时我们拿到尾节点 ',
            { code: 'last = tail.prev' },
            '，不仅要从链表拔掉它，还必须同步执行 ',
            { code: 'map.remove(last.key)' },
            '。Node 里不存 ',
            { code: 'key' },
            ' 就不知道删 Map 里哪个键！',
          ],
          warning: ['同时别忘更新已存在 key 的 ', { code: 'put' }, ' 分支也要挪到头部，且不要触发超容判断。'],
        },
      ],
    },
    dataStructures: {
      lead: ['本题展示如何把 ', { code: 'HashMap' }, ' 与手写 ', { term: '双向链表' }, ' + ', { term: '哨兵节点' }, ' 严丝合缝组装：'],
      methods: [
        {
          method: 'Map<Integer, Node> map = new HashMap<>()',
          structure: 'HashMap',
          action: 'key → 链表节点引用',
          complexity: 'O(1)',
          tip: ['Value 存的是 ', { code: 'Node' }, ' 对象指针，而不是裸 int，才能直接 O(1) 操刀链表。'],
        },
        {
          method: 'head.next = tail; tail.prev = head;',
          structure: '头尾双哨兵',
          action: '初始化永不为空的链表框架',
          complexity: 'O(1)',
          tip: ['所有真实节点夹在 ', { code: 'head' }, ' 和 ', { code: 'tail' }, ' 之间，', { code: 'remove / addToHead' }, ' 全程零判空！'],
        },
        {
          method: 'remove(node) + addToHead(node)',
          structure: '自定义双向链表',
          action: '仅改 4 个指针完成摘插',
          complexity: 'O(1)',
          tip: ['把这两个原语抽成私有 helper，', { code: 'get' }, ' 和 ', { code: 'put' }, ' 代码立刻清爽一半。'],
        },
      ],
    },
    code: {
      approach: 'HashMap + 双向链表（带头尾哨兵，最优）',
      java: `import java.util.*;

class LRUCache {
    private static class Node {
        int key, value; // 必须存 key，淘汰尾部时同步删 Map 要用
        Node prev, next;
        Node(int key, int value) {
            this.key = key;
            this.value = value;
        }
    }

    private final int capacity;
    private final Map<Integer, Node> map = new HashMap<>();
    private final Node head = new Node(0, 0); // 头哨兵（最新一侧）
    private final Node tail = new Node(0, 0); // 尾哨兵（最旧一侧）

    public LRUCache(int capacity) {
        this.capacity = capacity;
        head.next = tail;
        tail.prev = head;
    }

    public int get(int key) {
        Node node = map.get(key);
        if (node == null) return -1;
        remove(node);
        addToHead(node); // 访问过 → 挪到头部变最新
        return node.value;
    }

    public void put(int key, int value) {
        Node node = map.get(key);
        if (node != null) {
            node.value = value; // 已存在：改值并刷新到头部
            remove(node);
            addToHead(node);
            return;
        }
        Node newNode = new Node(key, value);
        map.put(key, newNode);
        addToHead(newNode);
        if (map.size() > capacity) {
            Node oldest = tail.prev;  // 超容：淘汰尾部最久未使用节点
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
        ' 与 ',
        { code: 'put' },
        ' 均严格 ',
        { strong: 'O(1)' },
        '；空间 ',
        { strong: 'O(capacity)' },
        '。',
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
    mantra: '后序自底上报，遇空/目标即返；左右皆非空则当前为祖，单边非空透传',
    tags: ['二叉树', '后序 DFS', '自底向上递归'],
    brief: {
      summary: [
        '给定一棵普通二叉树和其中两个不同节点 ',
        { code: 'p, q' },
        '，返回它们的',
        { strong: '深度最大的公共祖先' },
        '（节点可以是自己的祖先）。',
      ],
      example: {
        input: 'root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 4',
        output: '5',
        note: '4 在 5 的子树中，节点本身也可作为自己的祖先，故 LCA 为 5。',
      },
      constraints: ['节点值互不相同', 'p != q 且保证都在树中', '普通二叉树（非 BST）'],
    },
    derivation: {
      steps: [
        { label: '语义', title: '定义递归返回值', sub: '返回子树中发现的 p / q / LCA', accent: 'blue' },
        { label: '终止', title: '遇 null / p / q 直返', sub: '向上级打报告' },
        { label: '顺序', title: '后序汇总左右', sub: '先查 left 和 right', accent: 'blue' },
        { label: '裁决', title: '双非空即当前根', sub: '单非空原样往上递', accent: 'red' },
      ],
      bullets: [
        ['这是 ', { term: '后序汇总' }, ' 最纯粹的教科书：父节点必须先拿到左右子树的搜索报告，才能判断 p、q 是否分居自己两侧。'],
        ['如果 ', { code: 'root == p' }, '，直接返回 ', { code: 'p' }, ' 无需再往下搜：若 q 在其子树里，p 本身就是 LCA；若 q 在别处，向上报 p 即可。'],
      ],
    },
    pitfalls: {
      items: [
        {
          label: '核心直觉',
          title: '为什么遇到 p 就立刻 return，不怕 q 藏在 p 下面吗？',
          body: [
            '正因为题目保证 p 和 q 都存在：如果 q 真的藏在 p 下方，那么 p 自己就是 LCA，继续往下找也是多此一举；如果 q 在树的另一侧，另一侧分支会上报 q，汇总到真正 LCA 时自然出现 ',
            { code: 'left != null && right != null' },
            '。',
          ],
        },
        {
          label: '与 BST 区分',
          title: '普通二叉树不能按节点值大小剪枝',
          body: [
            '只有 #235 二叉搜索树才能按 ',
            { code: 'val' },
            ' 决定往左还是往右；本题普通二叉树没有大小序，必须左右两边都搜。',
          ],
        },
      ],
    },
    dataStructures: {
      methods: [
        {
          method: 'TreeNode { int val; TreeNode left, right; }',
          structure: '二叉树节点',
          action: '左右子树指针引用比较',
          complexity: 'O(1)',
          tip: ['因为题目直接传入节点对象 ', { code: 'p, q' }, '，判等直接写 ', { code: 'root == p || root == q' }, ' 比较引用即可。'],
        },
      ],
    },
    code: {
      approach: '后序递归自底向上汇总（最优）',
      java: `class Solution {
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        // 1. 越过叶子或命中目标节点，立刻向上汇报
        if (root == null || root == p || root == q) {
            return root;
        }

        // 2. 后序遍历：先拿到左右子树的汇报
        TreeNode left = lowestCommonAncestor(root.left, p, q);
        TreeNode right = lowestCommonAncestor(root.right, p, q);

        // 3. 左右都有汇报 → p 和 q 分居两侧，当前 root 就是 LCA
        if (left != null && right != null) {
            return root;
        }

        // 4. 仅一侧有汇报（或全空）→ 原样向上透传
        return left != null ? left : right;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（每个节点至多访问一次）；空间 ',
        { strong: 'O(h)' },
        '（递归调用栈深度，最坏退化链状 O(n)）。',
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
    mantra: '建邻接表与入度表，入度 0 先入队，逐层剥离看计数是否满全员',
    tags: ['图论', '拓扑排序', 'BFS 队列', '邻接表'],
    brief: {
      summary: [
        '共 ',
        { code: 'numCourses' },
        ' 门课（编号 0..n-1），先修对 ',
        { code: '[a, b]' },
        ' 表示学 ',
        { code: 'a' },
        ' 前必先学 ',
        { code: 'b' },
        '，判断是否能修完所有课程（即',
        { strong: '有向图无环' },
        '）。',
      ],
      example: {
        input: 'numCourses = 2, prerequisites = [[1,0],[0,1]]',
        output: 'false',
        note: '0 → 1 → 0 互相死锁成环，无法修完。',
      },
      constraints: ['1 ≤ V ≤ 2000', '0 ≤ E ≤ 5000', '本质：有向图是否存在拓扑序（DAG）'],
    },
    derivation: {
      steps: [
        { label: '建模', title: '依赖转有向图', sub: '[a, b] 建边 b → a', accent: 'blue' },
        { label: '建图', title: '邻接表 + 入度表', sub: 'indegree[a] 记先修课数', accent: 'blue' },
        { label: '入队', title: '入度为 0 先学', sub: '无前置依赖全入 Queue' },
        { label: '剥离', title: 'BFS 削减后继入度', sub: '出队总数 == V 即无环', accent: 'red' },
      ],
      bullets: [
        ['一个有向图无环（DAG），当且仅当能通过 ', { term: '拓扑排序' }, ' 把全部 ', { code: 'V' }, ' 个节点都剥离出队。'],
        ['凡是处在环上的节点，入度永远 ≥ 1，永远进不了队列，最终 ', { code: 'count < numCourses' }, '。'],
      ],
    },
    pitfalls: {
      items: [
        {
          label: '最高频写反',
          title: '[a, b] 的边方向是 b → a，入度加在 a 上！',
          body: [
            '学 ',
            { code: 'pre[0]' },
            ' 之前必须先学 ',
            { code: 'pre[1]' },
            '，所以 ',
            { code: 'pre[1]' },
            ' 指向 ',
            { code: 'pre[0]' },
            '：',
            { code: 'graph.get(pre[1]).add(pre[0])' },
            '，',
            { code: 'indegree[pre[0]]++' },
            '。',
          ],
          warning: ['建图方向一旦写反，虽然判环结果恰好对称不变，但若扩展到 #210 输出上课顺序就会彻底倒序！务必写对。'],
        },
        {
          label: '邻接表初始化',
          title: '先初始化 V 个空 List，再塞边',
          body: [
            'Java 的 ',
            { code: 'List<List<Integer>>' },
            ' 初始长度为 0，必须先 ',
            { code: 'for (int i = 0; i < numCourses; i++) graph.add(new ArrayList<>());' },
            ' 才能 ',
            { code: 'graph.get(u).add(v)' },
            '。',
          ],
        },
      ],
    },
    dataStructures: {
      lead: ['本题涵盖图论最常用的两大标准工具：', { term: '邻接表' }, ' 与 ', { term: 'ArrayDeque' }, ' 普通 BFS 队列：'],
      methods: [
        {
          method: 'List<List<Integer>> graph = new ArrayList<>()',
          structure: '邻接表',
          action: '存储每个顶点的后继边列表',
          complexity: 'O(V + E)',
          tip: ['稀疏图标准表示，避免开 ', { code: 'V×V' }, ' 邻接矩阵浪费空间。'],
        },
        {
          method: 'Queue<Integer> queue = new ArrayDeque<>()',
          structure: 'BFS 队列',
          action: '按 FIFO 存放入度归零的可学课程',
          complexity: 'O(1)',
          tip: ['标准三件套：', { code: 'offer(x)' }, ' 入队、', { code: 'poll()' }, ' 出队、', { code: 'isEmpty()' }, ' 判空。'],
        },
        {
          method: 'int[] indegree = new int[numCourses]',
          structure: '入度数组',
          action: '记录每门课还剩几门先修课',
          complexity: 'O(1)',
          tip: ['后继入度减为 0 的那一刻立刻入队，保证每个节点至多入队一次。'],
        },
      ],
    },
    code: {
      approach: 'Kahn BFS 拓扑排序（邻接表 + 入度数组 + 队列，推荐）',
      java: `import java.util.*;

class Solution {
    public boolean canFinish(int numCourses, int[][] prerequisites) {
        // 1. 构建邻接表与入度表
        List<List<Integer>> graph = new ArrayList<>();
        int[] indegree = new int[numCourses];
        for (int i = 0; i < numCourses; i++) {
            graph.add(new ArrayList<>());
        }
        for (int[] pre : prerequisites) {
            int course = pre[0], dep = pre[1];
            graph.get(dep).add(course); // 边：先修课 dep -> 目标课 course
            indegree[course]++;
        }

        // 2. 所有入度为 0 的课程先入队（无先修依赖，可直接学）
        Queue<Integer> queue = new ArrayDeque<>();
        for (int i = 0; i < numCourses; i++) {
            if (indegree[i] == 0) queue.offer(i);
        }

        // 3. BFS 逐层剥离：修完一门就把它的后继入度 -1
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

        // 4. 所有课程都被剥离出队 ⇔ 图中无环
        return finished == numCourses;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(V + E)' },
        '（每个顶点入/出队一次，每条边扫描一次）；空间 ',
        { strong: 'O(V + E)' },
        '（邻接表 + 入度数组 + 队列）。',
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
    mantra: '选未用 → 递归 → 撤销，满长必 new ArrayList<>(path) 深拷贝',
    tags: ['回溯算法', 'used 数组', '决策树'],
    brief: {
      summary: [
        '给你一个',
        { strong: '不含重复数字' },
        '的整数数组 ',
        { code: 'nums' },
        '，返回其所有可能的全排列（顺序任意）。',
      ],
      example: {
        input: 'nums = [1, 2, 3]',
        output: '[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]',
        note: '共 3! = 6 种排列。',
      },
      constraints: ['1 ≤ n ≤ 6', '所有整数互不相同', '要求输出全部具体排列'],
    },
    derivation: {
      steps: [
        { label: '建模', title: '多叉决策树', sub: '第 k 层选第 k 个位置放谁' },
        { label: '防重', title: 'boolean[] used', sub: '每层从 0 扫，跳过已选', accent: 'blue' },
        { label: '模板', title: '选 → 递归 → 撤销', sub: '对称恢复 path 与 used', accent: 'blue' },
        { label: '收割', title: 'path 满长深拷贝', sub: 'new ArrayList<>(path)', accent: 'red' },
      ],
      bullets: [
        ['因为排列看顺序（', { code: '[1,2] ≠ [2,1]' }, '），每层循环都必须从 ', { code: 'i = 0' }, ' 开始，靠 ', { code: 'used[i]' }, ' 避免同条路径重复选同一元素。'],
        ['完整体现 ', { term: '回溯三步' }, '：进入前修改状态，返回后原样擦除。'],
      ],
    },
    pitfalls: {
      items: [
        {
          label: 'Java 头号坑',
          title: '收集答案必须 new ArrayList<>(path)！',
          body: [
            { code: 'path' },
            ' 是整个递归过程复用的同一个对象引用。如果不做 ',
            { term: '深拷贝收集' },
            '，递归彻底退栈撤销完毕后，',
            { code: 'res' },
            ' 里存的所有引用全都指向同一个空列表 ',
            { code: '[]' },
            '！',
          ],
          warning: ['牢记：', { code: 'res.add(new ArrayList<>(path));' }, ' 一字不能省。'],
        },
        {
          label: '对称撤销',
          title: 'path 删尾与 used[i] 置 false 缺一不可',
          body: [
            '删除 ',
            { code: 'ArrayList' },
            ' 末尾元素是 ',
            { code: 'path.remove(path.size() - 1)' },
            '（O(1)），切忌传 ',
            { code: 'nums[i]' },
            ' 当参数——那会调用按“下标”删的重载方法直接越界！',
          ],
        },
      ],
    },
    dataStructures: {
      methods: [
        {
          method: 'res.add(new ArrayList<>(path))',
          structure: 'ArrayList',
          action: '深拷贝当前路径快照',
          complexity: 'O(n)',
          tip: ['拷贝出独立副本放进结果集，防止后续回溯修改污染已收集答案。'],
        },
        {
          method: 'path.remove(path.size() - 1)',
          structure: 'ArrayList',
          action: '撤销最后一个选择',
          complexity: 'O(1)',
          tip: ['删末尾无需搬移元素；绝不能写 ', { code: 'path.remove(nums[i])' }, '！'],
        },
        {
          method: 'boolean[] used = new boolean[nums.length]',
          structure: 'boolean 数组',
          action: 'O(1) 标记元素是否在当前路径中',
          complexity: 'O(1)',
          tip: ['比 ', { code: 'path.contains(nums[i])' }, '（O(n)）更快且清晰。'],
        },
      ],
    },
    code: {
      approach: '标准回溯模板（path + used 数组，推荐）',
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
        // 1. 终止条件：凑满 n 个数，深拷贝快照入结果集
        if (path.size() == nums.length) {
            res.add(new ArrayList<>(path)); // 必须 new 副本，不能直接 add(path)
            return;
        }

        // 2. 枚举本层所有可选元素
        for (int i = 0; i < nums.length; i++) {
            if (used[i]) continue;

            // 做选择
            path.add(nums[i]);
            used[i] = true;

            dfs(nums, used, path);

            // 撤销选择（镜像恢复）
            path.remove(path.size() - 1);
            used[i] = false;
        }
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n · n!)' },
        '（共 n! 个排列，每个深拷贝耗时 O(n)）；不计输出空间为 ',
        { strong: 'O(n)' },
        '（递归栈 + path + used）。',
      ],
    },
  },

  // 11. 二分查找 -> #34 在排序数组中查找元素的第一个和最后一个位置
  {
    id: 34,
    topicId: 11,
    title: '查找元素的第一个和最后一个位置',
    enTitle: 'Find First and Last Position of Element in Sorted Array',
    difficulty: '中等',
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(1)',
    mantra: '复用 lowerBound：target 找左界，target+1 减一找右界',
    tags: ['二分查找', 'lowerBound', '边界收缩'],
    brief: {
      summary: [
        '在非递减有序数组 ',
        { code: 'nums' },
        ' 中找出 ',
        { code: 'target' },
        ' 的',
        { strong: '起始和结束下标' },
        '；不存在返回 ',
        { code: '[-1, -1]' },
        '，要求 ',
        { red: 'O(log n)' },
        '。',
      ],
      example: {
        input: 'nums = [5, 7, 7, 8, 8, 10], target = 8',
        output: '[3, 4]',
        note: '第一个 >= 8 在下标 3，第一个 >= 9 在下标 5，减一得右界 4。',
      },
      constraints: ['0 ≤ n ≤ 10⁵（可能为空数组）', '必须严格 O(log n)'],
    },
    derivation: {
      steps: [
        { label: '痛点', title: '普通二分位置不定', sub: '找到后线性左右扩最坏 O(n)' },
        { label: '原语', title: '手写 lowerBound', sub: '找首个 >= value 的下标', accent: 'blue' },
        { label: '校验', title: '先查左界判存在', sub: '越界或值不等直接 [-1,-1]', accent: 'red' },
        { label: '复用', title: '右界 = lowerBound(t+1)-1', sub: '一套代码搞定左右界', accent: 'blue' },
      ],
      bullets: [
        ['统一用 ', { term: 'lowerBound' }, '（左闭右闭）：', { code: 'nums[mid] >= value' }, ' 时收缩右界 ', { code: 'right = mid - 1' }, ' 继续向左探，退出时 ', { code: 'left' }, ' 即答案。'],
        ['数组全为整数且非递减，因此“最后一个 <= target”精确等价于“第一个 >= target + 1 的位置再减 1”。'],
      ],
    },
    pitfalls: {
      items: [
        {
          label: '核心注意点',
          title: '不能在 nums[mid] == value 时提前返回！',
          body: [
            '本题不是找“任意一个”目标，而是找',
            { strong: '最左边界' },
            '。命中相等时只能压低右边界（',
            { code: 'right = mid - 1' },
            '），把左半边继续榨干，直到 ',
            { code: 'left > right' },
            ' 循环自然退出。',
          ],
        },
        {
          label: '越界顺序',
          title: '存在性检查必须先判越界再取 nums[leftBound]',
          body: [
            '当 ',
            { code: 'target' },
            ' 比数组所有元素都大时，',
            { code: 'lowerBound' },
            ' 返回 ',
            { code: 'nums.length' },
            '。必须写 ',
            { code: 'if (leftBound == nums.length || nums[leftBound] != target)' },
            ' 利用短路求值防越界。',
          ],
          warning: ['中点永远用 ', { term: '防溢出中点' }, ' ', { code: 'left + (right - left) / 2' }, '。'],
        },
      ],
    },
    dataStructures: {
      methods: [
        {
          method: 'lowerBound(nums, target)',
          structure: '自定义二分原语',
          action: '定位第一个 >= target 的位置',
          complexity: 'O(log n)',
          tip: ['等价 C++ ', { code: 'std::lower_bound' }, '；#35 搜索插入位置直接调用它即可秒杀。'],
        },
        {
          method: 'lowerBound(nums, target + 1) - 1',
          structure: '自定义二分原语',
          action: '复用同一函数定位右边界',
          complexity: 'O(log n)',
          tip: ['注：因题目范围 ', { code: 'target ≤ 10⁹' }, '，', { code: 'target + 1' }, ' 不会 int 溢出。'],
        },
      ],
    },
    code: {
      approach: '复用 lowerBound 闭区间模板（最优）',
      java: `class Solution {
    public int[] searchRange(int[] nums, int target) {
        if (nums == null || nums.length == 0) return new int[]{-1, -1};

        int leftBound = lowerBound(nums, target);
        // 先判越界再取值：若越界或对应值不是 target，说明目标不存在
        if (leftBound == nums.length || nums[leftBound] != target) {
            return new int[]{-1, -1};
        }

        // 第一个 >= target+1 的位置减一，就是最后一个 == target 的位置
        int rightBound = lowerBound(nums, target + 1) - 1;
        return new int[]{leftBound, rightBound};
    }

    // 返回非递减数组中第一个 >= value 的下标（若全小于 value 则返回 nums.length）
    private int lowerBound(int[] nums, int value) {
        int left = 0, right = nums.length - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] >= value) {
                right = mid - 1; // 找边界：命中也不能直接 return，继续向左压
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
        '（两次标准二分）；空间 ',
        { strong: 'O(1)' },
        '。',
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
    mantra: '单调递减栈存下标，当前大于栈顶就弹栈算差值，遍历完剩栈默置零',
    tags: ['单调栈', 'ArrayDeque', '存下标'],
    brief: {
      summary: [
        '给定每日温度数组 ',
        { code: 'temperatures' },
        '，返回数组 ',
        { code: 'answer' },
        '：',
        { code: 'answer[i]' },
        ' 表示第 ',
        { code: 'i' },
        ' 天还要等几天才能遇到',
        { strong: '更高温度' },
        '（之后都不升高则为 0）。',
      ],
      example: {
        input: 'temperatures = [73, 74, 75, 71, 69, 72, 76, 73]',
        output: '[1, 1, 4, 2, 1, 1, 0, 0]',
        note: '第 2 天（75°）等到第 6 天（76°），差值 6 - 2 = 4 天。',
      },
      constraints: ['1 ≤ n ≤ 10⁵（暴力 O(n²) 超时）', '必须严格大于才算升温'],
    },
    derivation: {
      steps: [
        { label: '本质', title: '找右侧首个更大', sub: '单调栈头号触发信号' },
        { label: '栈义', title: '存尚未升温的下标', sub: '栈底→栈顶温度非递增', accent: 'blue' },
        { label: '收割', title: '新温 > 栈顶循环弹', sub: 'answer[prev] = i - prev', accent: 'red' },
        { label: '善后', title: '栈内剩余不管', sub: 'int[] 默认初始化即 0' },
      ],
      bullets: [
        ['每来一个更高温度 ', { code: 'temperatures[i]' }, '，它可能一口气终结栈顶连续多天的等待，因此必须用 ', { code: 'while' }, ' 循环弹出结算。'],
        ['掌握本题“存下标 + 循环弹出”骨架后，#42 接雨水 和 #84 柱状图最大矩形只需在弹栈处加一行面积公式即可！'],
      ],
    },
    pitfalls: {
      items: [
        {
          label: '严格大于',
          title: '条件是 > 而不是 >=',
          body: [
            '题目要求',
            { strong: '更高' },
            '温度，温度相等不算升温，所以弹栈条件严格写 ',
            { code: 'temperatures[i] > temperatures[stack.peek()]' },
            '。',
          ],
        },
        {
          label: '为什么存下标',
          title: '存下标既能查温度又能直接算天数差',
          body: [
            '答案要的是等待天数 ',
            { code: 'i - prevIndex' },
            '。只存温度算不出间距；存下标既能 ',
            { code: 'temperatures[idx]' },
            ' 比大小，又能直接相减填进 ',
            { code: 'answer[prevIndex]' },
            '。',
          ],
        },
      ],
    },
    dataStructures: {
      lead: ['本题展示 ', { term: 'ArrayDeque' }, ' 当作', { term: '单调栈' }, '的标准 API 套装（全程只用栈方法，不混用队列方法）：'],
      methods: [
        {
          method: 'Deque<Integer> stack = new ArrayDeque<>()',
          structure: 'ArrayDeque（栈）',
          action: '创建高性能栈',
          complexity: 'O(1)',
          tip: ['全面取代老旧的 ', { code: 'java.util.Stack' }, '（无同步锁开销）。'],
        },
        {
          method: 'stack.push(i) / stack.pop() / stack.peek()',
          structure: 'ArrayDeque（栈）',
          action: '压栈 / 弹栈 / 看栈顶',
          complexity: 'O(1)',
          tip: ['调用 ', { code: 'peek / pop' }, ' 前务必先判 ', { code: '!stack.isEmpty()' }, '。'],
        },
      ],
    },
    code: {
      approach: '单调递减栈（ArrayDeque 存下标，最优）',
      java: `import java.util.*;

class Solution {
    public int[] dailyTemperatures(int[] temperatures) {
        int n = temperatures.length;
        int[] answer = new int[n]; // 默认全为 0，遍历完留在栈里的下标无需额外处理
        Deque<Integer> stack = new ArrayDeque<>(); // 单调栈：存下标，对应温度从底到顶非递增

        for (int i = 0; i < n; i++) {
            // 新一天温度高于栈顶：说明栈顶等到了右侧首个更高温度，循环收割
            while (!stack.isEmpty() && temperatures[i] > temperatures[stack.peek()]) {
                int prevIndex = stack.pop();
                answer[prevIndex] = i - prevIndex;
            }
            stack.push(i); // 当前下标入栈开始等待
        }
        return answer;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（每个下标至多入栈、出栈各 1 次）；空间 ',
        { strong: 'O(n)' },
        '（最坏严格递减全入栈）。',
      ],
    },
  },
];
