import { GuideDocumentData } from '../../types';

export const DS_PART_1: GuideDocumentData[] = [
  // 1. 数组 · Arrays · String
  {
    key: 'ds-array-string',
    dsId: 'array-string',
    badge: '数据结构 01 · ARRAY & STRING',
    title: '数组、Arrays、List 与 String 常用方法',
    subtitle: '排序与填充 · 数组与集合互转 · String / char[] / StringBuilder 实战速查',
    intro: [
      'Hot 100 里绝大多数题目输入都是数组或字符串。这页单独把 ',
      { code: 'Arrays' },
      '、',
      { code: 'List' },
      '、',
      { code: 'String / StringBuilder' },
      ' 和定长频次数组的常用写法拆开整理，方便写代码时直接对照。',
    ],
    agenda: [
      'Arrays 静态工具方法（排序、自定义比较器、批量填充、数组判等）',
      'List 与数组互转（List<int[]> 转 int[][]、回溯深拷贝、删尾元素）',
      'String / char[] / StringBuilder 常用操作与 int[26]/int[128] 频次计数',
    ],
    sections: [
      {
        id: 'ds-arr-arrays',
        num: '01',
        title: 'Arrays 工具类常用方法',
        block: {
          type: 'table',
          table: {
            headers: ['写法', '作用与复杂度', '使用注意'],
            rows: [
              {
                cells: [
                  { text: 'Arrays.sort(nums)', code: true, accent: 'blue' },
                  { text: '升序排序 · O(n log n)' },
                  { rich: ['基本类型 ', { code: 'int[] / char[]' }, ' 只能默认升序，不能直接传 Comparator。'] },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: 'Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]))', code: true, accent: 'blue' },
                  { text: '自定义排序 · O(n log n)' },
                  { rich: [{ code: 'int[][]' }, ' 或 ', { code: 'Integer[]' }, ' 可以传 Lambda；用 ', { term: '比较器防溢出' }, ' 替代 ', { code: 'a[0] - b[0]' }, '（', { problem: 56 }, '）。'] },
                ],
              },
              {
                cells: [
                  { text: 'Arrays.fill(dp, val)', code: true, accent: 'blue' },
                  { text: '一维数组批量赋初值 · O(n)' },
                  { rich: ['注意只适用于一维数组；二维数组要逐行 ', { code: 'for (int[] row : dp) Arrays.fill(row, val)' }, '。'] },
                ],
              },
              {
                cells: [
                  { text: 'Arrays.equals(cnt1, cnt2)', code: true, accent: 'blue' },
                  { text: '按元素比较两数组是否相等 · O(n)' },
                  { rich: ['不要直接写 ', { code: 'cnt1 == cnt2' }, '（那是比地址）；定长滑窗比对 ', { code: 'int[26]' }, ' 很顺手（#438）。'] },
                ],
              },
              {
                cells: [
                  { text: 'Arrays.copyOf(arr, newLen)', code: true, accent: 'blue' },
                  { text: '拷贝或扩容数组 · O(n)' },
                  { text: '截取区间用 Arrays.copyOfRange(arr, from, to)，区间是左闭右开 [from, to)。' },
                ],
              },
            ],
          },
        },
      },
      {
        id: 'ds-arr-list',
        num: '02',
        title: 'ArrayList 常用操作与数组互转',
        block: {
          type: 'table',
          table: {
            headers: ['写法', '作用与复杂度', '使用注意'],
            rows: [
              {
                highlight: true,
                cells: [
                  { text: 'list.toArray(new int[list.size()][])', code: true, accent: 'blue' },
                  { text: 'List<int[]> 转 int[][] · O(n)' },
                  { rich: ['结果行数未知时先用 ', { code: 'List<int[]>' }, ' 存，返回前再转二维数组（', { problem: 56 }, '）。'] },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: 'res.add(new ArrayList<>(path))', code: true, accent: 'red' },
                  { text: '深拷贝当前路径 · O(n)' },
                  { rich: ['回溯收集答案必写（', { problem: 46 }, '），直接 ', { code: 'res.add(path)' }, ' 会存进同一个引用。'] },
                ],
              },
              {
                cells: [
                  { text: 'path.remove(path.size() - 1)', code: true, accent: 'blue' },
                  { text: '删除末尾元素 · O(1)' },
                  { rich: ['切忌传值 ', { code: 'path.remove(num)' }, '——对 ', { code: 'List<Integer>' }, ' 传 ', { code: 'int' }, ' 会按“下标”删除。'] },
                ],
              },
              {
                cells: [
                  { text: 'Arrays.asList(a, b, c)', code: true, accent: 'blue' },
                  { text: '快速建定长 List · O(1)' },
                  { rich: ['适合三数之和直接装入答案（', { problem: 15 }, '）；返回的 List 不能再 ', { code: 'add / remove' }, '。'] },
                ],
              },
            ],
          },
        },
      },
      {
        id: 'ds-arr-string',
        num: '03',
        title: 'String、char[]、StringBuilder 与频次数组',
        block: {
          type: 'table',
          table: {
            headers: ['写法', '作用', '典型场景'],
            rows: [
              {
                cells: [
                  { text: 's.charAt(i) / s.length()', code: true, accent: 'blue' },
                  { text: '按下标读字符 / 获取长度' },
                  { rich: ['数组用 ', { code: 'arr.length' }, '（属性），字符串用 ', { code: 's.length()' }, '（方法），集合用 ', { code: 'list.size()' }, '。'] },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: 'char[] ch = s.toCharArray(); Arrays.sort(ch); new String(ch)', code: true, accent: 'blue' },
                  { text: '字符串排序并转回 String' },
                  { rich: ['严禁写 ', { code: 'ch.toString()' }, '（会打印内存地址），必须用 ', { code: 'new String(ch)' }, '（', { problem: 49 }, '）。'] },
                ],
              },
              {
                cells: [
                  { text: 'sb.append(c) / sb.deleteCharAt(sb.length() - 1) / sb.reverse()', code: true, accent: 'blue' },
                  { text: '可变字符串拼接、撤销末尾、翻转' },
                  { text: '循环里拼字符串必须用 StringBuilder，不能在循环里写 s += c（O(n²)）。' },
                ],
              },
              {
                cells: [
                  { text: 's.substring(left, right)', code: true, accent: 'blue' },
                  { text: '截取子串 [left, right)' },
                  { text: '左闭右开；包含 right 位置本身要传 right + 1。' },
                ],
              },
              {
                cells: [
                  { text: 'int[] cnt = new int[26]; cnt[c - \'a\']++;', code: true, accent: 'blue' },
                  { text: '小写字母频次统计' },
                  { text: '含大小写/符号时换 int[128] 直接用字符 ASCII 下标 cnt[c]，比 HashMap 快很多。' },
                ],
              },
            ],
          },
        },
      },
    ],
  },

  // 2. HashMap & HashSet
  {
    key: 'ds-map-set',
    dsId: 'map-set',
    badge: '数据结构 02 · MAP & SET',
    title: 'HashMap 与 HashSet 常用方法',
    subtitle: '查存在 · 计频次 · 分组聚合 · 遍历视图与判等注意',
    intro: [
      '哈希容器主要解决两类事：',
      { strong: '只关心“在不在 / 去重”用 HashSet' },
      '，',
      { strong: '需要把 key 映射到下标、频次、节点或分组列表时用 HashMap' },
      '。',
    ],
    agenda: [
      'HashMap 增删改查、计数与分组常用方法',
      'HashMap 三种遍历方式（keySet / values / entrySet）怎么选',
      'HashSet 常用方法与 add() 返回值用法',
    ],
    sections: [
      {
        id: 'ds-ms-map',
        num: '01',
        title: 'HashMap 核心方法速查',
        block: {
          type: 'table',
          table: {
            headers: ['方法', '作用与复杂度', '常用场景与写法'],
            rows: [
              {
                cells: [
                  { text: 'map.put(k, v) / map.get(k)', code: true, accent: 'blue' },
                  { text: '写入或覆盖 / 取值 · O(1)' },
                  { rich: ['key 不存在时 ', { code: 'get(k)' }, ' 返回 ', { code: 'null' }, '，拆箱给 ', { code: 'int' }, ' 会抛空指针。'] },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: 'map.getOrDefault(k, 0)', code: true, accent: 'blue' },
                  { text: '安全取值防 null · O(1)' },
                  { rich: ['频次统计标配：', { code: 'map.put(x, map.getOrDefault(x, 0) + 1)' }, '（', { problem: 347 }, '、#560）。'] },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: 'map.computeIfAbsent(k, x -> new ArrayList<>())', code: true, accent: 'blue' },
                  { text: '无则建默认值并存入，返回 value · O(1)' },
                  { rich: ['分组聚合一行搞定：后面直接接 ', { code: '.add(s)' }, '（', { problem: 49 }, '）。'] },
                ],
              },
              {
                cells: [
                  { text: 'map.containsKey(k) / map.remove(k)', code: true, accent: 'blue' },
                  { text: '判键存在 / 删除键值对 · O(1)' },
                  { rich: ['LRU 淘汰尾节点时必须同步 ', { code: 'map.remove(oldest.key)' }, '（', { problem: 146 }, '）。'] },
                ],
              },
              {
                cells: [
                  { text: 'map.size() / map.isEmpty()', code: true, accent: 'blue' },
                  { text: '获取当前键数量 · O(1)' },
                  { text: '判断缓存容量超限或窗口内不同字符种数。' },
                ],
              },
            ],
          },
        },
      },
      {
        id: 'ds-ms-iter',
        num: '02',
        title: 'HashMap 三种遍历方式',
        block: {
          type: 'items',
          items: [
            {
              label: '只要键',
              title: 'for (int k : map.keySet())',
              codeBadge: '去重遍历全部 key',
              notes: [
                ['#347 前 K 个高频元素里用 ', { code: 'map.keySet()' }, ' 遍历所有不重复数字，配合 ', { code: 'map.get(k)' }, ' 取频次。'],
              ],
            },
            {
              label: '只要值',
              title: 'new ArrayList<>(map.values())',
              codeBadge: '提取全部分组',
              notes: [
                [{ code: 'map.values()' }, ' 返回的是 ', { code: 'Collection' }, ' 视图，不是 ', { code: 'List' }, '，返回给题目时需要包一层 ', { code: 'new ArrayList<>(...)' }, '（', { problem: 49 }, '）。'],
              ],
            },
            {
              label: '键值同时用',
              title: 'for (Map.Entry<K, V> e : map.entrySet())',
              codeBadge: 'e.getKey() / e.getValue()',
              notes: [
                ['一次拿到 key 和 value，少做一次哈希查表。'],
              ],
            },
          ],
          callout: {
            kind: 'warning',
            text: ['从 Map 取出的两个 ', { code: 'Integer' }, ' 比较相等时用 ', { code: '.equals()' }, '，不要用 ', { code: '==' }, '（见 ', { guide: 'coding-pitfalls', label: '写代码避坑手册' }, '）。'],
          },
        },
      },
      {
        id: 'ds-ms-set',
        num: '03',
        title: 'HashSet 核心方法速查',
        block: {
          type: 'table',
          table: {
            headers: ['方法', '作用与复杂度', '使用注意'],
            rows: [
              {
                cells: [
                  { text: 'set.add(x)', code: true, accent: 'blue' },
                  { text: '添加元素 · O(1)' },
                  { rich: ['返回 ', { code: 'boolean' }, '：已存在时返回 ', { code: 'false' }, '，可用于一行判重加写入。'] },
                ],
              },
              {
                cells: [
                  { text: 'set.contains(x) / set.remove(x)', code: true, accent: 'blue' },
                  { text: '判存在 / 删除 · O(1)' },
                  { rich: ['滑动窗口判重与左缩移出字符（', { problem: 3 }, '）；最长连续序列判起点 ', { code: '!set.contains(x - 1)' }, '（#128）。'] },
                ],
              },
            ],
          },
        },
      },
    ],
  },

  // 3. 栈与队列（ArrayDeque）
  {
    key: 'ds-stack-queue',
    dsId: 'stack-queue',
    badge: '数据结构 03 · STACK & QUEUE',
    title: '栈、队列与双端队列（ArrayDeque 专篇）',
    subtitle: '一套实现类应付三种角色 · 三组 API 严格分开不混用',
    intro: [
      'Java 里写栈、BFS 队列、单调双端队列，都可以统一用 ',
      { code: 'ArrayDeque' },
      '。它本身比老旧的 ',
      { code: 'Stack' },
      '（带同步锁）快，也比 ',
      { code: 'LinkedList' },
      ' 省节点对象开销。唯一要注意的是：',
      { red: '选定角色后只用对应的那一组方法，不要混写' },
      '。',
    ],
    agenda: [
      '为什么统一用 ArrayDeque（以及何时改用 LinkedList）',
      '当栈用：push / pop / peek（括号、解码、单调栈）',
      '当普通队列用：offer / poll / peek（层序 BFS、拓扑排序）',
      '当单调双端队列用：offerLast / peekFirst / pollFirst / peekLast / pollLast',
    ],
    sections: [
      {
        id: 'ds-sq-compare',
        num: '01',
        title: '三种角色 API 对照总表',
        block: {
          type: 'table',
          table: {
            headers: ['角色', '声明方式', '入', '出', '看（不删）', '代表题'],
            rows: [
              {
                highlight: true,
                cells: [
                  { text: '栈（LIFO）', bold: true, accent: 'blue', nowrap: true },
                  { text: 'Deque<Integer> st = new ArrayDeque<>()', code: true },
                  { text: 'push(x)', code: true, nowrap: true },
                  { text: 'pop()', code: true, nowrap: true },
                  { text: 'peek()', code: true, nowrap: true },
                  { rich: [{ problem: 739 }, '、#20、#84'] },
                ],
              },
              {
                cells: [
                  { text: '普通队列（FIFO）', bold: true, accent: 'blue', nowrap: true },
                  { text: 'Queue<Integer> q = new ArrayDeque<>()', code: true },
                  { text: 'offer(x)', code: true, nowrap: true },
                  { text: 'poll()', code: true, nowrap: true },
                  { text: 'peek()', code: true, nowrap: true },
                  { rich: [{ problem: 207 }, '、#102、#994'] },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '单调双端队列', bold: true, accent: 'red', nowrap: true },
                  { text: 'Deque<Integer> dq = new ArrayDeque<>()', code: true },
                  { text: 'offerLast(x)', code: true, nowrap: true },
                  { text: 'pollFirst() / pollLast()', code: true },
                  { text: 'peekFirst() / peekLast()', code: true },
                  { rich: [{ problem: 239 }] },
                ],
              },
            ],
            note: [
              { red: '切勿混用：' },
              { code: 'push(x)' },
              ' 本质是 ',
              { code: 'addFirst(x)' },
              '（从头部进），而 ',
              { code: 'offer(x)' },
              ' 本质是 ',
              { code: 'offerLast(x)' },
              '（从尾部进）。在同一份代码里混写 ',
              { code: 'push' },
              ' 和 ',
              { code: 'offer' },
              ' 会把进出方向彻底搞乱。',
            ],
          },
        },
      },
      {
        id: 'ds-sq-null',
        num: '02',
        title: '空容器行为与 null 限制',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: 'ArrayDeque 不能存 null：' }, '如果某道 BFS 题（比如 #101 对称二叉树迭代版）需要往队列里塞 ', { code: 'null' }, ' 节点，改用 ', { code: 'Queue<TreeNode> q = new LinkedList<>()' }, '。'],
            [{ strong: 'poll/peek 返 null，pop/remove 抛异常：' }, '无论用哪组方法，取元素前都先判 ', { code: '!dq.isEmpty()' }, '。'],
            [{ strong: '单调栈与单调队列几乎都存下标：' }, '下标既可以通过 ', { code: 'nums[idx]' }, ' 查数值，又能直接算天数差/宽度或判断滑出窗口。'],
          ],
        },
      },
    ],
  },
];
