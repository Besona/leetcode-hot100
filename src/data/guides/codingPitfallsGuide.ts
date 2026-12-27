import { GuideDocumentData } from '../../types';

export const CODING_PITFALLS_GUIDE: GuideDocumentData = {
  key: 'coding-pitfalls',
  badge: '通用专题 02 · CODING PITFALLS',
  title: 'Java 写代码避坑手册',
  subtitle: '与数据结构 API 拆分独立 · 专查 Java 类型、溢出、拷贝、集合修改等高频实现错误',
  intro: [
    '这页不讲算法思路，也不堆 API 文档，只收 Java 刷题时最容易导致 WA、TLE 或空指针的实现细节。写完代码提交前，顺着清单扫一遍基本能拦住绝大多数低级错。',
  ],
  agenda: [
    '类型与数值坑：包装类 ==、减法溢出、前缀和超 int、DP 初始值加一溢出',
    '集合与字符串坑：回溯漏深拷贝、List.remove(int) 删错、char[].toString()、循环拼串',
    '容器与遍历坑：ArrayDeque 混用方向、PriorityQueue 误用 for-each、边遍历边改集合',
  ],
  sections: [
    {
      id: 'cp-numeric',
      num: '01',
      title: '数值与类型判断（最隐蔽的 WA 来源）',
      block: {
        type: 'items',
        items: [
          {
            label: '包装类判等',
            title: 'Integer 比较用 .equals()，不要用 ==',
            codeBadge: 'Integer 缓存 [-128, 127]',
            notes: [
              ['Java 只缓存 -128 到 127 之间的 ', { code: 'Integer' }, ' 对象。超过这个范围，', { code: 'map.get(a) == map.get(b)' }, ' 比的是对象地址，哪怕数值一样也会返回 ', { code: 'false' }, '。'],
              ['正确做法：用 ', { code: 'Objects.equals(a, b)' }, ' / ', { code: 'a.equals(b)' }, '，或者先拆箱赋给 ', { code: 'int' }, ' 再用 ', { code: '==' }, '。'],
            ],
          },
          {
            label: '比较器溢出',
            title: 'Lambda 比较器写 Integer.compare(a, b)，慎写 a - b',
            codeBadge: 'Arrays.sort / PriorityQueue',
            notes: [
              ['当数字可能达到 ', { code: '-2×10⁹' }, ' 和 ', { code: '2×10⁹' }, ' 时，', { code: 'a - b' }, ' 会直接溢出变号，导致排序和堆结构完全错乱。'],
              ['升序/小顶堆写 ', { code: '(a, b) -> Integer.compare(a, b)' }, '，降序/大顶堆写 ', { code: '(a, b) -> Integer.compare(b, a)' }, '。'],
            ],
          },
          {
            label: '加法溢出',
            title: '二分中点、DP 无穷大、大数求和与 BST 上下界',
            codeBadge: '防 int 溢出四件套',
            notes: [
              ['二分中点：写 ', { code: 'left + (right - left) / 2' }, '，不写 ', { code: '(left + right) / 2' }, '。'],
              ['DP 求最小初值：用理论不可达上界（如 ', { code: 'amount + 1' }, '，', { problem: 322 }, '），不直接填 ', { code: 'Integer.MAX_VALUE' }, '（加 1 会溢出变最小负数）。'],
              ['树路径和（#437）与验证 BST 边界（#98）：节点值可达 ±2³¹-1，累加和和上下界直接开 ', { code: 'long' }, '（', { code: 'Long.MIN_VALUE / Long.MAX_VALUE' }, '）。'],
            ],
          },
        ],
      },
    },
    {
      id: 'cp-collection',
      num: '02',
      title: '集合、数组与字符串的常见写法错',
      block: {
        type: 'items',
        items: [
          {
            label: '回溯快照',
            title: '收集路径必须 new ArrayList<>(path)',
            codeBadge: '#46 / #78 / #39',
            notes: [
              [{ code: 'path' }, ' 在整棵递归树里是同一个对象。直接 ', { code: 'res.add(path)' }, ' 存的是引用，递归撤销完之后结果集里全是空列表 ', { code: '[]' }, '。'],
            ],
          },
          {
            label: 'List 删除重载',
            title: 'List<Integer> 删除末尾传下标 path.size() - 1',
            codeBadge: 'remove(int) vs remove(Object)',
            notes: [
              ['对 ', { code: 'List<Integer>' }, ' 调用 ', { code: 'remove(x)' }, ' 时，如果 ', { code: 'x' }, ' 是 ', { code: 'int' }, '，Java 会把它当成', { red: '下标' }, '去删，而不是删值为 ', { code: 'x' }, ' 的元素。回溯撤销固定写 ', { code: 'path.remove(path.size() - 1)' }, '。'],
            ],
          },
          {
            label: '字符数组转串',
            title: '用 new String(chars)，不能用 chars.toString()',
            codeBadge: '#49 字母异位词分组',
            notes: [
              ['Java 数组没有重写 ', { code: 'toString()' }, '，直接调会返回类似 ', { code: '[C@4e25154f' }, ' 的地址字符串，所有异位词的 Key 都不一样。'],
            ],
          },
          {
            label: '循环拼字符串',
            title: '循环里拼字符串用 StringBuilder，别用 s += c',
            codeBadge: '防 O(n²) 隐蔽超时',
            notes: [
              ['String 不可变，循环里做 ', { code: 's = s + c' }, ' 每次都会复制整段旧串，n 次拼接退化成 O(n²)。改用 ', { code: 'StringBuilder.append()' }, '，回溯撤尾用 ', { code: 'sb.deleteCharAt(sb.length() - 1)' }, '。'],
            ],
          },
          {
            label: 'Arrays.asList 限制',
            title: 'Arrays.asList(...) 返回定长列表，不能 add/remove',
            codeBadge: 'UnsupportedOperationException',
            notes: [
              ['直接放进答案可以（如 ', { problem: 15 }, '），但如果后续还要往里追加元素，要包一层 ', { code: 'new ArrayList<>(Arrays.asList(...))' }, '。'],
            ],
          },
        ],
      },
    },
    {
      id: 'cp-container',
      num: '03',
      title: '容器行为与隐蔽性能坑',
      block: {
        type: 'checklist',
        rules: [
          [
            { strong: 'ArrayDeque 不能存 null，且栈/队列方法别混写：' },
            '当栈只用 ',
            { code: 'push / pop / peek' },
            '，当普通队列只用 ',
            { code: 'offer / poll / peek' },
            '；需要存 ',
            { code: 'null' },
            '（如 #101 层序检验空节点）换 ',
            { code: 'LinkedList' },
            '。',
          ],
          [
            { strong: 'PriorityQueue 用 for-each 遍历不是有序的：' },
            '增强 for 按底层堆数组顺序输出，按大小依次取出必须循环调用 ',
            { code: 'poll()' },
            '。',
          ],
          [
            { strong: '去重后遍历 Set/keySet，不要遍历原数组：' },
            '#128 最长连续序列遍历 ',
            { code: 'for (int x : set)' },
            '，',
            { problem: 347 },
            ' 遍历 ',
            { code: 'for (int num : map.keySet())' },
            '；遍历原数组遇到大量重复数会导致重复入堆或退化超时。',
          ],
          [
            { strong: '循环外补最后一次结算：' },
            '双变量暂存法写区间合并（',
            { problem: 56 },
            '）时，循环里只在遇到断开区间才入列，退出循环后别忘补一句 ',
            { code: 'mergeList.add(new int[]{start, end})' },
            '。',
          ],
          [
            { strong: '交卷前 10 秒查 4 个极端输入：' },
            '空数组/空串（',
            { code: 'n == 0' },
            '）、单元素（',
            { code: 'n == 1' },
            '）、全相同元素（如 ',
            { code: '[0,0,0]' },
            '）、含负数或 0（乘积、前缀和）。',
          ],
        ],
        takeaway: [
          '如果是 ',
          { code: '< / <= / +1 / -1' },
          ' 拿不准，直接查 ',
          { guide: 'boundary-rules', label: '边界条件与 <= 等号专项' },
          '。',
        ],
      },
    },
  ],
};
