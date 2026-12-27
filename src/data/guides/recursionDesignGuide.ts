import { GuideDocumentData } from '../../types';

export const RECURSION_DESIGN_GUIDE: GuideDocumentData = {
  key: 'recursion-design',
  badge: '通用专题 05 · RECURSION & DFS',
  title: '递归与回溯通用设计',
  subtitle: '覆盖二叉树、图论、回溯约 30 题 · 返回值怎么定 · 何时撤销状态 · 三类 DFS 差异',
  intro: [
    '二叉树（15 题）、图论（4 题）、回溯（8 题）加起来接近 Hot 100 的三分之一，写的时候都在纠结同样的三个问题：',
    { strong: '函数返回值设成 void 还是具体类型？要不要撤销状态？空值/越界放哪儿判？' },
    '这页把这三个设计决策一次说清。',
  ],
  agenda: [
    '决定函数签名：什么时候返回具体值，什么时候写 void 改外部结果',
    '什么时候必须“撤销状态”（回溯），什么时候绝不能撤销（图/网格遍历）',
    '三类 DFS（二叉树 / 图论 / 回溯）对比与边界检查位置',
  ],
  sections: [
    {
      id: 'rd-return',
      num: '01',
      title: '决策 ①：递归函数该返回 void，还是返回具体值？',
      block: {
        type: 'contrast',
        lead: ['写递归前先问一句：', { strong: '父节点需不需要靠子节点的计算结果来做决定？' }],
        columns: [
          {
            tag: '返回具体值（TreeNode / int / boolean）',
            title: '父节点依赖子树汇报（自底向上）',
            accent: 'blue',
            highlight: 'left = dfs(root.left); right = dfs(root.right);',
            sub: '代表：#236 LCA、#104 深度、#543 直径、#124 最大路径和、#79 单词搜索',
            note: ['先明确定义函数一句话语义（如“返回子树最大单边贡献”），再相信子调用能返回正确结果，只在当前层合并左右返回值。'],
          },
          {
            tag: '返回 void（维护外部 res / path）',
            title: '把信息从上往下带，走到终点收集（自顶向下）',
            accent: 'red',
            highlight: 'void dfs(nums, used, path)',
            sub: '代表：#46 全排列、#78 子集、#200 岛屿淹没、#199 右视图 DFS',
            note: ['走到叶子或满足条件时直接往成员变量 ', { code: 'res' }, ' 里写入快照，父节点不需要子树回传值。'],
          },
        ],
        rule: ['小技巧（#543 直径、#124 最大路径和）：', { strong: '返回值给父节点用（单边最大），顺手在函数体内用左右相加更新全局成员变量 ans。' }],
      },
    },
    {
      id: 'rd-undo',
      num: '02',
      title: '决策 ②：什么时候必须撤销状态，什么时候不能撤销？',
      block: {
        type: 'table',
        table: {
          headers: ['场景', '是否撤销状态', '原因', '代表题'],
          rows: [
            {
              highlight: true,
              cells: [
                { text: '回溯枚举路径（共享 path / used）', bold: true, accent: 'red' },
                { text: '必须撤销', bold: true, accent: 'red' },
                { text: '同一个元素还要出现在其他排列或组合分支里，不恢复会污染兄弟分支。' },
                { rich: [{ problem: 46 }, '、#78、#39、#51'] },
              ],
            },
            {
              highlight: true,
              cells: [
                { text: '网格找路径（单词搜索）', bold: true, accent: 'red' },
                { text: '必须撤销', bold: true, accent: 'red' },
                { text: '当前路径走不通退回后，别的起点/分支可能还需要经过这个格子。' },
                { text: '#79 单词搜索' },
              ],
            },
            {
              highlight: true,
              cells: [
                { text: '树上路径前缀和（共享 HashMap）', bold: true, accent: 'red' },
                { text: '必须撤销（频次 -1）', bold: true, accent: 'red' },
                { text: '左子树的前缀和只对左子树有效，切换到右子树前必须清掉。' },
                { text: '#437 路径总和 III' },
              ],
            },
            {
              cells: [
                { text: '图/网格连通块计数（泛洪）', bold: true, accent: 'blue' },
                { text: '绝不撤销', bold: true, accent: 'blue' },
                { text: '目标是把访问过的陆地永久淹没成水，防止外层循环重复统计同一座岛。' },
                { text: '#200 岛屿数量' },
              ],
            },
            {
              cells: [
                { text: '有向图 DFS 判环（三色标记）', bold: true, accent: 'blue' },
                { text: '改状态（1 → -1），不退回 0', bold: true, accent: 'blue' },
                { text: '把“正在路径中(1)”改为“已确认无环(-1)”起记忆化作用，退回 0 会重复搜索超时。' },
                { rich: [{ problem: 207 }] },
              ],
            },
          ],
        },
      },
    },
    {
      id: 'rd-three-dfs',
      num: '03',
      title: '决策 ③：边界检查放哪儿？三类 DFS 速查',
      block: {
        type: 'checklist',
        rules: [
          [
            { strong: '空节点 / 越界检查统一放在递归函数最开头（出口优先）：' },
            '比如 ',
            { code: 'if (root == null) return ...;' },
            ' 或 ',
            { code: 'if (r < 0 || r >= m || c < 0 || c >= n) return;' },
            '。放函数开头只写一次，比在每次调用左右子树/四方向前各写 4 遍 if 干净得多。',
          ],
          [
            { strong: '二叉树无环，不需要 visited：' },
            '父子单向指针不会回头，只需判 ',
            { code: 'root == null' },
            '。',
          ],
          [
            { strong: '图和网格有环，必须防回头：' },
            'DFS 用原地改值（#200/#79）或状态数组（#207）；BFS 必须在',
            { red: '入队时' },
            '立刻标记已访问。',
          ],
          [
            { strong: '回溯防重分两套：' },
            '顺序敏感（排列 ',
            { problem: 46 },
            '）从 0 扫配 ',
            { code: 'used[]' },
            '；顺序无关（组合/子集 #78/#39）传 ',
            { code: 'startIndex' },
            ' 只往后选。',
          ],
        ],
      },
    },
  ],
};
