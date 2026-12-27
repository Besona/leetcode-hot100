import { ProblemHandout } from '../../types';

export const BATCH_03_PROBLEMS: ProblemHandout[] = [
  // 8. 二叉树 -> #94 二叉树的中序遍历
  {
    id: 94,
    topicId: 8,
    title: '二叉树的中序遍历',
    enTitle: 'Binary Tree Inorder Traversal',
    difficulty: '简单',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    tags: ['二叉树', '中序遍历', '显式栈', 'ArrayDeque'],
    brief: {
      summary: [
        '给定二叉树根节点 ',
        { code: 'root' },
        '，按中序遍历（左 → 根 → 右）顺序返回所有节点值。',
      ],
      example: {
        input: 'root = [1, null, 2, 3]',
        output: '[1, 3, 2]',
        note: '1 的右孩子是 2，2 的左孩子是 3，按左 → 根 → 右依次访问 1、3、2。',
      },
      constraints: ['0 ≤ n ≤ 100（可能为空树）', '-100 ≤ Node.val ≤ 100'],
    },
    code: {
      approach: '显式栈迭代（ArrayDeque 模拟调用栈）',
      java: `import java.util.*;

class Solution {
    public List<Integer> inorderTraversal(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        Deque<TreeNode> stack = new ArrayDeque<>();
        TreeNode cur = root;

        while (cur != null || !stack.isEmpty()) {
            // 1. 一路向左压栈，暂存尚未访问的祖先节点
            while (cur != null) {
                stack.push(cur);
                cur = cur.left;
            }
            // 2. 弹出栈顶并记录当前节点值
            cur = stack.pop();
            res.add(cur.val);
            // 3. 转向右子树继续遍历
            cur = cur.right;
        }
        return res;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（每个节点进栈、出栈各 1 次）；空间 ',
        { strong: 'O(h)' },
        '（h 为树高，最坏链状树 O(n)）。',
      ],
    },
    walkthrough: [
      [
        '中序遍历要求先处理左子树，再访问当前节点，最后处理右子树。递归写法靠系统调用栈帮我们记住没处理完的根节点；改成迭代时，用 ',
        { term: 'ArrayDeque' },
        ' 当显式栈手动保存现场。第 1 块顺着 ',
        { code: 'cur.left' },
        ' 一路压栈，直到走到空指针，说明最左下角已经没有更靠左的节点了。',
      ],
      [
        '内层循环停下后，栈顶恰好是当前还没访问的最左节点。第 2 块把它弹出并加入 ',
        { code: 'res' },
        '，第 3 块立刻把 ',
        { code: 'cur' },
        ' 转向 ',
        { code: 'cur.right' },
        '。如果右子树为空，下一轮外层循环会跳过内层压栈，继续弹栈回退到上一层父节点；如果右子树非空，就会接着沿右子树的左链压栈。',
      ],
      [
        '外层循环条件必须写 ',
        { red: 'cur != null || !stack.isEmpty()' },
        '，两个条件少一个都会提前停掉：刚进入循环或刚切到右子树时栈可能为空但 ',
        { code: 'cur != null' },
        '，从叶子回退时 ',
        { code: 'cur == null' },
        ' 但栈里还有待处理的祖先节点。',
      ],
    ],
    dataStructures: {
      relatedDs: 'stack-queue',
      methods: [
        {
          method: 'Deque<TreeNode> stack = new ArrayDeque<>()',
          structure: 'ArrayDeque（栈）',
          action: '显式保存待回溯的祖先节点',
          complexity: 'O(1)',
          tip: ['内层循环仅在 ', { code: 'cur != null' }, ' 时入栈，避免 ', { code: 'ArrayDeque' }, ' 插入 null 抛异常。'],
        },
        {
          method: 'stack.push(cur) / stack.pop()',
          structure: 'ArrayDeque（栈）',
          action: '压栈暂存 / 弹栈访问',
          complexity: 'O(1)',
          tip: ['整段代码统一使用栈方法，不与队列的 ', { code: 'offer / poll' }, ' 混写。'],
        },
      ],
    },
  },

  // 8. 二叉树 -> #104 二叉树的最大深度
  {
    id: 104,
    topicId: 8,
    title: '二叉树的最大深度',
    enTitle: 'Maximum Depth of Binary Tree',
    difficulty: '简单',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    tags: ['二叉树', '后序 DFS', '递归'],
    brief: {
      summary: [
        '给定二叉树根节点 ',
        { code: 'root' },
        '，返回从根节点到最远叶子节点的最长路径上的节点数。',
      ],
      example: {
        input: 'root = [3, 9, 20, null, null, 15, 7]',
        output: '3',
        note: '最长路径为 3 → 20 → 15（或 7），包含 3 个节点。',
      },
      constraints: ['0 ≤ n ≤ 10⁴（空树深度为 0）', '-100 ≤ Node.val ≤ 100'],
    },
    code: {
      approach: '后序递归自底向上汇总深度',
      java: `class Solution {
    public int maxDepth(TreeNode root) {
        // 1. 空节点深度为 0
        if (root == null) return 0;

        // 2. 后序递归：先求左右子树各自的最大深度
        int leftDepth = maxDepth(root.left);
        int rightDepth = maxDepth(root.right);

        // 3. 取较深一侧并加上当前节点这一层
        return Math.max(leftDepth, rightDepth) + 1;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '；空间 ',
        { strong: 'O(h)' },
        '（递归栈深度，最坏链状树 O(n)，平衡树 O(log n)）。',
      ],
    },
    walkthrough: [
      [
        '先把函数语义定清楚：',
        { code: 'maxDepth(root)' },
        ' 返回以 ',
        { code: 'root' },
        ' 为根的子树最大深度。当前树的深度由左右子树中更深的那一侧决定，因此采用 ',
        { term: '后序汇总' },
        '，第 2 块先递归拿回 ',
        { code: 'leftDepth' },
        ' 和 ',
        { code: 'rightDepth' },
        '，第 3 块再取较大值加 1。',
      ],
      [
        '第 1 块空节点返回 0，这样叶子节点两边拿到 0 后执行 ',
        { code: 'Math.max(0, 0) + 1' },
        '，深度恰好是 1。审题时留意 ',
        { red: '最大深度按节点数算，不是按边数算' },
        '，空树返回 0、单节点树返回 1。如果遇到极深的链状树担心递归爆栈，可以改用队列做层序 BFS，每消耗完一整层把计数器加 1。',
      ],
    ],
    dataStructures: {
      relatedDs: 'tree-graph',
      methods: [
        {
          method: 'Math.max(leftDepth, rightDepth) + 1',
          structure: '后序递归',
          action: '汇总左右子树较深一侧并计入当前节点',
          complexity: 'O(1)',
          tip: ['同样的深度递归骨架可直接扩展到 #543 二叉树的直径。'],
        },
      ],
    },
  },

  // 8. 二叉树 -> #226 翻转二叉树
  {
    id: 226,
    topicId: 8,
    title: '翻转二叉树',
    enTitle: 'Invert Binary Tree',
    difficulty: '简单',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    tags: ['二叉树', '前序 DFS', '递归'],
    brief: {
      summary: [
        '给定二叉树根节点 ',
        { code: 'root' },
        '，将其所有节点的左右子树镜像翻转后返回根节点。',
      ],
      example: {
        input: 'root = [4, 2, 7, 1, 3, 6, 9]',
        output: '[4, 7, 2, 9, 6, 3, 1]',
        note: '树中每个节点的左右孩子指针都互换一次。',
      },
      constraints: ['0 ≤ n ≤ 100', '-100 ≤ Node.val ≤ 100'],
    },
    code: {
      approach: '前序递归原地交换左右孩子',
      java: `class Solution {
    public TreeNode invertTree(TreeNode root) {
        // 1. 空节点直接返回
        if (root == null) return null;

        // 2. 前序交换当前节点的左右孩子
        TreeNode temp = root.left;
        root.left = root.right;
        root.right = temp;

        // 3. 递归翻转交换后的左右子树
        invertTree(root.left);
        invertTree(root.right);

        return root;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（每个节点交换一次）；空间 ',
        { strong: 'O(h)' },
        '（最坏链状树 O(n)）。',
      ],
    },
    walkthrough: [
      [
        '翻转整棵树等价于让每个节点把左右孩子互换一次。第 2 块先用临时变量 ',
        { code: 'temp' },
        ' 交换 ',
        { code: 'root.left' },
        ' 和 ',
        { code: 'root.right' },
        '，第 3 块再分别递归处理交换后的左右子树。因为是在原节点上修改指针，第 3 块直接调用即可，不必多写 ',
        { code: 'root.left = invertTree(root.left)' },
        '。',
      ],
      [
        '这题有两处容易写错。第一，',
        { red: '不能把交换放在两次递归中间（中序）' },
        '：先翻左子树再交换，原本的左子树会被换到 ',
        { code: 'root.right' },
        '，紧接着再调 ',
        { code: 'invertTree(root.right)' },
        ' 会把同一棵子树翻两次，另一棵反而一次都没翻。第二，如果改写成后序赋值，必须先把 ',
        { code: 'root.left' },
        ' 暂存到局部变量，',
        { red: '不要直接连写 root.left = invertTree(root.right); root.right = invertTree(root.left);' },
        '，第二行读到的 ',
        { code: 'root.left' },
        ' 已经被上一行改写。',
      ],
    ],
    dataStructures: {
      relatedDs: 'tree-graph',
      methods: [
        {
          method: 'TreeNode temp = root.left; root.left = root.right; root.right = temp;',
          structure: 'TreeNode',
          action: '原地互换左右子指针',
          complexity: 'O(1)',
          tip: ['放在递归前（前序）或递归后（后序）均正确，放中间（中序）会重复翻转同一侧。'],
        },
      ],
    },
  },

  // 8. 二叉树 -> #101 对称二叉树
  {
    id: 101,
    topicId: 8,
    title: '对称二叉树',
    enTitle: 'Symmetric Tree',
    difficulty: '简单',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    tags: ['二叉树', '双指针递归', 'DFS'],
    brief: {
      summary: [
        '给定二叉树根节点 ',
        { code: 'root' },
        '，判断这棵树是否沿中心轴左右镜像对称。',
      ],
      example: {
        input: 'root = [1, 2, 2, 3, 4, 4, 3]',
        output: 'true',
        note: '左子树 [2, 3, 4] 与右子树 [2, 4, 3] 结构与值均镜像对应。',
      },
      constraints: ['1 ≤ n ≤ 1000', '-100 ≤ Node.val ≤ 100'],
    },
    code: {
      approach: '双指针递归（同步比较外侧与内侧镜像节点）',
      java: `class Solution {
    public boolean isSymmetric(TreeNode root) {
        if (root == null) return true;
        return check(root.left, root.right);
    }

    private boolean check(TreeNode left, TreeNode right) {
        // 1. 判空顺序：先双空，再单空
        if (left == null && right == null) return true;
        if (left == null || right == null) return false;

        // 2. 节点值不等直接判定不对称
        if (left.val != right.val) return false;

        // 3. 交叉递归比较外侧与内侧
        return check(left.left, right.right) && check(left.right, right.left);
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '；空间 ',
        { strong: 'O(h)' },
        '（最坏链状树 O(n)，平衡树 O(log n)）。',
      ],
    },
    walkthrough: [
      [
        '判断整棵树轴对称，等价于判断根的左子树和右子树互为镜像。单个参数没法同时访问两个镜像位置，所以抽出辅助函数 ',
        { code: 'check(left, right)' },
        '，让两根指针分别在左、右子树里同步向下推进。不要试图用普通层序遍历只看每层数值是否回文，那样区分不出空孩子挂在左还是右的结构差异。',
      ],
      [
        '第 1 块和第 2 块的判断顺序不能颠倒：先判双空返回 ',
        { code: 'true' },
        '，再判单空返回 ',
        { code: 'false' },
        '，确保走到第 2 块读取 ',
        { code: 'val' },
        ' 时两个节点都非空。第 2 块切忌写反成 ',
        { red: 'if (left.val == right.val) return true;' },
        '：当前这一对节点值相等只能说明这一层没问题，还必须继续递归校验它们的子树，只有双空到底时才能立刻返回 ',
        { code: 'true' },
        '。',
      ],
      [
        '第 3 块是镜像比较和“相同树”的核心区别：必须交叉配对，分别校验 ',
        { red: '外侧 (left.left, right.right) 和内侧 (left.right, right.left)' },
        '，不要误写成同向的 ',
        { code: '(left.left, right.left)' },
        '。如果用队列改写迭代版，因为需要把可能为 ',
        { code: 'null' },
        ' 的孩子成对入队占位，队列实现要选 ',
        { code: 'LinkedList' },
        '，不能用 ',
        { term: 'ArrayDeque' },
        '（它不允许存 ',
        { code: 'null' },
        '）。',
      ],
    ],
    dataStructures: {
      relatedDs: 'tree-graph',
      methods: [
        {
          method: 'check(left.left, right.right) && check(left.right, right.left)',
          structure: '双指针递归',
          action: '同步比较外侧与内侧镜像子树',
          complexity: 'O(n)',
          tip: ['短路运算符 ', { code: '&&' }, ' 在外侧不对称时会直接返回 false，跳过内侧检查。'],
        },
      ],
    },
  },

  // 8. 二叉树 -> #543 二叉树的直径
  {
    id: 543,
    topicId: 8,
    title: '二叉树的直径',
    enTitle: 'Diameter of Binary Tree',
    difficulty: '简单',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    tags: ['二叉树', '后序 DFS', '全局变量'],
    brief: {
      summary: [
        '给定二叉树根节点 ',
        { code: 'root' },
        '，返回树中任意两个节点间最长路径的边数（路径可不经过根节点）。',
      ],
      example: {
        input: 'root = [1, 2, 3, 4, 5]',
        output: '3',
        note: '路径 [4, 2, 1, 3] 或 [5, 2, 1, 3]，长度为 3 条边。',
      },
      constraints: ['1 ≤ n ≤ 10⁴', '-100 ≤ Node.val ≤ 100', '路径长度按边数计算'],
    },
    code: {
      approach: '后序递归求单边深度 + 全局变量顺手更新直径',
      java: `class Solution {
    private int maxDiameter = 0;

    public int diameterOfBinaryTree(TreeNode root) {
        depth(root);
        return maxDiameter;
    }

    private int depth(TreeNode node) {
        // 1. 空节点深度为 0
        if (node == null) return 0;

        // 2. 后序递归：获取左右子树单边最大深度
        int leftDepth = depth(node.left);
        int rightDepth = depth(node.right);

        // 3. 以当前节点为拐点，更新全局最大直径（边数）
        maxDiameter = Math.max(maxDiameter, leftDepth + rightDepth);

        // 4. 仅返回单边最大深度给父节点使用
        return Math.max(leftDepth, rightDepth) + 1;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '；空间 ',
        { strong: 'O(h)' },
        '（递归栈深度，最坏链状树 O(n)）。',
      ],
    },
    walkthrough: [
      [
        '最长路径不一定经过整棵树的根，但树里任意一条路径都有唯一的最高点（拐点）。把每个节点轮流看成拐点，穿过它的最长路径边数就等于左子树最大深度加上右子树最大深度。这必须先拿到左右子树的结果，因此直接套 ',
        { term: '后序汇总' },
        ' 框架。',
      ],
      [
        '写这题最容易混的是 ',
        { red: '全局变量和函数返回值的分工' },
        '：第 3 块用 ',
        { code: 'leftDepth + rightDepth' },
        ' 更新 ',
        { code: 'maxDiameter' },
        '，表示在当前节点同时接上左右两侧形成的完整路径；第 4 块返回给父节点时只能交出 ',
        { red: '单边最大深度 Math.max(leftDepth, rightDepth) + 1' },
        '，因为父节点往上拼接路径时不能在当前节点分叉。',
      ],
      [
        '边数和节点数的换算在这里刚好对上：空节点返回 0、叶子返回 1，左子树最深有 ',
        { code: 'leftDepth' },
        ' 个节点，从 ',
        { code: 'node' },
        ' 经左孩子走到最深叶子正好跨过 ',
        { code: 'leftDepth' },
        ' 条边，右侧同理，所以第 3 块直接相加就是边数，不用再加减 1。这套“全局更新完整路径 + 返回单边值”的写法，和 #124 二叉树中的最大路径和共用同一骨架。',
      ],
    ],
    dataStructures: {
      relatedDs: 'tree-graph',
      methods: [
        {
          method: 'private int maxDiameter = 0',
          structure: '类成员变量',
          action: '在后序遍历过程中顺手刷新全局最优解',
          complexity: 'O(1)',
          tip: ['最终答案（双边拐弯路径）和父节点需要的返回值（单边深度）含义不同时，用成员变量拆开。'],
        },
      ],
    },
  },

  // 8. 二叉树 -> #102 二叉树的层序遍历
  {
    id: 102,
    topicId: 8,
    title: '二叉树的层序遍历',
    enTitle: 'Binary Tree Level Order Traversal',
    difficulty: '中等',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    tags: ['二叉树', 'BFS', '队列', 'ArrayDeque'],
    brief: {
      summary: [
        '给定二叉树根节点 ',
        { code: 'root' },
        '，按逐层、从左到右的顺序返回各层节点值组成的二维列表。',
      ],
      example: {
        input: 'root = [3, 9, 20, null, null, 15, 7]',
        output: '[[3], [9, 20], [15, 7]]',
        note: '每层节点单独收集成一个子列表。',
      },
      constraints: ['0 ≤ n ≤ 2000（空树返回空列表）', '-1000 ≤ Node.val ≤ 1000'],
    },
    code: {
      approach: 'BFS 队列 + 每层开头锁定 size',
      java: `import java.util.*;

class Solution {
    public List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> res = new ArrayList<>();
        if (root == null) return res;

        // 1. 根节点入队
        Queue<TreeNode> queue = new ArrayDeque<>();
        queue.offer(root);

        while (!queue.isEmpty()) {
            // 2. 锁定当前层节点数
            int size = queue.size();
            List<Integer> level = new ArrayList<>(size);

            // 3. 恰好出队本层 size 个节点，并将下一层非空孩子入队
            for (int i = 0; i < size; i++) {
                TreeNode node = queue.poll();
                level.add(node.val);
                if (node.left != null) queue.offer(node.left);
                if (node.right != null) queue.offer(node.right);
            }
            res.add(level);
        }
        return res;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（每个节点入队、出队各 1 次）；空间 ',
        { strong: 'O(n)' },
        '（完全二叉树最底层最多存约 n/2 个节点）。',
      ],
    },
    walkthrough: [
      [
        '按层从左到右遍历遵循先进先出，用 ',
        { term: 'ArrayDeque' },
        ' 作为 BFS 队列。函数入口先判 ',
        { code: 'root == null' },
        ' 直接返回空列表，防止把 ',
        { code: 'null' },
        ' 放进 ',
        { code: 'ArrayDeque' },
        ' 触发空指针异常。',
      ],
      [
        '节点出队时会立刻把下一层的孩子入队，队列里会同时混着当前层和下一层的节点。切分层界的关键在第 2 块：',
        { red: '必须在内层循环前先锁定 int size = queue.size()' },
        '。如果直接在循环条件里写 ',
        { code: 'i < queue.size()' },
        '，每次 ',
        { code: 'offer' },
        ' 新节点都会让队列长度实时增长，本层和下一层就会混进同一个列表。',
      ],
      [
        '第 3 块恰好弹出 ',
        { code: 'size' },
        ' 个节点收集到 ',
        { code: 'level' },
        '，同时按先左后右把非空子节点入队。内层循环跑完时，当前层刚好出队完毕，队列里剩下的全是下一层节点，把 ',
        { code: 'level' },
        ' 放进 ',
        { code: 'res' },
        ' 后进入下一轮即可。',
      ],
    ],
    dataStructures: {
      relatedDs: 'stack-queue',
      methods: [
        {
          method: 'Queue<TreeNode> queue = new ArrayDeque<>()',
          structure: 'ArrayDeque（队列）',
          action: '按 FIFO 顺序维护待遍历节点',
          complexity: 'O(1)',
          tip: ['禁止插入 null，入队前必须检查 ', { code: 'node.left != null' }, ' 和 ', { code: 'node.right != null' }, '。'],
        },
        {
          method: 'int size = queue.size()',
          structure: 'BFS 分层模板',
          action: '冻结当前层节点数量以切分层界',
          complexity: 'O(1)',
          tip: ['#199 二叉树的右视图、多源 BFS 最短路等需要按层推进的题目都复用这句。'],
        },
      ],
    },
  },

  // 8. 二叉树 -> #108 将有序数组转换为二叉搜索树
  {
    id: 108,
    topicId: 8,
    title: '将有序数组转换为二叉搜索树',
    enTitle: 'Convert Sorted Array to Binary Search Tree',
    difficulty: '简单',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(log n)',
    tags: ['BST', '分治', '递归'],
    brief: {
      summary: [
        '给定严格递增的整数数组 ',
        { code: 'nums' },
        '，构造一棵高度平衡的二叉搜索树（任意节点左右子树高度差不超过 1）。',
      ],
      example: {
        input: 'nums = [-10, -3, 0, 5, 9]',
        output: '[0, -10, 5, null, -3, null, 9]',
        note: '偶数长度选左中点或右中点均可，[0, -3, 9, -10, null, 5] 同样合法。',
      },
      constraints: ['1 ≤ n ≤ 10⁴', '-10⁴ ≤ nums[i] ≤ 10⁴', 'nums 严格递增'],
    },
    code: {
      approach: '闭区间二分分治（取中点作根）',
      java: `class Solution {
    public TreeNode sortedArrayToBST(int[] nums) {
        return buildBST(nums, 0, nums.length - 1);
    }

    private TreeNode buildBST(int[] nums, int left, int right) {
        // 1. 闭区间为空，返回 null
        if (left > right) return null;

        // 2. 取中点作当前子树的根，左右节点数差不超过 1
        int mid = left + (right - left) / 2;
        TreeNode root = new TreeNode(nums[mid]);

        // 3. 递归构建左右子树
        root.left = buildBST(nums, left, mid - 1);
        root.right = buildBST(nums, mid + 1, right);
        return root;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（每个元素创建 1 个节点）；辅助空间 ',
        { strong: 'O(log n)' },
        '（平衡树递归栈深度）。',
      ],
    },
    walkthrough: [
      [
        '二叉搜索树的中序遍历就是严格递增序列，所以有序数组本身已经是目标树的中序顺序。为了让树同时高度平衡，第 2 块每次取当前区间 ',
        { code: '[left, right]' },
        ' 的中点作根：左半 ',
        { code: '[left, mid - 1]' },
        ' 全比根小、右半 ',
        { code: '[mid + 1, right]' },
        ' 全比根大，且两边元素个数最多差 1，递归下去每一层都满足高度平衡。',
      ],
      [
        '写分治边界要盯住两处细节：第一，函数用左闭右闭区间，第 1 块终止条件必须写 ',
        { red: 'left > right' },
        '，不能写成 ',
        { code: 'left >= right' },
        '，否则 ',
        { code: 'left == right' },
        ' 时最后一个叶子节点会被漏建；第二，中点写成 ',
        { term: '防溢出中点' },
        '。区间长度为偶数时取偏左中点或偏右中点都能得到合法答案。',
      ],
      [
        '递归函数只传原数组引用和 ',
        { code: 'left, right' },
        ' 下标，不调用 ',
        { code: 'Arrays.copyOfRange' },
        ' 切新数组，避免了 O(n log n) 的拷贝开销，整棵树在 O(n) 时间和 O(log n) 栈空间内就能建完。',
      ],
    ],
    dataStructures: {
      relatedDs: 'tree-graph',
      methods: [
        {
          method: 'buildBST(nums, left, right)',
          structure: '闭区间分治',
          action: '用下标界定子数组范围，原地递归建树',
          complexity: 'O(1) / 节点',
          tip: ['和 #105 构造二叉树一样，传递区间下标比切分拷贝子数组省时间省空间。'],
        },
      ],
    },
  },

  // 8. 二叉树 -> #98 验证二叉搜索树
  {
    id: 98,
    topicId: 8,
    title: '验证二叉搜索树',
    enTitle: 'Validate Binary Search Tree',
    difficulty: '中等',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    tags: ['BST', '中序遍历', '递归'],
    brief: {
      summary: [
        '给定二叉树根节点 ',
        { code: 'root' },
        '，判断它是否是有效二叉搜索树（左子树所有节点严格小于根，右子树所有节点严格大于根，且子树同样合法）。',
      ],
      example: {
        input: 'root = [5, 1, 4, null, null, 3, 6]',
        output: 'false',
        note: '节点 3 在 5 的右子树中，却小于 5，违反了全局有序要求。',
      },
      constraints: ['1 ≤ n ≤ 10⁴', '-2³¹ ≤ Node.val ≤ 2³¹ - 1（注意 int 极值）', '必须严格递增，相等不合法'],
    },
    code: {
      approach: '中序遍历 + 成员变量记录前驱节点',
      java: `class Solution {
    private TreeNode prev = null;

    public boolean isValidBST(TreeNode root) {
        if (root == null) return true;

        // 1. 先验证左子树
        if (!isValidBST(root.left)) return false;

        // 2. 检查当前节点是否严格大于中序前驱，并更新前驱
        if (prev != null && root.val <= prev.val) {
            return false;
        }
        prev = root;

        // 3. 再验证右子树
        return isValidBST(root.right);
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（每个节点最多访问 1 次）；空间 ',
        { strong: 'O(h)' },
        '（递归栈深度，最坏 O(n)）。',
      ],
    },
    walkthrough: [
      [
        '最常见的错误思路是只比较每个节点和它的直接左右孩子（',
        { code: 'root.left.val < root.val < root.right.val' },
        '），这只检查了局部，像示例里节点 3 挂在 5 的右子树下但小于 5，局部检查根本抓不出来。BST 合法的充要条件是中序遍历结果严格单调递增，因此按左 → 根 → 右顺序遍历，只要相邻两个访问节点出现 ',
        { code: 'root.val <= prev.val' },
        ' 就立刻返回 ',
        { code: 'false' },
        '。',
      ],
      [
        '第 2 块有三个细节别写错：一是比较符必须带等号写成 ',
        { red: 'root.val <= prev.val' },
        '，BST 不允许重复值；二是 ',
        { code: 'prev' },
        ' 必须作为 ',
        { red: '类成员变量' },
        ' 而不是函数参数或局部变量，否则左子树递归返回后 ',
        { code: 'prev' },
        ' 的更新会丢失；三是本题节点值下限就是 ',
        { code: 'Integer.MIN_VALUE' },
        '（',
        { code: '-2³¹' },
        '），',
        { red: '不能把前驱值初始化成 int prev = Integer.MIN_VALUE' },
        '，不然单节点树 ',
        { code: '[-2147483648]' },
        ' 会误判失败。',
      ],
      [
        '这里直接存 ',
        { code: 'TreeNode prev = null' },
        ' 配 ',
        { code: 'prev != null' },
        ' 判空，彻底避开了数值极值问题。如果你习惯存前驱数值，或者改写“上下界递归 ',
        { code: 'dfs(node, lower, upper)' },
        '”，初值都必须扩宽到 ',
        { red: 'long 与 Long.MIN_VALUE / Long.MAX_VALUE' },
        '。',
      ],
    ],
    dataStructures: {
      relatedDs: 'tree-graph',
      methods: [
        {
          method: 'private TreeNode prev = null',
          structure: '前驱节点引用',
          action: '跨递归层保存中序刚访问过的节点',
          complexity: 'O(1)',
          tip: ['用节点引用配判空可避开 ', { code: 'Integer.MIN_VALUE' }, ' 边界坑；若改存数值须用 ', { code: 'long' }, ' 与 ', { code: 'Long.MIN_VALUE' }, '。'],
        },
      ],
    },
  },

  // 8. 二叉树 -> #230 二叉搜索树中第 K 小的元素
  {
    id: 230,
    topicId: 8,
    title: '二叉搜索树中第 K 小的元素',
    enTitle: 'Kth Smallest Element in a BST',
    difficulty: '中等',
    timeComplexity: 'O(h + k)',
    spaceComplexity: 'O(h)',
    tags: ['BST', '中序遍历', '显式栈', '提前终止'],
    brief: {
      summary: [
        '给定二叉搜索树根节点 ',
        { code: 'root' },
        ' 和正整数 ',
        { code: 'k' },
        '，返回树中第 k 小的节点值（从 1 开始计数）。',
      ],
      example: {
        input: 'root = [5, 3, 6, 2, 4, null, null, 1], k = 3',
        output: '3',
        note: '中序遍历升序序列为 [1, 2, 3, 4, 5, 6]，第 3 个元素是 3。',
      },
      constraints: ['1 ≤ k ≤ n ≤ 10⁴', '0 ≤ Node.val ≤ 10⁴'],
    },
    code: {
      approach: '迭代中序遍历（ArrayDeque 显式栈 + 提前终止）',
      java: `import java.util.*;

class Solution {
    public int kthSmallest(TreeNode root, int k) {
        Deque<TreeNode> stack = new ArrayDeque<>();
        TreeNode cur = root;

        while (cur != null || !stack.isEmpty()) {
            // 1. 一路向左压栈，逼近当前最小的未访问节点
            while (cur != null) {
                stack.push(cur);
                cur = cur.left;
            }
            // 2. 弹栈计数，凑够第 k 个立刻返回
            cur = stack.pop();
            if (--k == 0) {
                return cur.val;
            }
            // 3. 转向右子树继续中序
            cur = cur.right;
        }
        return -1;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(h + k)' },
        '（先沿左链下探 h 步，再弹出 k 个节点）；空间 ',
        { strong: 'O(h)' },
        '（最坏链状树 O(n)）。',
      ],
    },
    walkthrough: [
      [
        'BST 的中序遍历按升序产出所有节点，第 k 小的元素就是中序序列的第 k 个节点。相比递归写法命中答案后还要逐层退栈，这里复用 #94 二叉树的中序遍历的显式栈模板，用 ',
        { term: 'ArrayDeque' },
        ' 在数到第 k 个节点时直接 ',
        { code: 'return' },
        '，省去后面整片右子树的遍历。',
      ],
      [
        '第 1 块顺着左链一路压栈，把当前子树里最小的元素推到栈顶。第 2 块每次弹栈代表真正按升序访问了一个节点，随即执行 ',
        { code: '--k' },
        '。注意两点：',
        { red: '必须在弹栈访问时减 k，不能在压栈时减' },
        '（压栈只是经过祖先，还没轮到它）；而且要写前置 ',
        { red: '--k == 0' },
        '，因为 k 从 1 开始计数，误写成 ',
        { code: 'k-- == 0' },
        ' 会错取第 k + 1 小的元素。',
      ],
      [
        '没数够就执行第 3 块转向 ',
        { code: 'cur.right' },
        '。整体只需 O(h) 走到最左下角再弹 k 次，在 k 很小时远快于全树遍历。如果面试追问“树经常增删且频繁查第 k 小”，可以在每个节点维护以它为根的子树节点总数 ',
        { code: 'size' },
        '，按左子树节点数和 k 比较直接往单侧二分下钻，把单次查询压到 O(h)。',
      ],
    ],
    dataStructures: {
      relatedDs: 'stack-queue',
      methods: [
        {
          method: 'Deque<TreeNode> stack = new ArrayDeque<>()',
          structure: 'ArrayDeque（栈）',
          action: '模拟中序调用栈并支持即时退出',
          complexity: 'O(1)',
          tip: ['替代递归栈，命中目标后不用等待多层函数逐级返回。'],
        },
        {
          method: 'if (--k == 0) return cur.val;',
          structure: '提前终止',
          action: '弹栈计数归零立即返回答案',
          complexity: 'O(h + k)',
          tip: ['前置自减匹配 1-based 计数，避免多走一步。'],
        },
      ],
    },
  },

  // 8. 二叉树 -> #199 二叉树的右视图
  {
    id: 199,
    topicId: 8,
    title: '二叉树的右视图',
    enTitle: 'Binary Tree Right Side View',
    difficulty: '中等',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    tags: ['二叉树', 'BFS', '队列', 'ArrayDeque'],
    brief: {
      summary: [
        '给定二叉树根节点 ',
        { code: 'root' },
        '，站在树的右侧从顶到底观察，返回每一层最右边能看到的节点值列表。',
      ],
      example: {
        input: 'root = [1, 2, 3, null, 5, null, 4]',
        output: '[1, 3, 4]',
        note: '三层的最右节点依次为 1、3、4。',
      },
      constraints: ['0 ≤ n ≤ 100（空树返回空列表）', '-100 ≤ Node.val ≤ 100'],
    },
    code: {
      approach: 'BFS 层序遍历 + 每层直接读取队尾',
      java: `import java.util.*;

class Solution {
    public List<Integer> rightSideView(TreeNode root) {
        List<Integer> ans = new ArrayList<>();
        if (root == null) return ans;

        // 1. 双端队列维护层序，根节点入队
        Deque<TreeNode> queue = new ArrayDeque<>();
        queue.offer(root);

        while (!queue.isEmpty()) {
            // 2. 本层未出队前，队尾就是该层最右节点
            ans.add(queue.peekLast().val);

            // 3. 锁定本层大小，整层出队并将下一层从左到右入队
            int size = queue.size();
            for (int i = 0; i < size; i++) {
                TreeNode node = queue.poll();
                if (node.left != null) queue.offer(node.left);
                if (node.right != null) queue.offer(node.right);
            }
        }
        return ans;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '；空间 ',
        { strong: 'O(n)' },
        '（队列最多存满一整层节点）。',
      ],
    },
    walkthrough: [
      [
        '右视图本质上就是取出每一层的最右侧节点，因此直接复用 #102 二叉树的层序遍历的 BFS 模板。这里把队列声明为 ',
        { code: 'Deque' },
        ' 接口并用 ',
        { term: 'ArrayDeque' },
        ' 实现，就能在每轮循环开头直接调用 ',
        { code: 'peekLast()' },
        ' 读取队尾元素。',
      ],
      [
        '因为每轮入队严格按先左后右，新一轮 ',
        { code: 'while' },
        ' 开始时，队列里恰好只包含当前层的所有节点，排在最尾端的一定是这一层最右边的节点。第 2 块直接取 ',
        { code: 'queue.peekLast().val' },
        ' 写入答案，省去了在 ',
        { code: 'for' },
        ' 循环里写 ',
        { code: 'if (i == size - 1)' },
        '。注意 ',
        { red: 'peekLast() 必须放在出队循环之前' },
        '，一旦把下一层孩子入队，队尾就会被下一层覆盖。',
      ],
      [
        '第 3 块同样要先锁定 ',
        { red: 'int size = queue.size()' },
        '，把本层消耗干净再进下一轮。这题也能写右优先 DFS：先递归 ',
        { code: 'node.right' },
        ' 再递归 ',
        { code: 'node.left' },
        '，首次到达某一深度（',
        { code: 'depth == ans.size()' },
        '）时记录节点值；两种写法最坏空间都是 O(n)，BFS 按层切分更不容易写错。',
      ],
    ],
    dataStructures: {
      relatedDs: 'stack-queue',
      methods: [
        {
          method: 'Deque<TreeNode> queue = new ArrayDeque<>()',
          structure: 'ArrayDeque（双端队列）',
          action: '支持队首出队、队尾入队和 O(1) 看队尾',
          complexity: 'O(1)',
          tip: ['变量类型声明成 ', { code: 'Deque' }, ' 而不是 ', { code: 'Queue' }, '，才能调用 ', { code: 'peekLast()' }, '。'],
        },
        {
          method: 'queue.peekLast()',
          structure: 'ArrayDeque',
          action: 'O(1) 读取当前层最右侧节点',
          complexity: 'O(1)',
          tip: ['务必在本层开始出队、下层开始入队之前调用。'],
        },
      ],
    },
  },

  // 8. 二叉树 -> #114 二叉树展开为链表
  {
    id: 114,
    topicId: 8,
    title: '二叉树展开为链表',
    enTitle: 'Flatten Binary Tree to Linked List',
    difficulty: '中等',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    tags: ['二叉树', '前序遍历', '寻找前驱', '原地 O(1)'],
    brief: {
      summary: [
        '给定二叉树根节点 ',
        { code: 'root' },
        '，原地将其按先序遍历顺序展开为单链表（用 ',
        { code: 'right' },
        ' 串联，所有 ',
        { code: 'left' },
        ' 置 ',
        { code: 'null' },
        '）。',
      ],
      example: {
        input: 'root = [1, 2, 5, 3, 4, null, 6]',
        output: '[1, null, 2, null, 3, null, 4, null, 5, null, 6]',
        note: '沿 right 指针依次连接为 1 → 2 → 3 → 4 → 5 → 6。',
      },
      constraints: ['0 ≤ n ≤ 2000', '-100 ≤ Node.val ≤ 100', '进阶要求 O(1) 原地空间'],
    },
    code: {
      approach: '寻找前驱节点（原地 O(1) 迭代重排）',
      java: `class Solution {
    public void flatten(TreeNode root) {
        TreeNode cur = root;
        while (cur != null) {
            if (cur.left != null) {
                // 1. 找到左子树最右节点（原右子树的前序前驱）
                TreeNode pre = cur.left;
                while (pre.right != null) {
                    pre = pre.right;
                }
                // 2. 右子树接到前驱后面，再把左子树整体移到右侧并清空左指针
                pre.right = cur.right;
                cur.right = cur.left;
                cur.left = null;
            }
            // 3. 沿右指针推进到下一个节点
            cur = cur.right;
        }
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（左子树每条右链边最多被 pre 走过 1 次）；空间 ',
        { strong: 'O(1)' },
        '（仅用 cur、pre 两个指针）。',
      ],
    },
    walkthrough: [
      [
        '原地展开的难点在于不能直接覆盖 ',
        { code: 'cur.right' },
        '，否则原本的右子树会断链丢失。按前序遍历（根 → 左 → 右）顺序，',
        { code: 'cur.right' },
        ' 紧接在 ',
        { code: 'cur.left' },
        ' 整棵子树之后访问，而左子树里最后一个被访问的节点，就是从 ',
        { code: 'cur.left' },
        ' 出发一路向右走到底的那个节点 ',
        { code: 'pre' },
        '。',
      ],
      [
        '第 1 块顺着 ',
        { code: 'pre.right' },
        ' 找到左子树最右端后，第 2 块用三行完成指针重排：先把 ',
        { code: 'cur.right' },
        ' 整体挂到 ',
        { code: 'pre.right' },
        ' 上暂存，再把 ',
        { code: 'cur.left' },
        ' 搬到 ',
        { code: 'cur.right' },
        '，最后把 ',
        { code: 'cur.left' },
        ' 置空。这里两处最容易写漏：内层循环条件必须写 ',
        { red: 'while (pre.right != null)' },
        '（写成 ',
        { code: 'pre != null' },
        ' 会走成空指针）；移完后 ',
        { red: '千万别忘 cur.left = null' },
        '，否则残留左指针会让结果判错。',
      ],
      [
        '第 3 块统一走 ',
        { code: 'cur = cur.right' },
        ' 向下推进（原本有左子树时，新的 ',
        { code: 'cur.right' },
        ' 正是原来的左孩子）。虽然代码有两层 ',
        { code: 'while' },
        '，但每个节点最多被 ',
        { code: 'cur' },
        ' 和 ',
        { code: 'pre' },
        ' 各访问一次，总时间保持 O(n)，且不用递归栈或额外列表，空间严格 O(1)。',
      ],
    ],
    dataStructures: {
      relatedDs: 'tree-graph',
      methods: [
        {
          method: 'while (pre.right != null) pre = pre.right;',
          structure: '指针定位前驱',
          action: '寻找左子树前序遍历的最后一个节点',
          complexity: '均摊 O(1)',
          tip: ['停在最后一个非空右节点上，才能把原右子树安全接到 ', { code: 'pre.right' }, '。'],
        },
      ],
    },
  },

  // 8. 二叉树 -> #105 从前序与中序遍历序列构造二叉树
  {
    id: 105,
    topicId: 8,
    title: '从前序与中序遍历序列构造二叉树',
    enTitle: 'Construct Binary Tree from Preorder and Inorder Traversal',
    difficulty: '中等',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    tags: ['二叉树', '分治', 'HashMap', '递归'],
    brief: {
      summary: [
        '给定无重复元素二叉树的前序遍历 ',
        { code: 'preorder' },
        ' 和中序遍历 ',
        { code: 'inorder' },
        '，还原并返回该二叉树的根节点。',
      ],
      example: {
        input: 'preorder = [3, 9, 20, 15, 7], inorder = [9, 3, 15, 20, 7]',
        output: '[3, 9, 20, null, null, 15, 7]',
        note: '前序首元素 3 为根，在中序中将 [9] 划给左子树、[15, 20, 7] 划给右子树。',
      },
      constraints: ['1 ≤ n ≤ 3000', '两数组等长且元素互不重复', '保证对应同一棵合法二叉树'],
    },
    code: {
      approach: '前序全局指针 + 中序 HashMap 索引分治',
      java: `import java.util.*;

class Solution {
    private int preIndex = 0;
    private int[] preorder;
    private final Map<Integer, Integer> inorderMap = new HashMap<>();

    public TreeNode buildTree(int[] preorder, int[] inorder) {
        this.preorder = preorder;
        // 1. 预处理中序“值 -> 下标”映射，实现 O(1) 定位根
        for (int i = 0; i < inorder.length; i++) {
            inorderMap.put(inorder[i], i);
        }
        return build(0, inorder.length - 1);
    }

    private TreeNode build(int inLeft, int inRight) {
        // 2. 中序闭区间为空，返回 null
        if (inLeft > inRight) return null;

        // 3. 按前序顺序取当前根，并在中序中切分左右子树区间
        int rootVal = preorder[preIndex++];
        TreeNode root = new TreeNode(rootVal);
        int rootIdx = inorderMap.get(rootVal);

        // 4. 必须先建左子树再建右子树，与 preIndex 递增顺序一致
        root.left = build(inLeft, rootIdx - 1);
        root.right = build(rootIdx + 1, inRight);
        return root;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（预处理与建树均线性）；空间 ',
        { strong: 'O(n)' },
        '（哈希表存 n 个映射，递归栈 O(h)）。',
      ],
    },
    walkthrough: [
      [
        '前序（根 → 左 → 右）用来确定当前子树的根，中序（左 → 根 → 右）用来以根为分界切出左右子树。如果每层递归都在 ',
        { code: 'inorder' },
        ' 里线性找根，链状树会退化成 O(n²)。题目保证所有节点值互不重复，所以第 1 块先用 ',
        { code: 'HashMap' },
        ' 把中序值映射到下标，把每次定位根的开销压到 O(1)。',
      ],
      [
        '递归函数没有传前序的左右边界，而是用一个类成员指针 ',
        { code: 'preIndex' },
        ' 顺序消耗 ',
        { code: 'preorder' },
        '。第 3 块取出 ',
        { code: 'preorder[preIndex++]' },
        ' 建出根节点并查到它在中序中的下标 ',
        { code: 'rootIdx' },
        ' 后，中序左半 ',
        { code: '[inLeft, rootIdx - 1]' },
        ' 和右半 ',
        { code: '[rootIdx + 1, inRight]' },
        ' 就分别界定了左右子树的范围。',
      ],
      [
        '这种写法有一个硬性约束在第 4 块：',
        { red: '必须先递归建 root.left，再递归建 root.right' },
        '。前序数组的顺序是“根 → 全部左子树 → 全部右子树”，',
        { code: 'preIndex' },
        ' 是全局递增的，如果两行写反就会把左子树的前序节点错建到右子树上。第 2 块采用左闭右闭区间，判空条件同样要写 ',
        { red: 'inLeft > inRight' },
        '。',
      ],
    ],
    dataStructures: {
      relatedDs: 'map-set',
      methods: [
        {
          method: 'inorderMap.put(inorder[i], i)',
          structure: 'HashMap',
          action: '建立中序值到数组下标的倒排映射',
          complexity: 'O(n)',
          tip: ['依赖“元素无重复”前提，将每层查根从 O(n) 降到 O(1)。'],
        },
        {
          method: 'int rootVal = preorder[preIndex++]',
          structure: '全局前序指针',
          action: '随先左后右的递归自动推进前序位置',
          complexity: 'O(1)',
          tip: ['比手工算前序左右子区间更简洁；若换成后序 + 中序（#106），则需从后往前递减并先建右子树。'],
        },
      ],
    },
  },

  // 8. 二叉树 -> #437 路径总和 III
  {
    id: 437,
    topicId: 8,
    title: '路径总和 III',
    enTitle: 'Path Sum III',
    difficulty: '中等',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    tags: ['二叉树', '前缀和', 'HashMap', '回溯'],
    brief: {
      summary: [
        '给定二叉树根节点 ',
        { code: 'root' },
        ' 和整数 ',
        { code: 'targetSum' },
        '，统计所有节点值之和等于 ',
        { code: 'targetSum' },
        ' 的向下路径条数（不限起终点，但只能从父到子）。',
      ],
      example: {
        input: 'root = [10, 5, -3, 3, 2, null, 11, 3, -2, null, 1], targetSum = 8',
        output: '3',
        note: '和为 8 的三条向下路径为 5 → 3、5 → 2 → 1、-3 → 11。',
      },
      constraints: ['0 ≤ n ≤ 1000', '-10⁹ ≤ Node.val ≤ 10⁹（累加会超 int）', '-1000 ≤ targetSum ≤ 1000'],
    },
    code: {
      approach: '树上前缀和 + HashMap + 回溯清场',
      java: `import java.util.*;

class Solution {
    private final Map<Long, Integer> prefixCount = new HashMap<>();

    public int pathSum(TreeNode root, int targetSum) {
        // 1. 预置空前缀 0L，覆盖从根节点出发的路径
        prefixCount.put(0L, 1);
        return dfs(root, 0L, targetSum);
    }

    private int dfs(TreeNode node, long curSum, long targetSum) {
        if (node == null) return 0;

        // 2. 累加当前前缀和，先查历史差值再写入当前和
        curSum += node.val;
        int count = prefixCount.getOrDefault(curSum - targetSum, 0);
        prefixCount.put(curSum, prefixCount.getOrDefault(curSum, 0) + 1);

        // 3. 递归统计左右子树
        count += dfs(node.left, curSum, targetSum);
        count += dfs(node.right, curSum, targetSum);

        // 4. 回溯撤销当前前缀和，避免串到兄弟分支
        prefixCount.put(curSum, prefixCount.get(curSum) - 1);
        return count;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（每个节点访问 1 次，哈希表操作 O(1)）；空间 ',
        { strong: 'O(n)' },
        '（哈希表与递归栈）。',
      ],
    },
    walkthrough: [
      [
        '路径要求只能从父节点向下走，这意味着任何一条合法路径都落在“从根到当前节点”这条单链的某一段连续区间上。把每条根到叶的链看作一维数组，问题就和 #560 和为 K 的子数组同构，可以用 ',
        { term: '前缀和' },
        ' 加 ',
        { code: 'HashMap' },
        ' 把 O(n²) 双重 DFS 降到 O(n)。',
      ],
      [
        '第 1 块先写入 ',
        { code: 'prefixCount.put(0L, 1)' },
        ' 代表空前缀，用于兜底直接从根节点起步的路径。第 2 块累加 ',
        { code: 'curSum' },
        ' 后严格遵守 ',
        { term: '先查后存' },
        '：先用 ',
        { term: 'getOrDefault' },
        ' 查祖先链上出现过几次 ',
        { code: 'curSum - targetSum' },
        '，再把当前 ',
        { code: 'curSum' },
        ' 的频次加 1；如果先存后查，',
        { code: 'targetSum == 0' },
        ' 时会把当前节点到自己的空路径错算进去。',
      ],
      [
        '这题有两处高频翻车点。第一，',
        { red: 'curSum 和哈希表的键必须用 long / Long' },
        '：节点值可达 ',
        { code: '10⁹' },
        '、树高可达 1000，累加和最高 ',
        { code: '10¹²' },
        '，用 ',
        { code: 'int' },
        ' 一定会溢出；初始化 ',
        { code: '0L' },
        ' 也别漏写后缀 ',
        { code: 'L' },
        '。第二，第 4 块的 ',
        { red: '回溯减 1 绝对不能省' },
        '：整个 DFS 共用同一个 ',
        { code: 'prefixCount' },
        '，离开当前节点返回父节点前必须把 ',
        { code: 'curSum' },
        ' 计数减 1，不然兄弟子树会读到这条分支的前缀和，把不同分支上的节点错误拼成一条路径。',
      ],
    ],
    dataStructures: {
      relatedDs: 'map-set',
      methods: [
        {
          method: 'Map<Long, Integer> prefixCount = new HashMap<>()',
          structure: 'HashMap',
          action: '记录当前根到节点链上各前缀和的出现频次',
          complexity: 'O(1)',
          tip: ['键必须是 ', { code: 'Long' }, ' 防溢出，入口预置 ', { code: 'put(0L, 1)' }, '。'],
        },
        {
          method: 'prefixCount.put(curSum, prefixCount.get(curSum) - 1)',
          structure: 'DFS 回溯清场',
          action: '离开节点前撤销当前前缀和计数',
          complexity: 'O(1)',
          tip: ['保证哈希表始终只包含当前根到节点这一条路径上的祖先前缀和。'],
        },
      ],
    },
  },

  // 8. 二叉树 -> #124 二叉树中的最大路径和
  {
    id: 124,
    topicId: 8,
    title: '二叉树中的最大路径和',
    enTitle: 'Binary Tree Maximum Path Sum',
    difficulty: '困难',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    tags: ['二叉树', '后序 DFS', '树形 DP', '负贡献剪枝'],
    brief: {
      summary: [
        '给定非空二叉树根节点 ',
        { code: 'root' },
        '，返回任意合法路径（至少包含 1 个节点、不可重复经过同一节点、可不经根节点）的最大节点值之和。',
      ],
      example: {
        input: 'root = [-10, 9, 20, null, null, 15, 7]',
        output: '42',
        note: '最优路径为 15 → 20 → 7，节点和为 42。',
      },
      constraints: ['1 ≤ n ≤ 3 × 10⁴', '-1000 ≤ Node.val ≤ 1000（可能全为负数）', '路径至少包含 1 个节点'],
    },
    code: {
      approach: '后序递归求单边最大贡献 + 负贡献归零剪枝',
      java: `class Solution {
    private int maxSum = Integer.MIN_VALUE;

    public int maxPathSum(TreeNode root) {
        maxGain(root);
        return maxSum;
    }

    private int maxGain(TreeNode node) {
        // 1. 空节点贡献为 0
        if (node == null) return 0;

        // 2. 后序求左右单边最大贡献，负贡献直接剪枝为 0
        int leftGain = Math.max(0, maxGain(node.left));
        int rightGain = Math.max(0, maxGain(node.right));

        // 3. 以当前节点为拐点，用“左 + 根 + 右”更新全局最大路径和
        maxSum = Math.max(maxSum, node.val + leftGain + rightGain);

        // 4. 仅向父节点返回单边最大贡献，防止路径分叉
        return node.val + Math.max(leftGain, rightGain);
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '；空间 ',
        { strong: 'O(h)' },
        '（递归栈深度，最坏链状树 O(n)）。',
      ],
    },
    walkthrough: [
      [
        '这题和 #543 二叉树的直径共用同一套 ',
        { term: '后序汇总' },
        ' 骨架：把每个节点轮流当作路径最高点，再拆开“更新全局答案”和“返回给父节点”两个不同的值。区别在于节点值可以是负数，路径并不是越长越好。',
      ],
      [
        '第 2 块拿到左右子树的单边贡献后，必须用 ',
        { red: 'Math.max(0, ...)' },
        ' 把负贡献截断成 0。如果某侧子树算出来的最大贡献本身小于 0，接上它只会把当前路径和往下拉，直接舍弃视为 0，相当于允许路径在当前节点重新起头。',
      ],
      [
        '第 3 块和第 4 块的分工不能混：第 3 块用 ',
        { code: 'node.val + leftGain + rightGain' },
        ' 表示在当前节点拐弯的完整路径，用来刷新全局 ',
        { code: 'maxSum' },
        '；第 4 块向上返回给父节点时只能选左右里更大的一边，写成 ',
        { red: 'node.val + Math.max(leftGain, rightGain)' },
        '，把两边全返回去会导致路径在当前节点分叉。另外 ',
        { red: 'maxSum 初值必须设为 Integer.MIN_VALUE 而不能设为 0' },
        '，因为路径至少包含 1 个节点，遇到 ',
        { code: '[-3]' },
        ' 这类全负数树时，初值写 0 会错误返回 0。',
      ],
    ],
    dataStructures: {
      relatedDs: 'tree-graph',
      methods: [
        {
          method: 'private int maxSum = Integer.MIN_VALUE',
          structure: '极小值初值',
          action: '确保全负数二叉树也能正确更新答案',
          complexity: 'O(1)',
          tip: ['单节点 [-3] 应返回 -3，初始化为 0 会直接出错。'],
        },
        {
          method: 'Math.max(0, maxGain(node.left))',
          structure: '负贡献剪枝',
          action: '丢弃拉低总和的负收益子树',
          complexity: 'O(1)',
          tip: ['等价于允许路径从当前节点重新开始，不必强行向下延伸。'],
        },
      ],
    },
  },
];
