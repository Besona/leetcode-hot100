import { GuideDocumentData } from '../types';

export const JAVA_HANDBOOK: GuideDocumentData = {
  key: 'java-handbook',
  badge: 'GLOBAL · JAVA CHEAT SHEET',
  title: 'Java 数据结构常用方法 & 写代码避坑手册',
  subtitle: 'Hot 100 高频容器 API 速查 · 栈 / 队列 / 堆 / 哈希 / 字符串 / 十大高频踩坑清单',
  intro: [
    '刷题时卡壳，一半是思路，另一半是 ',
    { strong: 'Java 容器方法记混或写错边界' },
    '。本页按 Hot 100 高频实战场景，集中整理所有特有数据结构的标准写法（尤其是 ',
    { term: 'ArrayDeque' },
    ' 一器三用、',
    { term: 'PriorityQueue' },
    ' 堆、哈希、数组互转）以及最容易在面试手撕时翻车的 ',
    { red: '10 个编码深坑' },
    '。',
  ],
  agenda: [
    '容器选型原则：不同场景一眼选对最干净、最快的 Java 实现类',
    '队列 / 栈 / 双端队列一统天下：ArrayDeque 三套 API 精准对照（绝不混用）',
    'HashMap / HashSet / PriorityQueue / 数组 / 字符串 / 图树链表高频 API 速查表',
    'Java 刷题十大高频写代码注意事项（含正反对比与防溢出模板）',
  ],
  sections: [
    {
      id: 'hb-select',
      num: '01',
      title: '容器选型铁律：先选对工具，代码少一半',
      block: {
        type: 'table',
        table: {
          headers: ['刷题需求', '首选 Java 写法', '为什么不用其他写法'],
          rows: [
            {
              highlight: true,
              cells: [
                { text: '栈（括号、单调栈、迭代 DFS）', bold: true },
                { text: 'Deque<Integer> st = new ArrayDeque<>()', code: true, accent: 'blue' },
                { rich: ['官方推荐替代 ', { code: 'Stack' }, '（继承 Vector 有 synchronized 锁开销且慢）。'] },
              ],
            },
            {
              highlight: true,
              cells: [
                { text: '普通队列（BFS 层序 / 拓扑排序）', bold: true },
                { text: 'Queue<Integer> q = new ArrayDeque<>()', code: true, accent: 'blue' },
                { rich: ['基于连续数组循环队列，缓存局部性远优于 ', { code: 'LinkedList' }, '（仅当需要存 ', { code: 'null' }, ' 时用 LinkedList）。'] },
              ],
            },
            {
              cells: [
                { text: '双端队列（单调队列 #239）', bold: true },
                { text: 'Deque<Integer> dq = new ArrayDeque<>()', code: true, accent: 'blue' },
                { text: '队首队尾均 O(1) 增删查，单调队列唯一标准容器。' },
              ],
            },
            {
              cells: [
                { text: 'Top K / 动态最值（堆）', bold: true },
                { text: 'PriorityQueue<Integer>', code: true, accent: 'blue' },
                { rich: ['默认', { strong: '小顶堆' }, '；大顶堆务必配 ', { term: '比较器防溢出' }, '。'] },
              ],
            },
            {
              cells: [
                { text: '仅判存在 / 去重', bold: true },
                { text: 'Set<T> set = new HashSet<>()', code: true, accent: 'blue' },
                { text: '比 HashMap 语义更清晰，不需要维护无意义 Value。' },
              ],
            },
            {
              cells: [
                { text: '小写字母 / ASCII 频次统计', bold: true },
                { text: 'int[26] 或 int[128]', code: true, accent: 'blue' },
                { text: '零装箱拆箱开销，比 HashMap<Character, Integer> 快一个量级且可直接 Arrays.equals。' },
              ],
            },
          ],
        },
      },
    },
    {
      id: 'hb-deque',
      num: '02',
      title: '核心重点：ArrayDeque 当栈 vs 队列 vs 单调双端队列',
      block: {
        type: 'table',
        table: {
          lead: [
            { term: 'ArrayDeque' },
            ' 一个人能干三份活，但 ',
            { red: '同一份代码里切忌混用两套方法名' },
            '（比如 ',
            { code: 'push' },
            ' 和 ',
            { code: 'offer' },
            ' 混写会搞反方向！），记住下面三张专享 API 表：',
          ],
          headers: ['扮演角色', '入（加元素）', '出（弹元素）', '看（不删除）', '典型代表题'],
          rows: [
            {
              highlight: true,
              cells: [
                { text: '当栈用（LIFO）', bold: true, accent: 'blue', nowrap: true },
                { text: 'push(x)', code: true, nowrap: true },
                { text: 'pop()', code: true, nowrap: true },
                { text: 'peek()', code: true, nowrap: true },
                { rich: [{ problem: 739 }, '、#20、#84、#394'] },
              ],
            },
            {
              cells: [
                { text: '当普通队列用（FIFO）', bold: true, accent: 'blue', nowrap: true },
                { text: 'offer(x)', code: true, nowrap: true },
                { text: 'poll()', code: true, nowrap: true },
                { text: 'peek()', code: true, nowrap: true },
                { rich: [{ problem: 207 }, '、#102、#994'] },
              ],
            },
            {
              highlight: true,
              cells: [
                { text: '当单调双端队列', bold: true, accent: 'red', nowrap: true },
                { text: 'offerLast(x)', code: true, nowrap: true },
                { text: 'pollFirst() / pollLast()', code: true, nowrap: true },
                { text: 'peekFirst() / peekLast()', code: true, nowrap: true },
                { rich: [{ problem: 239 }, '（队首出过期，队尾踢弱者）'] },
              ],
            },
          ],
          note: [
            { red: '避坑记忆：' },
            '带 ',
            { code: 'offer / poll / peek' },
            ' 的队列方法在空队列时返回 ',
            { code: 'null' },
            ' 不抛异常；而 ',
            { code: 'pop() / remove()' },
            ' 在空栈时会抛异常，因此调用前必须写 ',
            { code: 'while (!stack.isEmpty() && ...)' },
            '。另外 ArrayDeque ',
            { red: '不允许存入 null' },
            '！',
          ],
        },
      },
    },
    {
      id: 'hb-map-heap',
      num: '03',
      title: 'HashMap / HashSet / PriorityQueue 高频方法速查',
      block: {
        type: 'table',
        table: {
          headers: ['数据结构', '核心方法', '作用与复杂度', '高频实战写法 / 避坑'],
          rows: [
            {
              cells: [
                { text: 'HashMap', bold: true, accent: 'blue', nowrap: true },
                { text: 'getOrDefault(k, 0)', code: true, nowrap: true },
                { text: '取值防 null · O(1)', nowrap: true },
                { rich: ['频次统计标配：', { code: 'map.put(x, map.getOrDefault(x, 0) + 1)' }, '。'] },
              ],
            },
            {
              cells: [
                { text: 'HashMap', bold: true, accent: 'blue', nowrap: true },
                { text: 'computeIfAbsent(k, fn)', code: true, nowrap: true },
                { text: '无则建表有则取 · O(1)', nowrap: true },
                { rich: ['分组神技（', { problem: 49 }, '）：', { code: 'map.computeIfAbsent(k, x -> new ArrayList<>()).add(v)' }, '。'] },
              ],
            },
            {
              cells: [
                { text: 'HashMap', bold: true, accent: 'blue', nowrap: true },
                { text: 'keySet() / values() / entrySet()', code: true },
                { text: '遍历键/值/键值对 · O(n)' },
                { rich: ['注意 ', { code: 'map.values()' }, ' 返回 Collection，需 ', { code: 'new ArrayList<>(map.values())' }, ' 转 List。'] },
              ],
            },
            {
              cells: [
                { text: 'HashMap', bold: true, accent: 'blue', nowrap: true },
                { text: 'containsKey(k) / remove(k)', code: true },
                { text: '查键 / 删键 · O(1)' },
                { rich: [{ problem: 146 }, ' 淘汰尾节点时必须同步 ', { code: 'map.remove(last.key)' }, '。'] },
              ],
            },
            {
              cells: [
                { text: 'HashSet', bold: true, accent: 'blue', nowrap: true },
                { text: 'add(x) / contains(x) / remove(x)', code: true },
                { text: '判重 / 增删 · O(1)' },
                { rich: [{ code: 'set.add(x)' }, ' 返回 ', { code: 'false' }, ' 即表示重复，可一行判重加插入。'] },
              ],
            },
            {
              highlight: true,
              cells: [
                { text: 'PriorityQueue', bold: true, accent: 'red', nowrap: true },
                { text: 'offer(x) / poll() / peek()', code: true },
                { text: '入堆 O(log k) · 弹顶 O(log k) · 看顶 O(1)' },
                { rich: ['默认小顶堆；大顶堆写成 ', { code: '(a, b) -> Integer.compare(b, a)' }, '（', { problem: 347 }, '）。'] },
              ],
            },
          ],
        },
      },
    },
    {
      id: 'hb-arr-str',
      num: '04',
      title: '数组、字符串、List 与图/树/链表常用操作',
      block: {
        type: 'table',
        table: {
          headers: ['类型', '高频方法 / 写法', '实战用途与注意点'],
          rows: [
            {
              cells: [
                { text: 'Arrays 工具类', bold: true, accent: 'blue', nowrap: true },
                { text: 'Arrays.sort(arr, (a,b) -> Integer.compare(a[0], b[0]))', code: true },
                { rich: ['二维数组排序（', { problem: 56 }, '）；注意基本类型 ', { code: 'int[]' }, ' 不能传自定义比较器，只有对象数组 ', { code: 'int[][] / Integer[]' }, ' 可以。'] },
              ],
            },
            {
              cells: [
                { text: 'Arrays 工具类', bold: true, accent: 'blue', nowrap: true },
                { text: 'Arrays.fill(dp, val) / Arrays.equals(a, b)', code: true },
                { rich: ['DP 一维数组填初始值（', { problem: 322 }, '）；定长滑窗对比两个 ', { code: 'int[26]' }, '。'] },
              ],
            },
            {
              cells: [
                { text: 'List ↔ 数组', bold: true, accent: 'blue', nowrap: true },
                { text: 'list.toArray(new int[list.size()][])', code: true },
                { rich: [{ code: 'List<int[]>' }, ' 转 ', { code: 'int[][]' }, ' 唯一标准写法；', { code: 'Arrays.asList(a, b, c)' }, ' 返回定长 List（不可 add/remove）。'] },
              ],
            },
            {
              cells: [
                { text: 'List（回溯）', bold: true, accent: 'blue', nowrap: true },
                { text: 'res.add(new ArrayList<>(path)); path.remove(path.size() - 1);', code: true },
                { rich: ['收集必须深拷贝（', { term: '深拷贝收集' }, '），撤销删尾元素 O(1)。'] },
              ],
            },
            {
              cells: [
                { text: 'String / char[]', bold: true, accent: 'blue', nowrap: true },
                { text: 's.toCharArray() / new String(chars) / s.charAt(i)', code: true },
                { rich: ['字符串排序必先转 ', { code: 'char[]' }, '（', { problem: 49 }, '）；频繁拼接务必用 ', { code: 'StringBuilder' }, '，末尾回溯删字符用 ', { code: 'sb.deleteCharAt(sb.length() - 1)' }, '。'] },
              ],
            },
            {
              cells: [
                { text: '图邻接表', bold: true, accent: 'blue', nowrap: true },
                { text: 'List<List<Integer>> g = new ArrayList<>();', code: true },
                { rich: ['先循环 ', { code: 'n' }, ' 次 ', { code: 'g.add(new ArrayList<>())' }, ' 再加边，配合 ', { code: 'int[] indegree = new int[n]' }, ' 做拓扑排序（', { problem: 207 }, '）。'] },
              ],
            },
          ],
        },
      },
    },
    {
      id: 'hb-pitfalls',
      num: '05',
      title: 'Java 刷题十大高频写代码避坑清单',
      block: {
        type: 'checklist',
        lead: ['以下每一条都是 Hot 100 实战中真实踩过、面试手撕最容易丢分的细节，考前扫一遍直接省下 80% 调 Bug 时间：'],
        rules: [
          [
            { red: '① 包装类判等禁写 ==：' },
            '从 ',
            { code: 'HashMap / List / Stack' },
            ' 取出的两个 ',
            { code: 'Integer' },
            ' 比较，务必用 ',
            { code: '.equals()' },
            ' 或先拆成 ',
            { code: 'int' },
            '（超过 127 用 ',
            { code: '==' },
            ' 必返回 false，详见 ',
            { term: 'Integer判等坑' },
            '）。',
          ],
          [
            { red: '② 比较器慎写 a - b：' },
            '当元素取值到 ',
            { code: '±10⁹' },
            ' 或 ',
            { code: 'Integer.MIN_VALUE' },
            ' 时，',
            { code: 'a - b' },
            ' 会整数溢出变号；统一养成 ',
            { code: 'Integer.compare(a, b)' },
            '（大顶堆写 ',
            { code: 'Integer.compare(b, a)' },
            '）的习惯。',
          ],
          [
            { red: '③ 二分中点防溢出：' },
            '永远写 ',
            { code: 'int mid = left + (right - left) / 2' },
            '，并检查 ',
            { code: 'while (left <= right)' },
            ' 搭配 ',
            { code: 'mid ± 1' },
            '，避免死循环。',
          ],
          [
            { red: '④ 回溯收集结果忘深拷贝：' },
            '必须写 ',
            { code: 'res.add(new ArrayList<>(path))' },
            '，直接传 ',
            { code: 'path' },
            ' 会因为后续回溯清空而收获满屏空列表（',
            { problem: 46 },
            '）。',
          ],
          [
            { red: '⑤ DP 最小值初值别直接用 Integer.MAX_VALUE：' },
            { code: 'Integer.MAX_VALUE + 1' },
            ' 会直接溢出成最小负数！改用理论不可达上界（如 ',
            { code: 'amount + 1' },
            '）或 ',
            { code: 'Integer.MAX_VALUE / 2' },
            '（',
            { problem: 322 },
            '）。',
          ],
          [
            { red: '⑥ 滑动窗口 / 区间合并的边界收尾：' },
            '右指针循环是 ',
            { code: 'right < s.length()' },
            '（不是 ',
            { code: 'length - 1' },
            '，',
            { problem: 3 },
            '）；区间合并双变量暂存法循环结束后别忘补最后一次 ',
            { code: 'add' },
            '（',
            { problem: 56 },
            '）。',
          ],
          [
            { red: '⑦ 排序双指针去重切忌写进未命中分支：' },
            '三数之和（',
            { problem: 15 },
            '）中，去重只在 ',
            { strong: '固定数 i' },
            ' 和 ',
            { strong: '命中和 == 0 之后' },
            ' 做；若在 ',
            { code: 'sum < 0 / sum > 0' },
            ' 分支去重，会误杀 ',
            { code: '[0, 0, 0]' },
            ' 或 ',
            { code: '[-2, 1, 1]' },
            '！',
          ],
          [
            { red: '⑧ 矩阵边界收缩防单行/单列越界：' },
            '螺旋矩阵（',
            { problem: 54 },
            '）四条边每条循环内都要加 ',
            { code: 'res.size() < m * n' },
            '（或先检 ',
            { code: 'top <= bottom' },
            '），否则单行矩阵会倒着再扫一遍。',
          ],
          [
            { red: '⑨ 链表改指针先存 next，删头/搬节点上哨兵：' },
            '反转链表先 ',
            { code: 'ListNode next = cur.next' },
            ' 再掉头；LRU 双向链表节点必须同时存 ',
            { code: 'key' },
            ' 和 ',
            { code: 'value' },
            '，否则淘汰尾节点时删不掉 HashMap 里的条目（',
            { problem: 146 },
            '）。',
          ],
          [
            { red: '⑩ 前缀和 / 树路径和防 int 溢出 & 初始 (0, 1)：' },
            '路径节点值到 ',
            { code: '±10⁹' },
            ' 时前缀和必须开 ',
            { code: 'long' },
            '（如 #437）；统计子数组个数时先 ',
            { code: 'map.put(0, 1)' },
            ' 兜底从下标 0 开始的合法子数组，并坚持「先查后存」。',
          ],
        ],
        takeaway: [
          '面试交卷前 15 秒自检口诀：',
          { strong: '空输入 / 单元素 / 全相同 / 负数溢出 / 循环尾补结算' },
          '。',
        ],
      },
    },
  ],
};
