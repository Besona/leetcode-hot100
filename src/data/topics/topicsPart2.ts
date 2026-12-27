import { GuideDocumentData } from '../../types';

export const TOPICS_PART_2: GuideDocumentData[] = [
  // 7. 链表
  {
    key: 'topic-7',
    topicId: 7,
    repProblemId: 146,
    badge: '专题 07 · 链表',
    title: '链表通用思维',
    subtitle: '哑节点 · 快慢指针 · 三指针反转 · 双向链表配哈希',
    intro: [
      'Hot 100 的 14 道链表题，拆到底层基本都是 4 个动作的组合：挂哑节点、快慢指针、反转链表、指针合并或双向链表摘插。写前画 3 个节点确认指针修改顺序，能省掉大部分空指针排查。',
    ],
    agenda: [
      '链表四组常用动作',
      '14 道链表题按动作族分组',
      '判空、断链与 LRU 的细节注意',
    ],
    sections: [
      {
        id: 't7-formula',
        num: '01',
        title: '链表四组基础动作',
        block: {
          type: 'formula',
          parts: [
            { text: '哑节点', sub: '消除头节点特判', accent: 'blue' },
            { text: '快慢指针', sub: '中点 / 倒数第 N / 环' },
            { text: '三指针反转', sub: '先存 next 再改向', accent: 'red' },
            { text: '哈希 + 双链', sub: 'O(1) 查节点与摘插' },
          ],
          bullets: [
            ['头节点可能变动或需要新建结果链表时，先建 ', { term: '哨兵节点' }, ' ', { code: 'dummy' }, '，最后返回 ', { code: 'dummy.next' }, '。'],
            ['常用指针原语代码见 ', { ds: 'linked-list', label: '链表操作原语页' }, '。'],
          ],
        },
      },
      {
        id: 't7-table',
        num: '02',
        title: 'Hot 100 链表 14 题分组',
        block: {
          type: 'table',
          table: {
            headers: ['分组', '包含题目', '通用思路'],
            rows: [
              {
                cells: [
                  { text: '快慢指针 / 环 / 相交', bold: true, accent: 'blue' },
                  { text: '#160、#141、#142、#19、#234' },
                  { rich: ['快 2 慢 1 找中点或判环（', { term: 'Floyd判圈' }, '）；#160 走完本链切去对方链表对齐总步数。'] },
                ],
              },
              {
                cells: [
                  { text: '反转与局部交换', bold: true, accent: 'blue' },
                  { text: '#206、#24、#25' },
                  { text: '先存 next 再改指向；分组反转留住前驱尾和下一组头便于接回。' },
                ],
              },
              {
                cells: [
                  { text: '合并、相加与排序', bold: true, accent: 'blue' },
                  { text: '#21、#23、#2、#148' },
                  { text: '哑节点尾插；#148 快慢找中点断链后归并排序；#23 用小顶堆或分治合并 K 路。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '哈希联动与设计', bold: true, accent: 'red' },
                  { rich: ['#138 随机链表复制、', { problem: 146 }] },
                  { rich: ['HashMap 负责 O(1) 定位节点；LRU 搭配 ', { term: '双向链表' }, ' 与头尾双哨兵做到 O(1) 移头和删尾。'] },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't7-pitfalls',
        num: '03',
        title: '写代码注意',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '快指针判空写两层：' }, { code: 'while (fast != null && fast.next != null)' }, '，顺序不能倒。'],
            [{ strong: '#148 归并找中点要断链：' }, 'fast 从 ', { code: 'head.next' }, ' 出发找到左中点后，务必 ', { code: 'slow.next = null' }, '，否则两节点死循环。'],
            [{ strong: '#146 节点必须存 key：' }, '淘汰 ', { code: 'tail.prev' }, ' 时要同步调用 ', { code: 'map.remove(oldest.key)' }, '。'],
          ],
        },
      },
    ],
  },

  // 8. 二叉树
  {
    key: 'topic-8',
    topicId: 8,
    repProblemId: 236,
    badge: '专题 08 · 二叉树',
    title: '二叉树通用思维',
    subtitle: '按依赖方向选前/中/后/层序 · 明确单层递归语义',
    intro: [
      '二叉树有 15 道题。写树递归时不要试图在脑子里把整棵树展开，先想清站在单个节点上“需要向子树要什么、给父节点返回什么”（详细设计方法见 ',
      { guide: 'recursion-design', label: '递归与回溯通用设计' },
      '）。',
    ],
    agenda: [
      '前序、中序、后序、层序各自适用什么题',
      '15 道二叉树题的四类归组',
      'BST 边界和树上前缀和的常见错点',
    ],
    sections: [
      {
        id: 't8-order',
        num: '01',
        title: '四种遍历顺序怎么选',
        block: {
          type: 'items',
          items: [
            {
              label: '后序（左→右→根）',
              title: '父节点依赖子树计算结果时用后序',
              codeBadge: '自底向上汇总',
              notes: [
                ['先拿 ', { code: 'left' }, ' 和 ', { code: 'right' }, ' 的返回值，再在当前节点决策或更新全局答案。'],
                ['代表：', { problem: 236 }, '、#104 最大深度、#543 直径、#124 最大路径和。'],
              ],
            },
            {
              label: '中序（左→根→右）',
              title: '二叉搜索树（BST）题优先想中序有序',
              codeBadge: 'BST 升序',
              notes: [
                ['BST 中序遍历严格递增，对应 #98 验证 BST、#230 第 K 小元素、#108 有序数组转 BST。'],
              ],
            },
            {
              label: '前序（根→左→右）',
              title: '自顶向下传状态、建树或改结构',
              codeBadge: '自顶向下',
              notes: [
                ['代表：#105 前中序建树、#114 展链表、#226 翻转、#437 路径总和 III。'],
              ],
            },
            {
              label: '层序（BFS 队列）',
              title: '按层收集或找每层边界',
              codeBadge: 'int size = q.size()',
              notes: [
                ['代表：#102 层序遍历、#199 右视图（每层末元素）；代码模板见 ', { ds: 'tree-graph', label: '树与图速查' }, '。'],
              ],
            },
          ],
        },
      },
      {
        id: 't8-table',
        num: '02',
        title: 'Hot 100 二叉树 15 题分组',
        block: {
          type: 'table',
          table: {
            headers: ['分组', '题目', '要点'],
            rows: [
              {
                highlight: true,
                cells: [
                  { text: '后序自底汇总', bold: true, accent: 'blue' },
                  { rich: [{ problem: 236 }, '、#104、#543、#124'] },
                  { text: '#543 和 #124 区分“向上返回的单边贡献”和“左右合并更新全局答案”。' },
                ],
              },
              {
                cells: [
                  { text: 'BST 有序性质', bold: true, accent: 'blue' },
                  { text: '#98、#230、#108' },
                  { text: '#98 上下界用 Long.MIN_VALUE / Long.MAX_VALUE 避免节点值为 int 极值时误判。' },
                ],
              },
              {
                cells: [
                  { text: '基础遍历与对称', bold: true, accent: 'blue' },
                  { text: '#94、#102、#199、#101、#226' },
                  { text: '层序遍历每轮先锁定 size 再循环 poll。' },
                ],
              },
              {
                cells: [
                  { text: '构造、展开与路径和', bold: true, accent: 'blue' },
                  { text: '#105、#114、#437' },
                  { text: '#105 用 HashMap 存中序下标 O(1) 切左右；#437 用树上前缀和并在离开节点前减 1。' },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't8-pitfalls',
        num: '03',
        title: '写代码注意',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '#98 不能只比左右直接子节点：' }, '整棵左子树所有节点都要小于根，必须传全局上下界 ', { code: '(min, max)' }, ' 或按中序比前驱。'],
            [{ strong: '#124 负路径贡献直接置 0：' }, '子树最大单边和小于 0 时用 ', { code: 'Math.max(0, dfs(child))' }, ' 舍弃。'],
            [{ strong: '#437 前缀和开 long 且退出减 1：' }, '防止路径累加溢 int，同时不污染兄弟子树。'],
          ],
        },
      },
    ],
  },

  // 9. 图论
  {
    key: 'topic-9',
    topicId: 9,
    repProblemId: 207,
    badge: '专题 09 · 图论',
    title: '图论通用思维',
    subtitle: '网格 DFS 泛洪 · 多源 BFS · 有向图拓扑排序 · Trie 前缀树',
    intro: [
      'Hot 100 图论的 4 道题各自对应一种基础模型：网格连通块、多源最短步数、依赖关系判环、字典树设计。建图脚手架见 ',
      { ds: 'tree-graph', label: '树与图速查页' },
      '。',
    ],
    agenda: [
      '4 道题分别对应的图论模型',
      '建图方向与 BFS 防重标记时机',
    ],
    sections: [
      {
        id: 't9-table',
        num: '01',
        title: 'Hot 100 图论 4 题对照',
        block: {
          type: 'table',
          table: {
            headers: ['题目', '模型', '核心做法'],
            rows: [
              {
                cells: [
                  { text: '#200 岛屿数量', bold: true },
                  { text: '网格连通块（DFS）' },
                  { text: '遇 "1" 计数加一，四方向 DFS 原地改成 "0" 避免重复计入。' },
                ],
              },
              {
                cells: [
                  { text: '#994 腐烂的橘子', bold: true },
                  { text: '多源 BFS（最短时间）' },
                  { text: '所有初始烂橘子同时入队，按层 size 扩散计分钟，同步减少 fresh 计数。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { rich: [{ problem: 207 }], bold: true },
                  { text: '拓扑排序（有向图判环）' },
                  { rich: [{ term: '邻接表' }, ' + ', { code: 'indegree[]' }, ' + 队列，入度 0 先入队，最终看处理数是否等于 ', { code: 'numCourses' }, '。'] },
                ],
              },
              {
                cells: [
                  { text: '#208 实现 Trie', bold: true },
                  { text: '26 叉前缀树' },
                  { rich: [{ code: 'Trie[] children = new Trie[26]' }, ' + ', { code: 'boolean isEnd' }, '；search 和 startsWith 复用同一个前缀查找函数。'] },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't9-pitfalls',
        num: '02',
        title: '写代码注意',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '#207 有向边别建反：' }, { code: '[a, b]' }, ' 是先学 b 再学 a，所以边是 ', { code: 'b -> a' }, '，', { code: 'indegree[a]++' }, '。'],
            [{ strong: 'BFS 入队时立刻标记已访问：' }, '等到出队才标记会让同一格子被多个邻居重复塞进队列。'],
            [{ strong: '#994 循环条件加 fresh > 0：' }, '避免最后一层已经没有新鲜橘子时多加 1 分钟。'],
          ],
        },
      },
    ],
  },

  // 10. 回溯
  {
    key: 'topic-10',
    topicId: 10,
    repProblemId: 46,
    badge: '专题 10 · 回溯算法',
    title: '回溯算法通用思维',
    subtitle: '排列用 used[] · 组合/子集用 startIndex · 剪枝与深拷贝',
    intro: [
      '题目要求输出所有可能的排列、组合、子集、切割或棋盘摆放（通常 n ≤ 20），用回溯按决策树枚举。写法固定为：做选择 → 递归 → 撤销选择。',
    ],
    agenda: [
      '排列与组合/子集的防重区别',
      '8 道回溯题的收集时机与剪枝方式',
      '深拷贝与撤销对称检查',
    ],
    sections: [
      {
        id: 't10-contrast',
        num: '01',
        title: '排列 vs 组合/子集：防重方式区分',
        block: {
          type: 'contrast',
          lead: ['动手前先看顺序重不重要：'],
          columns: [
            {
              tag: '顺序敏感（排列）',
              title: '[1,2] 和 [2,1] 算两种',
              accent: 'blue',
              highlight: 'for (i = 0..n-1) + boolean[] used',
              sub: '每层从 0 开始，跳过已选',
              note: ['代表：', { problem: 46 }, '。'],
            },
            {
              tag: '顺序无关（组合 / 子集 / 切割）',
              title: '[1,2] 和 [2,1] 算同一种',
              accent: 'red',
              highlight: 'for (i = startIndex..n-1)',
              sub: '只往后选不回头',
              note: ['元素不能重复选下层传 ', { code: 'i + 1' }, '（#78/#131）；允许无限重复选传 ', { code: 'i' }, '（#39）。'],
            },
          ],
          rule: ['收集位置：', { strong: '子集（#78）每个递归节点都收集' }, '；其余题只在', { strong: '到达终止条件时收集' }, '。'],
        },
      },
      {
        id: 't10-table',
        num: '02',
        title: 'Hot 100 回溯 8 题对照',
        block: {
          type: 'table',
          table: {
            headers: ['题目', '类型与收集点', '剪枝或辅助状态'],
            rows: [
              {
                highlight: true,
                cells: [
                  { rich: [{ problem: 46 }], bold: true },
                  { text: '排列 · 满长收集' },
                  { rich: [{ code: 'boolean[] used' }, '，收答案必做 ', { term: '深拷贝收集' }, '。'] },
                ],
              },
              {
                cells: [
                  { text: '#78 子集', bold: true },
                  { text: '组合 · 全节点收集' },
                  { text: '一进 dfs 就拷贝当前 path，循环从 start 往后。' },
                ],
              },
              {
                cells: [
                  { text: '#17 电话号码组合', bold: true },
                  { text: '按位展开 · 满长收集' },
                  { text: 'StringBuilder 拼接，回溯删最后一位 deleteCharAt。' },
                ],
              },
              {
                cells: [
                  { text: '#39 组合总和', bold: true },
                  { text: '可复选组合 · 凑满收集' },
                  { text: '先排序，remain < candidates[i] 直接 break，下层起点仍传 i。' },
                ],
              },
              {
                cells: [
                  { text: '#22 括号生成', bold: true },
                  { text: '二叉选左右括号' },
                  { text: 'left < n 才可放 "("，right < left 才可放 ")"。' },
                ],
              },
              {
                cells: [
                  { text: '#79 单词搜索', bold: true },
                  { text: '网格路径回溯' },
                  { text: '原地临时改成 "#" 防走回头路，返回前恢复原字符。' },
                ],
              },
              {
                cells: [
                  { text: '#131 分割回文串', bold: true },
                  { text: '字符串切割' },
                  { text: '枚举右边界 i，[start..i] 是回文才继续切 i + 1。' },
                ],
              },
              {
                cells: [
                  { text: '#51 N 皇后', bold: true },
                  { text: '逐行放皇后' },
                  { text: '列 cols、主对角线 r - c、副对角线 r + c 用集合或数组 O(1) 判冲突。' },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't10-pitfalls',
        num: '03',
        title: '写代码注意',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '必写 new ArrayList<>(path)：' }, '直接 ', { code: 'res.add(path)' }, ' 最后收集到的全是空列表。'],
            [{ strong: '删尾用 path.remove(path.size() - 1)：' }, '不能传元素值，对 ', { code: 'List<Integer>' }, ' 传 ', { code: 'int' }, ' 会按索引删除。'],
            [{ strong: '排序剪枝用 break 不用 continue：' }, '#39 排序后当前数已经超额，后面的更大，直接跳出循环。'],
          ],
        },
      },
    ],
  },

  // 11. 二分查找
  {
    key: 'topic-11',
    topicId: 11,
    repProblemId: 34,
    badge: '专题 11 · 二分查找',
    title: '二分查找通用思维',
    subtitle: '本质是二段性 · 闭区间 lowerBound 模板 · 旋转数组判有序半边',
    intro: [
      '二分不只用于整体有序数组，只要能按条件把搜索区间一分为二、每次确定扔掉哪一半（二段性）就可以用。边界查找统一用闭区间 ',
      { code: 'lowerBound' },
      '，等号细节见 ',
      { guide: 'boundary-rules', label: '边界条件与 <= 等号专项' },
      '。',
    ],
    agenda: [
      '闭区间 lowerBound 通用模板（左界、右界统一写法）',
      '6 道二分题的二段性来源',
      '越界与旋转数组等号注意',
    ],
    sections: [
      {
        id: 't11-code',
        num: '01',
        title: '闭区间 lowerBound 通用模板',
        block: {
          type: 'code',
          lead: ['闭区间 ', { code: '[left, right]' }, ' 维持“left 左侧全 < value，right 右侧全 >= value”，退出循环时 ', { code: 'left' }, ' 就是第一个 >= value 的位置：'],
          title: 'lowerBound.java',
          java: `// 返回第一个 >= value 的下标；全小于 value 时返回 nums.length
private int lowerBound(int[] nums, int value) {
    int left = 0, right = nums.length - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] >= value) {
            right = mid - 1; // 继续向左找更靠前的边界
        } else {
            left = mid + 1;
        }
    }
    return left;
}
// 衍生：
// 第一个 >= x : lowerBound(nums, x)
// 第一个 >  x : lowerBound(nums, x + 1)
// 最后一个 <= x : lowerBound(nums, x + 1) - 1`,
        },
      },
      {
        id: 't11-table',
        num: '02',
        title: 'Hot 100 二分 6 题对照',
        block: {
          type: 'table',
          table: {
            headers: ['题目', '二段性来源', '做法'],
            rows: [
              {
                cells: [
                  { text: '#35 搜索插入位置', bold: true },
                  { text: '标准有序数组' },
                  { text: '直接返回 lowerBound(nums, target)。' },
                ],
              },
              {
                cells: [
                  { text: '#74 搜索二维矩阵', bold: true },
                  { text: '按行展开整体有序' },
                  { rich: ['在 [0, m*n - 1] 上二分，下标映射到 ', { code: 'matrix[mid / n][mid % n]' }, '。'] },
                ],
              },
              {
                highlight: true,
                cells: [
                  { rich: [{ problem: 34 }], bold: true },
                  { text: '非递减重复区间' },
                  { rich: ['左界 ', { code: 'lowerBound(target)' }, ' 验存在，右界 ', { code: 'lowerBound(target + 1) - 1' }, '。'] },
                ],
              },
              {
                cells: [
                  { text: '#33 搜索旋转排序数组', bold: true },
                  { text: '中点切开必有一半有序' },
                  { text: '先判断哪半有序（nums[left] <= nums[mid]），再看 target 是否在该有序段内。' },
                ],
              },
              {
                cells: [
                  { text: '#153 旋转数组最小值', bold: true },
                  { text: '与右端点比较呈二段性' },
                  { text: 'while (left < right)：nums[mid] > nums[right] 则 left = mid + 1，否则 right = mid。' },
                ],
              },
              {
                cells: [
                  { text: '#4 两正序数组中位数', bold: true },
                  { text: '短数组切分线左大 <= 右小' },
                  { text: '在较短数组上二分切点 i，长数组切点 j = (m+n+1)/2 - i，边界用 ±INF 兜底。' },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't11-pitfalls',
        num: '03',
        title: '写代码注意',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '查左界后先判越界再取值：' }, { code: 'if (idx == nums.length || nums[idx] != target)' }, '，防数组越界。'],
            [{ strong: '#33 判左半有序必须带等号 <=：' }, '只剩两个元素如 ', { code: '[3, 1]' }, ' 时 ', { code: 'mid == left' }, '，漏写 ', { code: '=' }, ' 会误判。'],
            [{ strong: '分支里有 right = mid 时循环用 left < right：' }, '否则 ', { code: 'left == right' }, ' 时会死循环（如 #153）。'],
          ],
        },
      },
    ],
  },

  // 12. 栈
  {
    key: 'topic-12',
    topicId: 12,
    repProblemId: 739,
    badge: '专题 12 · 栈与单调栈',
    title: '栈与单调栈通用思维',
    subtitle: 'LIFO 处理嵌套 · 辅助栈同步最值 · 单调栈存下标找最近更值',
    intro: [
      'Hot 100 里的栈题分为两类：括号匹配、字符串解码、最小栈用普通 LIFO 暂存状态；每日温度和柱状图最大矩形用单调栈存下标。栈 API 详见 ',
      { ds: 'stack-queue', label: '栈与队列专篇' },
      '。',
    ],
    agenda: [
      '单调栈递增还是递减的判断方式',
      '5 道栈题对照',
      'ArrayDeque 写法与哨兵清空',
    ],
    sections: [
      {
        id: 't12-contrast',
        num: '01',
        title: '单调栈方向怎么定',
        block: {
          type: 'contrast',
          lead: ['看什么样的新元素能帮栈顶结算答案：'],
          columns: [
            {
              tag: '找右侧第一个更大',
              title: '栈底 → 栈顶 非递增（递减栈）',
              accent: 'blue',
              highlight: 'nums[i] > nums[stack.peek()] → pop',
              sub: '代表：#739 每日温度、#42 接雨水',
              note: ['遇到更高元素时循环弹栈并结算等待下标，其余情况压栈继续等。'],
            },
            {
              tag: '找左右第一个更小',
              title: '栈底 → 栈顶 非递减（递增栈）',
              accent: 'red',
              highlight: 'heights[i] < heights[stack.peek()] → pop',
              sub: '代表：#84 柱状图中最大的矩形',
              note: ['遇到更矮柱子时说明栈顶柱子向右扩展结束，弹栈算面积，新栈顶即为左边界。'],
            },
          ],
          rule: ['单调栈容器统一用 ', { code: 'Deque<Integer> stack = new ArrayDeque<>()' }, '，存下标而不是存数值。'],
        },
      },
      {
        id: 't12-table',
        num: '02',
        title: 'Hot 100 栈 5 题对照',
        block: {
          type: 'table',
          table: {
            headers: ['题目', '栈用法', '要点'],
            rows: [
              {
                cells: [
                  { text: '#20 有效的括号', bold: true },
                  { text: '匹配栈' },
                  { text: '遇左括号压对应右括号，遇右括号检查栈非空且弹顶一致，最后栈要为空。' },
                ],
              },
              {
                cells: [
                  { text: '#155 最小栈', bold: true },
                  { text: '辅助同步栈' },
                  { text: '主栈存原值，辅助栈同步压入当前最小值，出栈一起弹。' },
                ],
              },
              {
                cells: [
                  { text: '#394 字符串解码', bold: true },
                  { text: '双栈存上下文' },
                  { text: '遇 "[" 压入倍数和前段字符串后重置，遇 "]" 弹栈拼接。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { rich: [{ problem: 739 }], bold: true },
                  { text: '单调递减栈' },
                  { rich: ['存下标，新温度严格大于栈顶时循环 ', { code: 'pop' }, ' 算 ', { code: 'i - prevIdx' }, '。'] },
                ],
              },
              {
                cells: [
                  { text: '#84 柱状图最大矩形', bold: true },
                  { text: '单调递增栈 + 哨兵' },
                  { text: '首尾补 0 哨兵确保所有柱子出栈结算，宽度 = i - stack.peek() - 1。' },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't12-pitfalls',
        num: '03',
        title: '写代码注意',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '用 ArrayDeque，不用 Stack：' }, '只用 ', { code: 'push / pop / peek' }, '，不混队列方法。'],
            [{ strong: '#739 是严格大于 >：' }, '温度相等不算升温，不能加等号。'],
            [{ strong: '#84 首尾补 0 省掉收尾循环：' }, '既保证了左边界判空，也逼迫末尾递增柱子全部出栈。'],
          ],
        },
      },
    ],
  },
];
