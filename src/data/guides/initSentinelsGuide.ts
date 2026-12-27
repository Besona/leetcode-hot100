import { GuideDocumentData } from '../../types';

export const INIT_SENTINELS_GUIDE: GuideDocumentData = {
  key: 'init-sentinels',
  badge: '通用专题 04 · INIT & SENTINELS',
  title: '初始化与哨兵值技巧',
  subtitle: '用好虚拟边界和初值，少写一半 if 特判，顺手避开溢出和空指针',
  intro: [
    '很多边界 Bug 并不是主循环写错了，而是',
    { strong: '初始状态没铺好' },
    '：头节点为空怎么办？从下标 0 开始的子数组怎么算？空串怎么转移？求最小值初始化填什么不会溢出？这页把 Hot 100 里最常用的 6 种哨兵和初值设计汇总到一起。',
  ],
  agenda: [
    '链表：单哑节点 dummy vs 头尾双哨兵 head/tail',
    'DP：多开 1 位留给空状态（n + 1）+ 不可达上界（amount + 1）',
    '前缀和 map.put(0, 1) 与单调栈首尾补 0 / 栈底压 -1',
    '极值初始化：Long.MIN_VALUE 与首元素初始化',
  ],
  sections: [
    {
      id: 'is-table',
      num: '01',
      title: 'Hot 100 六大哨兵与初值模式总览',
      block: {
        type: 'table',
        table: {
          headers: ['场景', '哨兵 / 初值写法', '如果不加会遇到什么麻烦', '代表题'],
          rows: [
            {
              highlight: true,
              cells: [
                { text: '单链表改头节点', bold: true },
                { text: 'ListNode dummy = new ListNode(0, head);', code: true, accent: 'blue' },
                { text: '删掉的恰好是原头节点时没有前驱，必须单独写 if 分支。' },
                { text: '#19、#21、#24、#25、#2' },
              ],
            },
            {
              highlight: true,
              cells: [
                { text: '双向链表摘插', bold: true },
                { text: 'head.next = tail; tail.prev = head;', code: true, accent: 'blue' },
                { text: '插入第一个节点或删空链表时处处要判 prev/next == null。' },
                { rich: [{ problem: 146 }] },
              ],
            },
            {
              cells: [
                { text: '前缀和计数', bold: true },
                { text: 'map.put(0, 1);', code: true, accent: 'blue' },
                { text: '从下标 0 开始恰好和为 k 的子数组（sum - k == 0）查不到匹配。' },
                { text: '#560、#437' },
              ],
            },
            {
              highlight: true,
              cells: [
                { text: 'DP 求最小值不可达标记', bold: true },
                { text: 'Arrays.fill(dp, amount + 1); dp[0] = 0;', code: true, accent: 'red' },
                { text: '填 Integer.MAX_VALUE 在转移 +1 时溢出成最小负数。' },
                { rich: [{ problem: 322 }, '、#279'] },
              ],
            },
            {
              cells: [
                { text: '双串/背包 DP 空状态', bold: true },
                { text: 'new int[m + 1][n + 1] + 首行首列初始化', code: true, accent: 'blue' },
                { text: '字符串为空串时 i-1 / j-1 越界，需要大量空串特判。' },
                { rich: [{ problem: 72 }, '、#1143、#139'] },
              ],
            },
            {
              cells: [
                { text: '单调栈清空与左边界兜底', bold: true },
                { text: '#84 首尾各补 0；#32 栈底先压 -1', code: true, accent: 'blue' },
                { text: '遍历完栈里还剩柱子需要补第二段 while；栈空时算宽度缺左边界下标。' },
                { text: '#84、#32' },
              ],
            },
          ],
        },
      },
    },
    {
      id: 'is-extreme',
      num: '02',
      title: '最大值 / 最小值变量该怎么初始化？',
      block: {
        type: 'items',
        items: [
          {
            label: '数组全可能是负数',
            title: '用 nums[0] 初始化，别盲目写 max = 0',
            codeBadge: '#53 / #152',
            notes: [
              ['如果输入全为负数（如 ', { code: '[-3, -1, -2]' }, '），把 ', { code: 'maxSum' }, ' 初始化成 ', { code: '0' }, ' 会直接返回错答案 0。要么初始化为 ', { code: 'nums[0]' }, '，要么用 ', { code: 'Integer.MIN_VALUE' }, '。'],
            ],
          },
          {
            label: '节点值覆盖全部 int 范围',
            title: 'BST 验证上下界用 Long.MIN_VALUE / Long.MAX_VALUE',
            codeBadge: '#98 验证二叉搜索树',
            notes: [
              ['LeetCode 树节点值允许等于 ', { code: '-2³¹' }, '（即 ', { code: 'Integer.MIN_VALUE' }, '）。若用 ', { code: 'Integer.MIN_VALUE' }, ' 当初始下界，单节点树 ', { code: '[-2147483648]' }, ' 会直接判错。改用 ', { code: 'long' }, ' 边界或节点引用 ', { code: 'TreeNode prev = null' }, '。'],
            ],
          },
          {
            label: '区间合并暂存起点',
            title: '用排序后的第一个区间 intervals[0] 初始化 start / end',
            codeBadge: '#56 合并区间',
            notes: [
              ['直接从 ', { code: 'i = 1' }, ' 开始扫，避免虚设一个不存在的初始区间带来误合并。'],
            ],
          },
        ],
      },
    },
  ],
};
