import { ProblemHandout } from '../../types';

export const BATCH_04_PROBLEMS: ProblemHandout[] = [
  // 9. 图论 -> #200 岛屿数量
  {
    id: 200,
    topicId: 9,
    title: '岛屿数量',
    enTitle: 'Number of Islands',
    difficulty: '中等',
    timeComplexity: 'O(m · n)',
    spaceComplexity: 'O(m · n)',
    tags: ['网格 DFS', '连通块', '原地修改'],
    brief: {
      summary: [
        '给定由 ',
        { code: "'1'" },
        '（陆地）和 ',
        { code: "'0'" },
        '（水）组成的二维字符网格，统计上下左右相连形成的岛屿（连通块）数量。',
      ],
      example: {
        input: 'grid = [["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]',
        output: '3',
        note: '左上 2×2、中间单个格、右下 1×2 各自连成一片，斜向相邻不算连通。',
      },
      constraints: ['1 ≤ m, n ≤ 300', 'grid[i][j] 仅为字符 \'0\' 或 \'1\'', '只按水平和竖直四个方向连通'],
    },
    code: {
      approach: '网格 DFS 原地沉岛',
      java: `class Solution {
    public int numIslands(char[][] grid) {
        if (grid == null || grid.length == 0) return 0;

        int m = grid.length, n = grid[0].length;
        int count = 0;

        // 1. 扫描网格：遇到未访问陆地就计新岛并启动 DFS
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                if (grid[i][j] == '1') {
                    count++;
                    dfs(grid, i, j);
                }
            }
        }
        return count;
    }

    private void dfs(char[][] grid, int i, int j) {
        // 2. 越界或遇水直接返回
        if (i < 0 || i >= grid.length || j < 0 || j >= grid[0].length || grid[i][j] == '0') {
            return;
        }

        // 3. 原地改水标记已访问，再向四邻扩散
        grid[i][j] = '0';
        dfs(grid, i - 1, j);
        dfs(grid, i + 1, j);
        dfs(grid, i, j - 1);
        dfs(grid, i, j + 1);
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(m · n)' },
        '（每个格子最多进入递归一次）；空间 ',
        { strong: 'O(m · n)' },
        '（最坏全为陆地时的 DFS 递归栈深度）。',
      ],
    },
    walkthrough: [
      [
        '这题要数网格里有几个互不相连的陆地连通块。第 1 块用双重循环扫描每个格子，每碰到一个 ',
        { code: "'1'" },
        ' 说明发现了一座还没统计过的新岛，把 ',
        { code: 'count++' },
        ' 后立刻调用 ',
        { code: 'dfs' },
        ' 把整片相连的陆地全部标成已访问，后续扫描就不会把同一座岛重复计数。注意输入是 ',
        { code: 'char[][]' },
        '，判断和赋值都必须写字符 ',
        { red: "'1' 和 '0'" },
        '，写成数字 ',
        { code: '1 / 0' },
        ' 会全部失配。',
      ],
      [
        '第 2 块是递归出口，',
        { red: '四个越界条件必须写在 grid[i][j] == \'0\' 之前' },
        '，靠短路求值避免下标越界。第 3 块先原地执行 ',
        { code: "grid[i][j] = '0'" },
        ' 再向四个方向递归，省掉了额外的 ',
        { code: 'boolean[][] visited' },
        ' 数组；',
        { red: '这一步不能挪到四次递归之后' },
        '，否则相邻的两个陆地格子会来回互调导致栈溢出。',
      ],
      [
        '和 ',
        { problem: 79, label: '#79 单词搜索' },
        ' 不同，本题只统计连通块个数，探索完的陆地后面不再需要复用，因此 ',
        { code: 'dfs' },
        ' 退出时',
        { red: '不需要把 \'0\' 改回 \'1\'' },
        '。如果题目限制不能修改原数组，再改用独立的 ',
        { code: 'boolean[][] visited' },
        '。',
      ],
    ],
    dataStructures: {
      relatedDs: 'tree-graph',
      methods: [
        {
          method: "grid[i][j] = '0'",
          structure: 'char[][] 原地标记',
          action: '将访问过的陆地直接改成水',
          complexity: 'O(1)',
          tip: ['兼顾防重复计数与防递归死循环，比另开 ', { code: 'visited' }, ' 数组更省空间。'],
        },
        {
          method: 'dfs(grid, i ± 1, j ± 1)',
          structure: '网格 DFS',
          action: '沿上下左右四个方向遍历同一连通块',
          complexity: 'O(m · n)',
          tip: ['入口先校验行列越界，再读取 ', { code: 'grid[i][j]' }, '。'],
        },
      ],
    },
  },

  // 9. 图论 -> #994 腐烂的橘子
  {
    id: 994,
    topicId: 9,
    title: '腐烂的橘子',
    enTitle: 'Rotting Oranges',
    difficulty: '中等',
    timeComplexity: 'O(m · n)',
    spaceComplexity: 'O(m · n)',
    tags: ['多源 BFS', 'ArrayDeque', '按层遍历'],
    brief: {
      summary: [
        '网格中 ',
        { code: '0' },
        ' 为空、',
        { code: '1' },
        ' 为新鲜橘子、',
        { code: '2' },
        ' 为腐烂橘子；每分钟腐烂橘子会感染四邻新鲜橘子，求全部腐烂的最少分钟数，无法全腐烂返回 ',
        { code: '-1' },
        '。',
      ],
      example: {
        input: 'grid = [[2,1,1],[1,1,0],[0,1,1]]',
        output: '4',
        note: '从 (0,0) 出发每分钟向外扩一层，第 4 分钟感染到右下角 (2,2)。',
      },
      constraints: ['1 ≤ m, n ≤ 10', 'grid[i][j] 仅为 0、1 或 2', '初始若无新鲜橘子直接返回 0'],
    },
    code: {
      approach: '多源 BFS 按层扩散',
      java: `import java.util.*;

class Solution {
    private static final int[][] DIRECTIONS = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};

    public int orangesRotting(int[][] grid) {
        int m = grid.length, n = grid[0].length;
        Queue<int[]> queue = new ArrayDeque<>();
        int fresh = 0;

        // 1. 统计新鲜橘子，并将所有初始腐烂橘子同时入队
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                if (grid[i][j] == 1) {
                    fresh++;
                } else if (grid[i][j] == 2) {
                    queue.offer(new int[]{i, j});
                }
            }
        }
        if (fresh == 0) return 0;

        // 2. 多源 BFS：按层扩散，每层对应 1 分钟
        int minutes = 0;
        while (!queue.isEmpty() && fresh > 0) {
            int size = queue.size();
            for (int k = 0; k < size; k++) {
                int[] cur = queue.poll();
                for (int[] dir : DIRECTIONS) {
                    int nx = cur[0] + dir[0], ny = cur[1] + dir[1];
                    if (nx < 0 || nx >= m || ny < 0 || ny >= n || grid[nx][ny] != 1) {
                        continue;
                    }
                    grid[nx][ny] = 2;
                    fresh--;
                    queue.offer(new int[]{nx, ny});
                }
            }
            minutes++;
        }

        // 3. 校验是否仍有被隔绝的新鲜橘子
        return fresh == 0 ? minutes : -1;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(m · n)' },
        '（每个格子最多入队、出队各一次）；空间 ',
        { strong: 'O(m · n)' },
        '（队列最坏存满整个网格）。',
      ],
    },
    walkthrough: [
      [
        '初始腐烂橘子可能有多个且同时向外传播，所以第 1 块先扫一遍网格：把所有 ',
        { code: '2' },
        ' 一次性放进 ',
        { term: 'ArrayDeque' },
        ' 队列作为第 0 层的多个起点，同时累计 ',
        { code: 'fresh' },
        '。如果一开始 ',
        { code: 'fresh == 0' },
        '（比如网格全是空位或已经全烂），直接返回 ',
        { code: '0' },
        '。',
      ],
      [
        '第 2 块用 ',
        { code: 'int size = queue.size()' },
        ' 锁定当前这一分钟要处理的层宽，每处理完一层就让 ',
        { code: 'minutes++' },
        '。这里最容易漏掉两个地方：一是循环条件必须带上 ',
        { red: '&& fresh > 0' },
        '——最后一批新鲜橘子腐烂后仍会被放进队列，如果不判 ',
        { code: 'fresh > 0' },
        '，队列非空会多跑一轮空扩散，导致 ',
        { code: 'minutes' },
        ' 比正确答案多 1；二是',
        { red: '必须在入队时立刻把 grid[nx][ny] 改为 2' },
        '，如果拖到出队后再改，同一分钟内相邻的两个腐烂橘子会把同一个新鲜橘子重复入队，让 ',
        { code: 'fresh' },
        ' 多减。',
      ],
      [
        '第 3 块收口时靠 ',
        { code: 'fresh == 0' },
        ' 判别结局：只要 BFS 停下来后 ',
        { code: 'fresh' },
        ' 仍大于 0，说明有新鲜橘子被空格隔离、永远感染不到，返回 ',
        { code: '-1' },
        '。',
      ],
    ],
    dataStructures: {
      relatedDs: 'stack-queue',
      methods: [
        {
          method: 'Queue<int[]> queue = new ArrayDeque<>()',
          structure: 'ArrayDeque（队列）',
          action: '存放当前层待扩散的腐烂橘子坐标',
          complexity: 'O(1)',
          tip: ['统一用 ', { code: 'offer / poll / size' }, '，比 ', { code: 'LinkedList' }, ' 少节点分配开销。'],
        },
        {
          method: 'int size = queue.size()',
          structure: '按层 BFS',
          action: '固定本分钟需弹出的节点数',
          complexity: 'O(1)',
          tip: ['把本层节点与新感染的下一层节点隔开，使循环轮数严格等于分钟数。'],
        },
      ],
    },
  },

  // 9. 图论 -> #208 实现 Trie (前缀树)
  {
    id: 208,
    topicId: 9,
    title: '实现 Trie (前缀树)',
    enTitle: 'Implement Trie (Prefix Tree)',
    difficulty: '中等',
    timeComplexity: 'O(L)',
    spaceComplexity: 'O(N · L)',
    tags: ['设计', '字典树', '26叉树', '字符串'],
    brief: {
      summary: [
        '实现前缀树 ',
        { code: 'Trie' },
        '，支持 ',
        { code: 'insert(word)' },
        ' 插入单词、',
        { code: 'search(word)' },
        ' 查完整单词和 ',
        { code: 'startsWith(prefix)' },
        ' 查前缀是否存在。',
      ],
      example: {
        input: 'insert("apple"), search("apple"), search("app"), startsWith("app"), insert("app"), search("app")',
        output: '[null, true, false, true, null, true]',
        note: '插入 "apple" 后 "app" 只是前缀不是完整词，再次 insert("app") 后 search("app") 才为 true。',
      },
      constraints: ['1 ≤ word.length, prefix.length ≤ 2000', '仅由小写英文字母组成', '总调用次数不超过 3 × 10⁴'],
    },
    code: {
      approach: '26 叉数组节点 + 公共路径遍历',
      java: `class Trie {
    // 1. 节点结构：26 个字母槽位 + 单词结尾标志
    private static class TrieNode {
        TrieNode[] children = new TrieNode[26];
        boolean isEnd;
    }

    private final TrieNode root = new TrieNode();

    public Trie() {}

    // 2. 插入单词：无路新建，走完标尾
    public void insert(String word) {
        TrieNode node = root;
        for (char c : word.toCharArray()) {
            int idx = c - 'a';
            if (node.children[idx] == null) {
                node.children[idx] = new TrieNode();
            }
            node = node.children[idx];
        }
        node.isEnd = true;
    }

    // 3. 查完整单词与查前缀：共用路径遍历
    public boolean search(String word) {
        TrieNode node = traverse(word);
        return node != null && node.isEnd;
    }

    public boolean startsWith(String prefix) {
        return traverse(prefix) != null;
    }

    // 4. 沿字符路径向下走，走不通返回 null
    private TrieNode traverse(String s) {
        TrieNode node = root;
        for (char c : s.toCharArray()) {
            int idx = c - 'a';
            if (node.children[idx] == null) {
                return null;
            }
            node = node.children[idx];
        }
        return node;
    }
}`,
      complexityNote: [
        '单次 ',
        { code: 'insert / search / startsWith' },
        ' 时间均为 ',
        { strong: 'O(L)' },
        '（L 为字符串长度）；空间 ',
        { strong: 'O(N · L)' },
        '（N 为插入单词数，每节点固定 26 个引用槽位，公共前缀共享节点）。',
      ],
    },
    walkthrough: [
      [
        '如果只用 ',
        { code: 'HashSet<String>' },
        '，',
        { code: 'startsWith' },
        ' 必须扫描全部单词，无法在 O(L) 完成。前缀树把字符存在边上，让有相同前缀的单词共用从 ',
        { code: 'root' },
        ' 出发的路径。第 1 块定义节点：题目限定小写字母，用长度 26 的 ',
        { code: 'TrieNode[]' },
        ' 按 ',
        { code: "c - 'a'" },
        ' 直接定位子节点，根节点 ',
        { code: 'root' },
        ' 本身不存字符。',
      ],
      [
        '第 2 块 ',
        { code: 'insert' },
        ' 从 ',
        { code: 'root' },
        ' 逐字符往下走，对应槽位为空就新建节点，否则复用已有分支；循环结束后必须写 ',
        { red: 'node.isEnd = true' },
        '。这个标志位是区分完整单词和普通前缀的唯一依据，漏写会导致所有 ',
        { code: 'search' },
        ' 永远返回 ',
        { code: 'false' },
        '。',
      ],
      [
        '第 3、4 块把找路径的逻辑抽成 ',
        { code: 'traverse' },
        '：中途碰到空槽位立刻返回 ',
        { code: 'null' },
        '，全部走通则返回终点节点。',
        { code: 'startsWith' },
        ' 只看路径是否走通（返回值非空），而 ',
        { code: 'search' },
        ' 必须同时检查 ',
        { red: 'node != null && node.isEnd' },
        '——先判空防空指针，再确认终点确实被某次 ',
        { code: 'insert' },
        ' 标记为词尾。',
      ],
    ],
    dataStructures: {
      relatedDs: 'tree-graph',
      methods: [
        {
          method: 'TrieNode[] children = new TrieNode[26]',
          structure: 'Trie 节点',
          action: "按 c - 'a' 下标直接索引下一层节点",
          complexity: 'O(1)',
          tip: ['字符集限定小写字母时数组访问最快；若需支持任意 Unicode 再改用 ', { code: 'HashMap<Character, TrieNode>' }, '。'],
        },
        {
          method: 'boolean isEnd',
          structure: 'Trie 节点',
          action: '标记当前路径是否为已插入单词的结尾',
          complexity: 'O(1)',
          tip: ['插入 ', { code: '"apple"' }, ' 后 ', { code: '"app"' }, ' 路径存在但 ', { code: 'isEnd' }, ' 为 ', { code: 'false' }, '。'],
        },
      ],
    },
  },

  // 10. 回溯 -> #78 子集
  {
    id: 78,
    topicId: 10,
    title: '子集',
    enTitle: 'Subsets',
    difficulty: '中等',
    timeComplexity: 'O(n · 2ⁿ)',
    spaceComplexity: 'O(n)',
    tags: ['回溯', 'startIndex', '子集'],
    brief: {
      summary: [
        '给定不含重复元素的整数数组 ',
        { code: 'nums' },
        '，返回其所有可能的子集（幂集），解集不能包含重复子集，顺序任意。',
      ],
      example: {
        input: 'nums = [1, 2, 3]',
        output: '[[],[1],[1,2],[1,2,3],[1,3],[2],[2,3],[3]]',
        note: '共 2³ = 8 个子集，包含空集与数组本身。',
      },
      constraints: ['1 ≤ nums.length ≤ 10', '-10 ≤ nums[i] ≤ 10', '数组元素互不相同'],
    },
    code: {
      approach: '组合式回溯（startIndex 递增扩展）',
      java: `import java.util.*;

class Solution {
    private final List<List<Integer>> res = new ArrayList<>();

    public List<List<Integer>> subsets(int[] nums) {
        backtrack(nums, 0, new ArrayList<>());
        return res;
    }

    private void backtrack(int[] nums, int startIndex, List<Integer> path) {
        // 1. 每个递归节点都是合法子集，直接深拷贝收集
        res.add(new ArrayList<>(path));

        // 2. 从 startIndex 往后选，下层传 i + 1 防重复组合
        for (int i = startIndex; i < nums.length; i++) {
            path.add(nums[i]);
            backtrack(nums, i + 1, path);
            path.remove(path.size() - 1);
        }
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n · 2ⁿ)' },
        '（共 2ⁿ 个子集，每次深拷贝平均 O(n)）；不计输出空间为 ',
        { strong: 'O(n)' },
        '（递归栈与 ',
        { code: 'path' },
        ' 深度）。',
      ],
    },
    walkthrough: [
      [
        '子集不限制长度，决策树上从根到任意节点的路径（包括空路径 ',
        { code: '[]' },
        '）都是一个合法答案。因此第 1 块不在叶子处等待，而是刚进入 ',
        { code: 'backtrack' },
        ' 就把当前 ',
        { code: 'path' },
        ' 收进 ',
        { code: 'res' },
        '。这里必须用 ',
        { term: '深拷贝收集' },
        ' 写 ',
        { red: 'res.add(new ArrayList<>(path))' },
        '，直接传 ',
        { code: 'path' },
        ' 会导致最后结果里全是空列表。',
      ],
      [
        '第 2 块用 ',
        { code: 'startIndex' },
        ' 约束本层只能往后挑元素，避免把 ',
        { code: '[1, 2]' },
        ' 和 ',
        { code: '[2, 1]' },
        ' 当成两个子集。递归调用时参数必须传 ',
        { red: 'i + 1' },
        '：传 ',
        { code: '0' },
        ' 会出现不同顺序的重复子集；传 ',
        { code: 'startIndex + 1' },
        ' 会在 ',
        { code: 'i > startIndex' },
        ' 时把当前元素自己又选一遍；传 ',
        { code: 'i' },
        ' 则是 ',
        { problem: 39, label: '#39 组合总和' },
        ' 里允许元素无限复用的写法。',
      ],
      [
        '这段代码不需要显式写 ',
        { code: 'if (startIndex == nums.length) return;' },
        '，因为 ',
        { code: 'startIndex' },
        ' 到达末尾时先完成收集，接着 ',
        { code: 'for' },
        ' 循环条件不满足就会自然返回。撤销选择时遵循 ',
        { term: '回溯三步' },
        '，删末尾务必传下标 ',
        { code: 'path.remove(path.size() - 1)' },
        '。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'res.add(new ArrayList<>(path))',
          structure: 'ArrayList',
          action: '每次进入递归深拷贝当前子集',
          complexity: 'O(n)',
          tip: ['不新建副本的话，后续 ', { code: 'remove' }, ' 会把已收集的列表一并清空。'],
        },
        {
          method: 'path.remove(path.size() - 1)',
          structure: 'ArrayList',
          action: '回溯撤销末尾元素',
          complexity: 'O(1)',
          tip: ['参数必须传下标而非元素值，避免 ', { code: 'ArrayList.remove(int)' }, ' 误删越界。'],
        },
      ],
    },
  },

  // 10. 回溯 -> #17 电话号码的字母组合
  {
    id: 17,
    topicId: 10,
    title: '电话号码的字母组合',
    enTitle: 'Letter Combinations of a Phone Number',
    difficulty: '中等',
    timeComplexity: 'O(n · 4ⁿ)',
    spaceComplexity: 'O(n)',
    tags: ['回溯', '映射数组', 'StringBuilder'],
    brief: {
      summary: [
        '给定仅含数字 ',
        { code: '2-9' },
        ' 的字符串 ',
        { code: 'digits' },
        '，按手机九宫格按键映射返回所有能拼出的字母组合，顺序任意。',
      ],
      example: {
        input: 'digits = "23"',
        output: '["ad","ae","af","bd","be","bf","cd","ce","cf"]',
        note: '按键 2 对应 abc，按键 3 对应 def，各选一个共 3 × 3 = 9 种。',
      },
      constraints: ['0 ≤ digits.length ≤ 4（可能为空串）', 'digits[i] ∈ [\'2\', \'9\']', '按键 7 和 9 各有 4 个字母'],
    },
    code: {
      approach: '映射数组 + StringBuilder 回溯',
      java: `import java.util.*;

class Solution {
    // 1. 按键映射表：下标直接对应数字 '0'~'9'
    private static final String[] TABLE = {
        "", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"
    };

    private final List<String> res = new ArrayList<>();

    public List<String> letterCombinations(String digits) {
        if (digits == null || digits.isEmpty()) return res;
        backtrack(digits, 0, new StringBuilder());
        return res;
    }

    private void backtrack(String digits, int index, StringBuilder path) {
        // 2. 每位数字都选完，收集完整组合
        if (index == digits.length()) {
            res.add(path.toString());
            return;
        }

        // 3. 枚举当前数字对应的所有字母：追加 -> 递归下一位 -> 撤销
        String letters = TABLE[digits.charAt(index) - '0'];
        for (int i = 0; i < letters.length(); i++) {
            path.append(letters.charAt(i));
            backtrack(digits, index + 1, path);
            path.deleteCharAt(path.length() - 1);
        }
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n · 4ⁿ)' },
        '（每个数字最多 4 个字母，共至多 4ⁿ 个叶子，每次 ',
        { code: 'toString()' },
        ' 拷贝 O(n)）；不计输出空间为 ',
        { strong: 'O(n)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '第 1 块用常量数组 ',
        { code: 'TABLE' },
        ' 存按键映射，把下标 0 和 1 留空，这样后面直接用 ',
        { code: "digits.charAt(index) - '0'" },
        ' 下标访问，不需要建 ',
        { code: 'HashMap' },
        ' 也不必再算减 2 偏移。入口处的 ',
        { red: 'if (digits == null || digits.isEmpty()) return res;' },
        ' 不能省：如果空串直接进 ',
        { code: 'backtrack' },
        '，会立刻命中 ',
        { code: '0 == 0' },
        ' 把 ',
        { code: '""' },
        ' 加进结果，错返回 ',
        { code: '[""]' },
        ' 而不是 ',
        { code: '[]' },
        '。',
      ],
      [
        '第 2 块在 ',
        { code: 'index == digits.length()' },
        ' 时收集结果，',
        { code: 'path.toString()' },
        ' 会生成独立的不可变字符串，不会受后续撤销影响。第 3 块每层只负责 ',
        { code: 'digits' },
        ' 里下标为 ',
        { code: 'index' },
        ' 的那一个数字，因为每一层面对的是不同的字母集合，所以内层循环每次都从 ',
        { code: 'i = 0' },
        ' 扫完 ',
        { code: 'letters' },
        '，再传 ',
        { code: 'index + 1' },
        ' 处理下一位。',
      ],
      [
        '路径用 ',
        { code: 'StringBuilder' },
        ' 配合 ',
        { term: '回溯三步' },
        '（',
        { code: 'append' },
        ' 后递归，返回后 ',
        { red: 'deleteCharAt(path.length() - 1)' },
        ' 删掉末尾字符），避免在递归参数里反复用 ',
        { code: '+' },
        ' 拼接产生大量临时 ',
        { code: 'String' },
        ' 对象。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: "TABLE[digits.charAt(index) - '0']",
          structure: 'String[] 映射表',
          action: 'O(1) 定位当前数字对应的候选字母串',
          complexity: 'O(1)',
          tip: ['把前两个槽位留空即可直接按数字字符索引，免去哈希装箱。'],
        },
        {
          method: 'path.append(c) / path.deleteCharAt(path.length() - 1)',
          structure: 'StringBuilder',
          action: '原地追加与回溯撤销末尾字符',
          complexity: 'O(1)',
          tip: ['收集结果时调用 ', { code: 'path.toString()' }, ' 自动拷贝出独立字符串。'],
        },
      ],
    },
  },

  // 10. 回溯 -> #39 组合总和
  {
    id: 39,
    topicId: 10,
    title: '组合总和',
    enTitle: 'Combination Sum',
    difficulty: '中等',
    timeComplexity: 'O(n^(T/m))',
    spaceComplexity: 'O(T/m)',
    tags: ['回溯', '排序剪枝', '可重复选取'],
    brief: {
      summary: [
        '给定无重复元素的正整数数组 ',
        { code: 'candidates' },
        ' 和目标值 ',
        { code: 'target' },
        '，找出所有和为 ',
        { code: 'target' },
        ' 的不同组合，同一个数字可以无限次重复选取。',
      ],
      example: {
        input: 'candidates = [2, 3, 6, 7], target = 7',
        output: '[[2, 2, 3], [7]]',
        note: '数字 2 可以重复选两次，[2, 2, 3] 和 [2, 3, 2] 视为同一组合。',
      },
      constraints: ['1 ≤ candidates.length ≤ 30', '2 ≤ candidates[i] ≤ 40，元素互不相同', '1 ≤ target ≤ 40，解的个数少于 150'],
    },
    code: {
      approach: '排序剪枝 + 允许复用当前下标的回溯',
      java: `import java.util.*;

class Solution {
    private final List<List<Integer>> res = new ArrayList<>();

    public List<List<Integer>> combinationSum(int[] candidates, int target) {
        // 1. 先升序排序，便于后续单调剪枝
        Arrays.sort(candidates);
        backtrack(candidates, target, 0, new ArrayList<>());
        return res;
    }

    private void backtrack(int[] candidates, int remain, int start, List<Integer> path) {
        // 2. 剩余目标归零，深拷贝收集有效组合
        if (remain == 0) {
            res.add(new ArrayList<>(path));
            return;
        }

        // 3. 从 start 起枚举：超额直接 break，下层传 i 允许复用当前数
        for (int i = start; i < candidates.length; i++) {
            if (candidates[i] > remain) break;

            path.add(candidates[i]);
            backtrack(candidates, remain - candidates[i], i, path);
            path.remove(path.size() - 1);
        }
    }
}`,
      complexityNote: [
        '时间上界 ',
        { strong: 'O(n^(T/m))' },
        '（T 为 ',
        { code: 'target' },
        '，m 为数组最小值；排序剪枝后实际访问节点数远小于上界，也可写作所有可行解总长度 O(S)）；不计输出空间为 ',
        { strong: 'O(T/m)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '这题同时要求“元素可重复选”和“组合不能因顺序不同而重复”。第 3 块用 ',
        { code: 'start' },
        ' 限制本层只从 ',
        { code: 'start' },
        ' 往后挑，保证选出的下标序列非递减，这样就不会同时生成 ',
        { code: '[2, 2, 3]' },
        ' 和 ',
        { code: '[2, 3, 2]' },
        '。',
      ],
      [
        '递归传参最容易写错的是下层的起点：这里必须传 ',
        { red: 'i' },
        '，而不是 ',
        { code: 'i + 1' },
        ' 或 ',
        { code: 'start' },
        '。传 ',
        { code: 'i + 1' },
        ' 会禁止重复选当前数字（变成每个数只能用一次）；传 ',
        { code: 'start' },
        ' 会让选完后面的数后还能回头选 ',
        { code: 'start' },
        '，重新造出乱序重复；只有传 ',
        { code: 'i' },
        ' 既允许下一层继续复用 ',
        { code: 'candidates[i]' },
        '，又拦住了它前面的所有旧下标。',
      ],
      [
        '第 1 块先对 ',
        { code: 'candidates' },
        ' 升序排序，专门服务于第 3 块的 ',
        { red: 'if (candidates[i] > remain) break;' },
        '——数组有序后，当前数已经超过剩余目标，后面的数只会更大，整段循环可以直接跳出；如果没先排序就只能用 ',
        { code: 'continue' },
        ' 而不能 ',
        { code: 'break' },
        '。因为超额分支进不了下层，第 2 块只需要判断 ',
        { code: 'remain == 0' },
        ' 并执行 ',
        { term: '深拷贝收集' },
        '。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'Arrays.sort(candidates)',
          structure: 'Arrays',
          action: '将候选数组升序排列',
          complexity: 'O(n log n)',
          tip: ['排序是使用 ', { code: 'if (candidates[i] > remain) break;' }, ' 整段剪枝的前提。'],
        },
        {
          method: 'res.add(new ArrayList<>(path))',
          structure: 'ArrayList',
          action: '凑出 target 时深拷贝当前组合',
          complexity: 'O(k)',
          tip: ['用剩余值 ', { code: 'remain' }, ' 递减替代累加 ', { code: 'sum' }, '，少维护一个参数。'],
        },
      ],
    },
  },

  // 10. 回溯 -> #22 括号生成
  {
    id: 22,
    topicId: 10,
    title: '括号生成',
    enTitle: 'Generate Parentheses',
    difficulty: '中等',
    timeComplexity: 'O(n · Cₙ)',
    spaceComplexity: 'O(n)',
    tags: ['回溯', '合法性剪枝', 'StringBuilder'],
    brief: {
      summary: [
        '给定括号对数 ',
        { code: 'n' },
        '，生成并返回所有长度为 ',
        { code: '2n' },
        ' 且合法匹配的括号组合。',
      ],
      example: {
        input: 'n = 3',
        output: '["((()))","(()())","(())()","()(())","()()()"]',
        note: '3 对括号共有第 3 个卡特兰数 C₃ = 5 种有效组合。',
      },
      constraints: ['1 ≤ n ≤ 8', '任意前缀中左括号数必须不少于右括号数'],
    },
    code: {
      approach: '剩余括号计数 + 合法性剪枝回溯',
      java: `import java.util.*;

class Solution {
    private final List<String> res = new ArrayList<>();

    public List<String> generateParenthesis(int n) {
        backtrack(n, n, new StringBuilder());
        return res;
    }

    private void backtrack(int left, int right, StringBuilder path) {
        // 1. 剪枝：已用右括号多于左括号，或任一括号超用
        if (right < left || left < 0 || right < 0) {
            return;
        }

        // 2. 左右括号恰好用完，收集合法组合
        if (left == 0 && right == 0) {
            res.add(path.toString());
            return;
        }

        // 3. 放左括号并回溯撤销
        path.append('(');
        backtrack(left - 1, right, path);
        path.deleteCharAt(path.length() - 1);

        // 4. 放右括号并回溯撤销
        path.append(')');
        backtrack(left, right - 1, path);
        path.deleteCharAt(path.length() - 1);
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n · Cₙ)' },
        '（Cₙ 为第 n 个卡特兰数，约为 4ⁿ / (n^(3/2)·√π)，每个合法组合拷贝长度 2n）；不计输出空间为 ',
        { strong: 'O(n)' },
        '（递归栈与 ',
        { code: 'StringBuilder' },
        ' 最大深度 2n）。',
      ],
    },
    walkthrough: [
      [
        '合法括号组合有两个充要条件：左右括号总数都是 ',
        { code: 'n' },
        '，且任意前缀里已放入的左括号不少于右括号。与其先生成全部 2^(2n) 个字符串再逐个用栈校验，不如在回溯过程中直接用这两个条件砍掉非法分支。',
      ],
      [
        '代码里 ',
        { code: 'left' },
        ' 和 ',
        { code: 'right' },
        ' 存的是',
        { strong: '剩余可用数量' },
        '，初始都是 ',
        { code: 'n' },
        '。第 1 块最容易写反的是 ',
        { red: 'right < left' },
        '：剩余右括号比剩余左括号少，等价于已经放出去的右括号比左括号多，这条前缀已经不可能补合法，必须立刻返回；如果按“已用数量”的习惯误写成 ',
        { code: 'left < right' },
        '，会把所有合法路径全剪掉。',
        { code: 'left < 0 || right < 0' },
        ' 则拦住单侧超额使用的分支。',
      ],
      [
        '经过第 1 块过滤，走到第 2 块 ',
        { code: 'left == 0 && right == 0' },
        ' 的路径天然合法，直接 ',
        { code: 'path.toString()' },
        ' 收集。第 3、4 块分别尝试放左括号和右括号，每条分支遵循 ',
        { term: '回溯三步' },
        '，返回后用 ',
        { code: 'deleteCharAt(path.length() - 1)' },
        ' 还原，确保两条分支互不干扰。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: "path.append('(') / path.deleteCharAt(path.length() - 1)",
          structure: 'StringBuilder',
          action: '追加括号并在递归返回后撤销',
          complexity: 'O(1)',
          tip: ['全程复用单个缓冲区，长度上限为 ', { code: '2n' }, '。'],
        },
        {
          method: 'path.toString()',
          structure: 'StringBuilder',
          action: '生成合法括号字符串快照',
          complexity: 'O(n)',
          tip: ['到达 ', { code: 'left == 0 && right == 0' }, ' 时调用，无需额外合法性校验。'],
        },
      ],
    },
  },

  // 10. 回溯 -> #79 单词搜索
  {
    id: 79,
    topicId: 10,
    title: '单词搜索',
    enTitle: 'Word Search',
    difficulty: '中等',
    timeComplexity: 'O(m · n · 3ᴸ)',
    spaceComplexity: 'O(L)',
    tags: ['网格回溯', 'DFS', '原地标记'],
    brief: {
      summary: [
        '给定二维字符网格 ',
        { code: 'board' },
        ' 和字符串 ',
        { code: 'word' },
        '，判断能否从某个格子出发沿上下左右连续走完 ',
        { code: 'word' },
        '，同一格子在单条路径中不可重复使用。',
      ],
      example: {
        input: 'board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCCED"',
        output: 'true',
        note: '从 (0,0) 按 A→B→C→C→E→D 可走出目标单词；若 word = "ABCB" 则无法回头用已走过的 B，返回 false。',
      },
      constraints: ['1 ≤ m, n ≤ 6', '1 ≤ word.length ≤ 15', 'board 与 word 仅含大小写英文字母'],
    },
    code: {
      approach: '网格 DFS 回溯 + 原地字符标记',
      java: `class Solution {
    private static final int[][] DIRECTIONS = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};

    public boolean exist(char[][] board, String word) {
        int m = board.length, n = board[0].length;
        // 1. 枚举每个格子作为单词起点
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                if (backtrack(board, word, 0, i, j)) {
                    return true;
                }
            }
        }
        return false;
    }

    private boolean backtrack(char[][] board, String word, int index, int i, int j) {
        // 2. 越界、已访问或字符不匹配，直接剪枝
        if (i < 0 || i >= board.length || j < 0 || j >= board[0].length
                || board[i][j] != word.charAt(index)) {
            return false;
        }
        // 3. 最后一个字符也匹配成功
        if (index == word.length() - 1) {
            return true;
        }

        // 4. 原地标记占用 -> 四邻搜索 -> 恢复原字符
        char saved = board[i][j];
        board[i][j] = '#';
        boolean found = false;
        for (int[] dir : DIRECTIONS) {
            if (backtrack(board, word, index + 1, i + dir[0], j + dir[1])) {
                found = true;
                break;
            }
        }
        board[i][j] = saved;
        return found;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(m · n · 3ᴸ)' },
        '（L 为单词长度，每个起点每步除来路外最多 3 个方向，实际因字符不匹配大量剪枝）；原地标记省去 ',
        { code: 'visited' },
        ' 数组，空间 ',
        { strong: 'O(L)' },
        '（递归栈深度）。',
      ],
    },
    walkthrough: [
      [
        '单词可以从网格任意位置开始，所以第 1 块双重循环枚举全部起点，只要某一起点返回 ',
        { code: 'true' },
        ' 就提前结束。第 2 块先判越界再比字符；因为第 4 块把当前路径占用的格子改成了非字母占位符 ',
        { code: "'#'" },
        '，',
        { code: 'board[i][j] != word.charAt(index)' },
        ' 会顺带把已经访问过的格子一并拦截，省掉了额外的 ',
        { code: 'boolean[][] visited' },
        '。',
      ],
      [
        '第 3 块把成功条件放在字符匹配之后、写 ',
        { red: 'index == word.length() - 1' },
        '，比在函数开头写 ',
        { code: 'index == word.length()' },
        ' 更稳妥：遇到 1×1 网格配单字符单词（如 ',
        { code: '[["A"]]' },
        ' 找 ',
        { code: '"A"' },
        '）时能直接命中返回，不会因为先判越界而把走出网格的最后一步全挡成 ',
        { code: 'false' },
        '。',
      ],
      [
        '第 4 块是和 ',
        { problem: 200, label: '#200 岛屿数量' },
        ' 最大的区别：岛屿沉下去不用还原，但本题走不通的格子在别的分支或换起点后还可能用到，因此返回前',
        { red: '必须执行 board[i][j] = saved 恢复原字符' },
        '。先用 ',
        { code: 'found' },
        ' 记录结果再跳出循环、统一恢复后返回，既能找到后立即停搜，也不会把调用方的原始矩阵改脏。',
      ],
    ],
    dataStructures: {
      relatedDs: 'tree-graph',
      methods: [
        {
          method: "char saved = board[i][j]; board[i][j] = '#';",
          structure: 'char[][] 原地标记',
          action: '临时占位防止当前路径走回头路',
          complexity: 'O(1)',
          tip: ['把辅助空间从 ', { code: 'O(m · n)' }, ' 降到 ', { code: 'O(L)' }, '；占位符选不在字母表中的字符即可。'],
        },
        {
          method: 'board[i][j] = saved',
          structure: '回溯恢复',
          action: '退出当前格子前还原原字符',
          complexity: 'O(1)',
          tip: ['漏写还原会导致后续分支和后续起点把正常格子误判成已占用。'],
        },
      ],
    },
  },

  // 10. 回溯 -> #131 分割回文串
  {
    id: 131,
    topicId: 10,
    title: '分割回文串',
    enTitle: 'Palindrome Partitioning',
    difficulty: '中等',
    timeComplexity: 'O(n · 2ⁿ)',
    spaceComplexity: 'O(n²)',
    tags: ['回溯', '区间 DP 预处理', '切割'],
    brief: {
      summary: [
        '给定字符串 ',
        { code: 's' },
        '，将其分割成若干子串使每个子串都是回文串，返回所有可能的分割方案。',
      ],
      example: {
        input: 's = "aab"',
        output: '[["a","a","b"],["aa","b"]]',
        note: '第一刀可切出 "a" 或 "aa"，"aab" 整体不是回文则跳过。',
      },
      constraints: ['1 ≤ s.length ≤ 16', 's 仅由小写英文字母组成'],
    },
    code: {
      approach: '区间 DP 预处理回文表 + start 索引回溯切割',
      java: `import java.util.*;

class Solution {
    private final List<List<String>> res = new ArrayList<>();

    public List<List<String>> partition(String s) {
        int n = s.length();

        // 1. 区间 DP 预处理：dp[i][j] 表示 s[i..j] 是否为回文
        boolean[][] dp = new boolean[n][n];
        for (int i = 0; i < n; i++) {
            dp[i][i] = true;
            if (i >= 1) dp[i][i - 1] = true;
        }
        for (int i = n - 1; i >= 0; i--) {
            for (int j = i + 1; j < n; j++) {
                if (s.charAt(i) == s.charAt(j)) {
                    dp[i][j] = dp[i + 1][j - 1];
                }
            }
        }

        // 2. 从下标 0 开始回溯切割
        backtrack(s, 0, dp, new ArrayList<>());
        return res;
    }

    private void backtrack(String s, int start, boolean[][] dp, List<String> path) {
        // 3. 切到末尾，深拷贝收集一种完整方案
        if (start == s.length()) {
            res.add(new ArrayList<>(path));
            return;
        }

        // 4. 枚举当前子串右端点 i：回文则切出并从 i + 1 继续
        for (int i = start; i < s.length(); i++) {
            if (!dp[start][i]) continue;

            path.add(s.substring(start, i + 1));
            backtrack(s, i + 1, dp, path);
            path.remove(path.size() - 1);
        }
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n · 2ⁿ)' },
        '（预处理 O(n²)，最坏全同字符有 2^(n-1) 种分割，每种拷贝 O(n)）；空间 ',
        { strong: 'O(n²)' },
        '（',
        { code: 'dp' },
        ' 表占 O(n²)，递归栈占 O(n)）。',
      ],
    },
    walkthrough: [
      [
        '回溯切割时会反复检查同一段子串是否回文，第 1 块先用区间 DP 一次性算好 ',
        { code: 'dp[i][j]' },
        '，让回溯内查回文降到 O(1)。转移式 ',
        { code: 'dp[i][j] = dp[i + 1][j - 1]' },
        ' 依赖左下角状态，有两个容易写错的细节：一是外层 ',
        { red: 'i 必须从 n - 1 倒序往 0 遍历' },
        '，正序会读到还没算出的默认 ',
        { code: 'false' },
        '；二是必须先设 ',
        { red: 'dp[i][i - 1] = true' },
        ' 代表空串，否则长度为 2 的回文（如 ',
        { code: '"aa"' },
        '）查 ',
        { code: 'dp[i + 1][i]' },
        ' 会误判成 ',
        { code: 'false' },
        '。',
      ],
      [
        '第 3 块当切割起点 ',
        { code: 'start == s.length()' },
        ' 时说明整个字符串都切成了回文段，执行 ',
        { term: '深拷贝收集' },
        '。第 4 块里 ',
        { code: 'start' },
        ' 是当前段起点，',
        { code: 'i' },
        ' 枚举当前段终点；遇到 ',
        { code: '!dp[start][i]' },
        ' 时',
        { red: '只能 continue 不能 break' },
        '，因为短串不是回文不代表更长的串不是（例如 ',
        { code: '"ab"' },
        ' 不是但 ',
        { code: '"aba"' },
        ' 是）。',
      ],
      [
        '截取子串时 ',
        { code: 'substring' },
        ' 左闭右开，右边界必须写 ',
        { red: 'i + 1' },
        ' 才能切出闭区间 ',
        { code: 's[start..i]' },
        '；递归进入下一段同样传 ',
        { code: 'i + 1' },
        '，返回后按 ',
        { term: '回溯三步' },
        ' 删掉末尾子串。',
      ],
    ],
    dataStructures: {
      relatedDs: 'array-string',
      methods: [
        {
          method: 'boolean[][] dp = new boolean[n][n]',
          structure: '区间 DP 表',
          action: '预计算所有 s[i..j] 是否回文',
          complexity: 'O(n²) 预处理 / O(1) 查询',
          tip: ['外层倒序填表，且需初始化 ', { code: 'dp[i][i]' }, ' 和 ', { code: 'dp[i][i - 1]' }, ' 为 ', { code: 'true' }, '。'],
        },
        {
          method: 's.substring(start, i + 1)',
          structure: 'String',
          action: '截取闭区间 s[start..i] 加入路径',
          complexity: 'O(k)',
          tip: ['Java 的 ', { code: 'substring' }, ' 左闭右开，第二参数漏加 1 会少截最后一个字符。'],
        },
      ],
    },
  },

  // 10. 回溯 -> #51 N 皇后
  {
    id: 51,
    topicId: 10,
    title: 'N 皇后',
    enTitle: 'N-Queens',
    difficulty: '困难',
    timeComplexity: 'O(n!)',
    spaceComplexity: 'O(n²)',
    tags: ['回溯', 'HashSet', '对角线判重'],
    brief: {
      summary: [
        '在 ',
        { code: 'n × n' },
        ' 棋盘上放置 ',
        { code: 'n' },
        ' 个皇后使彼此不在同行、同列或同一斜线上，返回所有合法棋盘布局（',
        { code: "'Q'" },
        ' 为皇后，',
        { code: "'.'" },
        ' 为空位）。',
      ],
      example: {
        input: 'n = 4',
        output: '[[".Q..","...Q","Q...","..Q."],["..Q.","Q...","...Q",".Q.."]]',
        note: '4 皇后共有 2 种互不攻击的摆法。',
      },
      constraints: ['1 ≤ n ≤ 9', '每行、每列恰好放置 1 个皇后'],
    },
    code: {
      approach: '逐行回溯 + 三个 HashSet 判列与双斜线冲突',
      java: `import java.util.*;

class Solution {
    private final List<List<String>> res = new ArrayList<>();

    public List<List<String>> solveNQueens(int n) {
        // 1. 初始化棋盘与列、主副对角线占用集合
        char[][] board = new char[n][n];
        for (int i = 0; i < n; i++) {
            Arrays.fill(board[i], '.');
        }
        Set<Integer> cols = new HashSet<>();
        Set<Integer> diag1 = new HashSet<>();
        Set<Integer> diag2 = new HashSet<>();

        backtrack(0, n, board, cols, diag1, diag2);
        return res;
    }

    private void backtrack(int row, int n, char[][] board,
                           Set<Integer> cols, Set<Integer> diag1, Set<Integer> diag2) {
        // 2. 放满 n 行，把棋盘转成字符串列表收集
        if (row == n) {
            res.add(construct(board));
            return;
        }

        // 3. 在当前行枚举列号：冲突跳过，否则落子、递归、撤销
        for (int col = 0; col < n; col++) {
            if (cols.contains(col) || diag1.contains(row - col) || diag2.contains(row + col)) {
                continue;
            }

            board[row][col] = 'Q';
            cols.add(col);
            diag1.add(row - col);
            diag2.add(row + col);

            backtrack(row + 1, n, board, cols, diag1, diag2);

            board[row][col] = '.';
            cols.remove(col);
            diag1.remove(row - col);
            diag2.remove(row + col);
        }
    }

    // 4. 将二维字符棋盘拷贝为 List<String> 快照
    private List<String> construct(char[][] board) {
        List<String> snapshot = new ArrayList<>();
        for (char[] row : board) {
            snapshot.add(new String(row));
        }
        return snapshot;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n!)' },
        '（逐行递减列选择并叠加斜线剪枝，实际搜索远小于 n!）；空间 ',
        { strong: 'O(n²)' },
        '（复用 ',
        { code: 'char[n][n]' },
        ' 棋盘占 O(n²)，三个 ',
        { code: 'HashSet' },
        ' 与递归栈占 O(n)）。',
      ],
    },
    walkthrough: [
      [
        '每行必须且只能放一个皇后，按行号 ',
        { code: 'row' },
        ' 逐层递归就天然排除了同行冲突，只需要判断列和两条斜线。第 1 块先用 ',
        { code: "Arrays.fill(board[i], '.')" },
        ' 逐行填满空位，再建三个 ',
        { term: 'HashSet' },
        ' 实现 O(1) 冲突查询，免去每次落子时扫描整张棋盘。',
      ],
      [
        '第 3 块用两个坐标不变量区分斜线：同一条主对角线（左上到右下）每往右下走一格，行号和列号各加 1，差值 ',
        { red: 'row - col' },
        ' 恒定；同一条副对角线（右上到左下）行号加 1、列号减 1，和值 ',
        { red: 'row + col' },
        ' 恒定。用 ',
        { code: 'HashSet' },
        ' 直接存 ',
        { code: 'row - col' },
        ' 可以接纳负数；如果换用 ',
        { code: 'boolean[]' },
        ' 数组，则必须写成 ',
        { code: 'row - col + n - 1' },
        ' 防负下标越界。',
      ],
      [
        '落子时同步改了 4 处状态（棋盘格与三个集合），遵循 ',
        { term: '回溯三步' },
        '，递归返回后',
        { red: '必须把这 4 处状态全部撤销' },
        '，漏掉任意一个集合的 ',
        { code: 'remove' },
        ' 都会把后面的合法列误判成冲突。第 2、4 块在 ',
        { code: 'row == n' },
        ' 时通过 ',
        { code: 'new String(row)' },
        ' 给棋盘拍一份字符串快照，后续把 ',
        { code: "'Q'" },
        ' 改回 ',
        { code: "'.'" },
        ' 不会改动已经收集的解。',
      ],
    ],
    dataStructures: {
      relatedDs: 'map-set',
      methods: [
        {
          method: 'Set<Integer> cols / diag1 / diag2 = new HashSet<>()',
          structure: 'HashSet',
          action: 'O(1) 判定列与主副对角线（row - col / row + col）是否被占用',
          complexity: 'O(1)',
          tip: ['集合直接兼容负数 key，不用手动给 ', { code: 'row - col' }, ' 做数组下标偏移。'],
        },
        {
          method: "Arrays.fill(board[i], '.')",
          structure: 'Arrays',
          action: '将棋盘每一行批量初始化为空位字符',
          complexity: 'O(n)',
          tip: [{ code: 'Arrays.fill' }, ' 仅支持一维数组，需要按行循环调用。'],
        },
        {
          method: 'new String(row)',
          structure: 'String',
          action: '将单行 char[] 拷贝为不可变字符串',
          complexity: 'O(n)',
          tip: ['在 ', { code: 'construct' }, ' 中生成独立棋盘快照，隔离后续回溯修改。'],
        },
      ],
    },
  },
];
