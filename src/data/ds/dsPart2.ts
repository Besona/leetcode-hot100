import { GuideDocumentData } from '../../types';

export const DS_PART_2: GuideDocumentData[] = [
  // 4. 堆（PriorityQueue）
  {
    key: 'ds-heap',
    dsId: 'heap',
    badge: '数据结构 04 · HEAP',
    title: '堆与优先队列（PriorityQueue）常用方法',
    subtitle: '小顶堆 vs 大顶堆 · 自定义比较器 · Top K 与对顶堆写法',
    intro: [
      '需要在数据动态变化时随时拿到最大值或最小值，或者只维护前 K 个最优元素时，就用 ',
      { code: 'PriorityQueue' },
      '。它默认是小顶堆，单次调整代价 O(log k)，查看堆顶 O(1)。',
    ],
    agenda: [
      'PriorityQueue 构造方式（默认小顶堆、大顶堆、按外部 Map 频次排序）',
      '常用 API 与迭代遍历坑点',
      'Top K 与对顶堆两套高频模板',
    ],
    sections: [
      {
        id: 'ds-heap-api',
        num: '01',
        title: '构造与核心方法速查',
        block: {
          type: 'table',
          table: {
            headers: ['写法', '作用与复杂度', '使用注意'],
            rows: [
              {
                cells: [
                  { text: 'new PriorityQueue<>()', code: true, accent: 'blue' },
                  { text: '默认小顶堆（堆顶最小）' },
                  { text: '元素需实现 Comparable（Integer、String 默认升序）。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: 'new PriorityQueue<>((a, b) -> Integer.compare(b, a))', code: true, accent: 'blue' },
                  { text: '大顶堆（堆顶最大）' },
                  { rich: ['用 ', { term: '比较器防溢出' }, '，不要写 ', { code: 'b - a' }, '。'] },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: 'new PriorityQueue<>((a, b) -> Integer.compare(map.get(a), map.get(b)))', code: true, accent: 'blue' },
                  { text: '按外部权重排小顶堆' },
                  { rich: ['如按频次求前 K 高（', { problem: 347 }, '）；权重在入堆后不能再修改，否则破坏堆序。'] },
                ],
              },
              {
                cells: [
                  { text: 'pq.offer(x) / pq.poll()', code: true, accent: 'blue' },
                  { text: '入堆 / 弹出堆顶 · O(log k)' },
                  { text: '空堆时 poll() 返回 null；不能存 null 元素。' },
                ],
              },
              {
                cells: [
                  { text: 'pq.peek() / pq.size()', code: true, accent: 'blue' },
                  { text: '看堆顶（不弹出）/ 查大小 · O(1)' },
                  { text: '先用 peek() 比较门槛，确认需要替换再 poll() + offer()。' },
                ],
              },
            ],
          },
        },
      },
      {
        id: 'ds-heap-patterns',
        num: '02',
        title: '两类常见堆用法',
        block: {
          type: 'contrast',
          lead: ['堆在 Hot 100 里基本就两种用法，方向记住就不会写反：'],
          columns: [
            {
              tag: 'Top K（#215 / #347）',
              title: '求前 K 大 → 容量 K 的小顶堆',
              accent: 'blue',
              highlight: '堆顶 = 前 K 里的最弱门槛',
              sub: '时间 O(n log k) · 空间 O(k)',
              note: ['新元素优于堆顶时，先 ', { code: 'poll()' }, ' 踢掉旧门槛再 ', { code: 'offer()' }, '；反之求前 K 小用大顶堆。'],
            },
            {
              tag: '数据流中位数（#295）',
              title: '左大顶堆 + 右小顶堆（对顶堆）',
              accent: 'red',
              highlight: '左堆顶 <= 右堆顶，数量差 <= 1',
              sub: '插入 O(log n) · 查中位数 O(1)',
              note: ['左半放较小的一半看最大值，右半放较大的一半看最小值，中位数直接由两个堆顶算出。'],
            },
          ],
          rule: ['注意：直接对 ', { code: 'PriorityQueue' }, ' 做 for-each 遍历输出的', { red: '不是有序序列' }, '，按优先级取值必须循环调用 ', { code: 'poll()' }, '。'],
        },
      },
    ],
  },

  // 5. 链表
  {
    key: 'ds-linked-list',
    dsId: 'linked-list',
    badge: '数据结构 05 · LINKED LIST',
    title: '链表常用结构与操作原语',
    subtitle: '头哑节点 · 反转三指针 · 快慢中点断链 · 手写双向链表双哨兵',
    intro: [
      '链表题不需要背现成 JDK 容器方法，核心是手写 ',
      { code: 'ListNode' },
      ' 指针操作。把下面 4 组高频原语练熟，Hot 100 的 14 道链表题基本都是它们的组合。',
    ],
    agenda: [
      '单链表哑节点（dummy）与尾插法',
      '三指针反转链表与快慢指针找中点/断链',
      '手写双向链表 Node 与头尾双哨兵摘插原语（LRU）',
    ],
    sections: [
      {
        id: 'ds-ll-primitives',
        num: '01',
        title: '单链表三组基础原语',
        block: {
          type: 'items',
          items: [
            {
              label: '头哑节点',
              title: 'ListNode dummy = new ListNode(0, head);',
              codeBadge: '消除头节点特判',
              notes: [
                ['头节点可能被删（#19）、被换（#24/#25）或需要新建结果链（#2/#21）时，统一挂在 ', { code: 'dummy' }, ' 后面，最后返回 ', { code: 'dummy.next' }, '。'],
              ],
            },
            {
              label: '原地反转',
              title: '暂存 next → 掉转指针 → 前移 prev/cur',
              codeBadge: '#206 / #25 / #234',
              notes: [
                ['固定四行：', { code: 'ListNode next = cur.next; cur.next = prev; prev = cur; cur = next;' }, '，循环结束后 ', { code: 'prev' }, ' 是新头节点。'],
              ],
            },
            {
              label: '快慢指针',
              title: 'while (fast != null && fast.next != null)',
              codeBadge: '判环 / 找中点 / 删倒数第 N',
              notes: [
                ['找左中点准备断链归并（#148）时，', { code: 'fast' }, ' 从 ', { code: 'head.next' }, ' 出发，退出后必须写 ', { code: 'slow.next = null' }, ' 斩断两半，否则两个节点会无限递归。'],
              ],
            },
          ],
        },
      },
      {
        id: 'ds-ll-double',
        num: '02',
        title: '双向链表 + 头尾双哨兵原语（LRU 标准写法）',
        block: {
          type: 'code',
          lead: ['需要 O(1) 摘除任意已知节点并挪到表头时（', { problem: 146 }, '），引入 ', { code: 'head' }, ' 和 ', { code: 'tail' }, ' 两个哨兵节点，', { code: 'remove' }, ' 和 ', { code: 'addToHead' }, ' 都不需要判空：'],
          title: 'DoublyLinkedList.java（双哨兵原语）',
          java: `class Node {
    int key, value; // 存 key 是为了淘汰 tail.prev 时能同步删 HashMap
    Node prev, next;
    Node(int key, int value) { this.key = key; this.value = value; }
}

// 初始化：head <-> tail，所有真实节点夹在中间
Node head = new Node(0, 0), tail = new Node(0, 0);
head.next = tail;
tail.prev = head;

// O(1) 摘除任意真实节点（无需判空）
void remove(Node node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
}

// O(1) 插入到表头（head 之后）
void addToHead(Node node) {
    Node first = head.next;
    node.prev = head;
    node.next = first;
    head.next = node;
    first.prev = node;
}`,
        },
      },
    ],
  },

  // 6. 树与图
  {
    key: 'ds-tree-graph',
    dsId: 'tree-graph',
    badge: '数据结构 06 · TREE & GRAPH',
    title: '二叉树与图常用建构写法',
    subtitle: '层序遍历锁 size · 邻接表与入度表初始化 · 网格四方向数组',
    intro: [
      '二叉树题直接使用题目给的 ',
      { code: 'TreeNode' },
      '，图论题则常需要自己从边列表建邻接表或遍历二维网格。这页把树与图最常用的脚手架写法单独列出来。',
    ],
    agenda: [
      '二叉树层序遍历（BFS）按层锁 size 写法',
      '有向图邻接表 List<List<Integer>> 与入度表构建',
      '二维网格四方向遍历与原地标记',
    ],
    sections: [
      {
        id: 'ds-tg-bfs',
        num: '01',
        title: '二叉树层序遍历模板（按层锁 size）',
        block: {
          type: 'code',
          lead: ['涉及按层收集（#102）或取每层最后一个（#199 右视图）时，关键是在内层循环前先用 ', { code: 'int size = q.size()' }, ' 锁住本层节点数：'],
          title: 'LevelOrder.java',
          java: `Queue<TreeNode> q = new ArrayDeque<>();
if (root != null) q.offer(root);

while (!q.isEmpty()) {
    int size = q.size(); // 必须先锁住当前层大小，下面入队会改变 q.size()
    List<Integer> level = new ArrayList<>();
    for (int i = 0; i < size; i++) {
        TreeNode node = q.poll();
        level.add(node.val);
        if (node.left != null) q.offer(node.left);
        if (node.right != null) q.offer(node.right);
    }
    res.add(level);
}`,
        },
      },
      {
        id: 'ds-tg-graph',
        num: '02',
        title: '有向图邻接表与入度数组构建（#207 课程表）',
        block: {
          type: 'code',
          lead: ['边数远小于 V² 时统一用 ', { term: '邻接表' }, '，注意先初始化 V 个空 List，再按依赖方向加边：'],
          title: 'AdjacencyList.java',
          java: `List<List<Integer>> graph = new ArrayList<>();
int[] indegree = new int[n];

for (int i = 0; i < n; i++) {
    graph.add(new ArrayList<>()); // 必写，否则后面 get(u) 越界
}
for (int[] edge : prerequisites) {
    int to = edge[0], from = edge[1]; // 学 to 前先学 from -> 边 from -> to
    graph.get(from).add(to);
    indegree[to]++;
}`,
        },
      },
      {
        id: 'ds-tg-grid',
        num: '03',
        title: '二维网格四方向遍历脚手架',
        block: {
          type: 'table',
          table: {
            headers: ['写法', '作用', '注意'],
            rows: [
              {
                cells: [
                  { text: 'int[][] dirs = {{1,0}, {-1,0}, {0,1}, {0,-1}};', code: true, accent: 'blue' },
                  { text: '上下左右四方向偏移' },
                  { text: '配新坐标 nr = r + d[0], nc = c + d[1]，判断 0 <= nr && nr < m && 0 <= nc && nc < n。' },
                ],
              },
              {
                cells: [
                  { text: 'Queue<int[]> q = new ArrayDeque<>(); q.offer(new int[]{r, c});', code: true, accent: 'blue' },
                  { text: '多源 BFS 存网格坐标（#994）' },
                  { rich: [{ red: '入队瞬间就标记已访问/已腐烂' }, '，不要等出队再标记，否则同格会被重复入队。'] },
                ],
              },
            ],
          },
        },
      },
    ],
  },
];
