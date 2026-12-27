import { GuideDocumentData } from '../../types';

export const TOPICS_PART_2: GuideDocumentData[] = [
  // 7. 链表
  {
    key: 'topic-7',
    topicId: 7,
    repProblemId: 146,
    badge: '专题 07 · 链表',
    title: '链表通用思维',
    subtitle: '哨兵消边界 · 快慢找中点/环 · 改链存后继 · 双向链表+哈希',
    intro: [
      '链表占了 Hot 100 整整 ',
      { strong: '14 道题' },
      '，但底层全是 ',
      { blue: '4 套标准动作的排列组合' },
      '：加哑节点、快慢指针、反转链表、归并/设计。写链表题切忌凭空脑补，纸上画 3 个节点标清指针次序就零失误。',
    ],
    agenda: [
      '链表四大基本功（占 90% 考点）',
      '14 道链表题按动作族快速分组',
      '指针改写顺序与设计题（LRU）避坑',
    ],
    sections: [
      {
        id: 't7-formula',
        num: '01',
        title: '链表四大基本功',
        block: {
          type: 'formula',
          parts: [
            { text: '哨兵节点', sub: '消除头节点特判', accent: 'blue' },
            { text: '快慢指针', sub: '中点 / 倒数第N / 判环' },
            { text: '三指针反转', sub: '先存 next 再掉头', accent: 'red' },
            { text: '哈希 + 双向', sub: 'O(1) 定位与摘插' },
          ],
          bullets: [
            ['只要', { strong: '头节点可能被删除、交换或新建' }, '，无脑先挂 ', { term: '哨兵节点' }, ' ', { code: 'ListNode dummy = new ListNode(0, head)' }, '，最后返回 ', { code: 'dummy.next' }, '。'],
            ['反转 / 排序 / 回文 / K 组翻转，本质全是「找切分点 + 反转子链 + 重新拼接」的组合拳。'],
          ],
        },
      },
      {
        id: 't7-table',
        num: '02',
        title: 'Hot 100 链表 14 题分组地图',
        block: {
          type: 'table',
          table: {
            headers: ['子题族', '涵盖题目', '统一套路'],
            rows: [
              {
                cells: [
                  { text: '快慢指针 / 环 / 相交', bold: true, accent: 'blue' },
                  { text: '#160 相交、#141 环、#142 环入口、#19 删倒数N、#234 回文' },
                  { rich: ['快二慢一找中点/判环（', { term: 'Floyd判圈' }, '）；相交靠“走完自己走对方”对齐路程。'] },
                ],
              },
              {
                cells: [
                  { text: '反转与局部重排', bold: true, accent: 'blue' },
                  { text: '#206 反转、#24 两两交换、#25 K 个一组翻转' },
                  { text: '暂存 next → 掉转指针 → 整体推进；分组翻转记住 prevTail 和 nextHead 两根衔接针。' },
                ],
              },
              {
                cells: [
                  { text: '归并、相加与排序', bold: true, accent: 'blue' },
                  { text: '#21 合并两链、#23 合并 K 链、#2 两数相加、#148 排序链表' },
                  { text: '哑节点尾插法；#148 = 快慢找中点断链 + 归并排序；#23 用小顶堆或分治合并。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { text: '哈希联动与设计', bold: true, accent: 'red' },
                  { rich: ['#138 随机链表复制、', { problem: 146 }] },
                  { rich: ['HashMap 解决 O(1) 节点定位；LRU 配 ', { term: '双向链表' }, ' + 头尾双哨兵实现 O(1) 移头删尾。'] },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't7-pitfalls',
        num: '03',
        title: '高频避坑与口诀',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '快指针判空永远写两层：' }, { code: 'while (fast != null && fast.next != null)' }, '，少一层就会在 ', { code: 'fast.next.next' }, ' 空指针。'],
            [{ strong: '归并排序找中点必须断链：' }, '#148 找左中点（fast 从 ', { code: 'head.next' }, ' 起步），然后 ', { code: 'slow.next = null' }, ' 斩断左右两半，否则两节点死递归！'],
            [{ strong: 'LRU 节点必须存 key：' }, '超容淘汰 ', { code: 'tail.prev' }, ' 时要同步 ', { code: 'map.remove(last.key)' }, '，没存 key 就删不掉哈希表。'],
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
    subtitle: '明确递归语义 · 前序传下 · 中序用 BST · 后序自底汇总 · 层序锁 size',
    intro: [
      '二叉树有 ',
      { strong: '15 道题' },
      '，是 Hot 100 题量第一大专题。写递归切忌“人肉展开整棵树”，只需想清',
      { blue: '站在单个节点 root 上：我向左右子树要什么？我给父节点返回什么？' },
    ],
    agenda: [
      '四种遍历顺序的精确分工（前 / 中 / 后 / 层序）',
      '15 道二叉树题的四大家族映射',
      '树形 DP 与 BST 验证的高频坑点',
    ],
    sections: [
      {
        id: 't8-contrast',
        num: '01',
        title: '四种遍历什么时候选哪一种？',
        block: {
          type: 'items',
          items: [
            {
              label: '后序（左→右→根）',
              title: '父节点决策依赖子树结果（最高频！）',
              codeBadge: '自底向上汇总',
              notes: [
                ['先拿 ', { code: 'left' }, ' 和 ', { code: 'right' }, ' 的返回值，再在当前节点汇总或顺手更新全局变量。'],
                ['代表：', { problem: 236 }, '、#104 最大深度、#543 直径、#124 最大路径和。'],
              ],
            },
            {
              label: '中序（左→根→右）',
              title: '凡是二叉搜索树（BST），先想到中序有序！',
              codeBadge: 'BST 升序性质',
              notes: [
                ['BST 中序遍历天然严格递增 → 直接秒杀 #98 验证 BST、#230 第 K 小元素、#108 有序数组转 BST。'],
              ],
            },
            {
              label: '前序（根→左→右）',
              title: '自顶向下携带状态 / 路径 / 构造树',
              codeBadge: '自顶向下传递',
              notes: [
                ['代表：#105 前中序建树、#114 展开链表、#226 翻转、#437 路径总和 III（携前缀和 + 回溯减一）。'],
              ],
            },
            {
              label: '层序（BFS 队列）',
              title: '按层处理或找每层极值/边界',
              codeBadge: 'int size = q.size()',
              notes: [
                ['代表：#102 层序遍历、#199 右视图（每层最后一个）、#101 对称树迭代校验。'],
              ],
            },
          ],
        },
      },
      {
        id: 't8-table',
        num: '02',
        title: 'Hot 100 二叉树 15 题速查分组',
        block: {
          type: 'table',
          table: {
            headers: ['子家族', '涵盖题目', '关键抓手'],
            rows: [
              {
                highlight: true,
                cells: [
                  { text: '后序自底汇总', bold: true, accent: 'blue' },
                  { rich: [{ problem: 236 }, '、#104、#543、#124'] },
                  { rich: ['直径 & 最大路径和区分「', { strong: '向上返回的单边贡献' }, '」与「', { strong: '经过当前根的全局答案' }, '」。'] },
                ],
              },
              {
                cells: [
                  { text: 'BST 有序利用', bold: true, accent: 'blue' },
                  { text: '#98 验证 BST、#230 第 K 小、#108 有序数组建 BST' },
                  { text: '中序递增；#98 上下界初值要用 Long.MIN_VALUE / Long.MAX_VALUE 防节点值为 int 极值。' },
                ],
              },
              {
                cells: [
                  { text: '遍历、层序与对称', bold: true, accent: 'blue' },
                  { text: '#94 中序、#102 层序、#199 右视图、#101 对称、#226 翻转' },
                  { text: '层序固定套路：每轮先锁定当前层 size，循环 poll size 次。' },
                ],
              },
              {
                cells: [
                  { text: '构造、改造与路径', bold: true, accent: 'blue' },
                  { text: '#105 建树、#114 展链表、#437 路径总和 III' },
                  { text: '#105 用 HashMap O(1) 定位中序根下标；#437 树上前缀和别忘退出时 count-1。' },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't8-pitfalls',
        num: '03',
        title: '高频避坑与口诀',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '#98 验证 BST 绝不只比左右孩子：' }, '整棵左子树必须都小于根！维护全局上下界 ', { code: '(min, max)' }, ' 或中序前驱 ', { code: 'prev' }, ' 且用 ', { code: 'long' }, '。'],
            [{ strong: '#124 负贡献剪枝：' }, '子树路径和为负直接 ', { code: 'Math.max(0, dfs(child))' }, ' 舍弃，不拖累父节点。'],
            [{ strong: '#437 路径和溢出 & 回溯清场：' }, '节点值可达 ±10⁹，累加和必须用 ', { code: 'long' }, '；离开当前节点前必须撤销 map 中的前缀和计数。'],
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
    subtitle: '网格 DFS 泛洪 · 多源 BFS 最短路 · 拓扑排序判环 · Trie 前缀树',
    intro: [
      'Hot 100 图论精选了 ',
      { strong: '4 道含金量极高的母题' },
      '，刚好一人代表图论的一个经典分支：连通块 DFS、无权图多源 BFS、有向图拓扑排序、字典树设计。',
    ],
    agenda: [
      '四大图论场景一眼匹配模型',
      '邻接表 + 入度表标准建图模板',
      '专题 09 全题型对照（4 题）与避坑',
    ],
    sections: [
      {
        id: 't9-table',
        num: '01',
        title: 'Hot 100 图论 4 题各自代表的模型',
        block: {
          type: 'table',
          table: {
            headers: ['题目', '图论模型', '核心数据结构与动作'],
            rows: [
              {
                cells: [
                  { text: '#200 岛屿数量', bold: true },
                  { text: '网格连通块（DFS 泛洪）' },
                  { text: '遇 "1" 计数 +1，四方向 DFS 原地改成 "0" 淹没防重访。' },
                ],
              },
              {
                cells: [
                  { text: '#994 腐烂的橘子', bold: true },
                  { text: '多源 BFS（最短时间）' },
                  { text: '所有初始烂橘子齐入 Queue，按层 size 扩散计分钟，同时维护 fresh 计数。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { rich: [{ problem: 207 }], bold: true },
                  { text: '有向图判环（拓扑排序）' },
                  { rich: [{ term: '邻接表' }, ' + ', { code: 'indegree[]' }, ' + Queue：入度 0 先入队，逐层剥离看 ', { code: 'count == numCourses' }, '。'] },
                ],
              },
              {
                cells: [
                  { text: '#208 实现 Trie', bold: true },
                  { text: '字典树（26 叉树）' },
                  { rich: ['节点含 ', { code: 'Trie[] children = new Trie[26]' }, ' 与 ', { code: 'boolean isEnd' }, '；search 与 startsWith 复用 ', { code: 'searchPrefix' }, '。'] },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't9-pitfalls',
        num: '02',
        title: '高频避坑与口诀',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '建有向边千万别搞反方向：' }, '#207 中 ', { code: '[a, b]' }, ' 表示“先学 b 再学 a”，边是 ', { code: 'b -> a' }, '，', { code: 'indegree[a]++' }, '！'],
            [{ strong: 'BFS 防重必须在“入队时”就标记：' }, '等出队再标记 visited 会导致同一节点被多个邻居重复入队甚至内存爆炸。'],
            [{ strong: '#994 全无新鲜橘子直接返 0：' }, '用 ', { code: 'while (!q.isEmpty() && fresh > 0)' }, ' 控制循环，防止最后一轮空扩散多加 1 分钟。'],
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
    subtitle: '决策树建模 · 排列用 used vs 组合用 startIndex · 剪枝与深拷贝',
    intro: [
      '只要题面出现',
      { strong: '“返回所有可能的排列 / 组合 / 子集 / 分割 / 合法方案”' },
      '（且数据规模通常 n ≤ 20），几乎 100% 是回溯。掌握一张模板 + 区分排列与组合的防重方式，8 道题一通百通。',
    ],
    agenda: [
      '回溯万能三步曲：做选择 → 递归 → 撤销选择',
      '排列（used[]） vs 组合/子集（startIndex）核心区别',
      '专题 10 全题型对照（8 题）与避坑',
    ],
    sections: [
      {
        id: 't10-contrast',
        num: '01',
        title: '排列 vs 组合/子集：防重方式一眼区分',
        block: {
          type: 'contrast',
          lead: ['写回溯第一秒先问自己：', { strong: '元素顺序不同算不算不同答案？' }],
          columns: [
            {
              tag: '顺序敏感（排列）',
              title: '[1,2] 和 [2,1] 算两种',
              accent: 'blue',
              highlight: 'for (i = 0..n-1) + boolean[] used',
              sub: '每层从 0 开始，跳过已用下标',
              note: ['代表：', { problem: 46 }, '。'],
            },
            {
              tag: '顺序无关（组合 / 子集 / 切割）',
              title: '[1,2] 和 [2,1] 算同一种',
              accent: 'red',
              highlight: 'for (i = startIndex..n-1)',
              sub: '只往后选不回头',
              note: ['元素不可复用传 ', { code: 'i + 1' }, '（#78/#131）；可无限复用传 ', { code: 'i' }, '（#39 组合总和）。'],
            },
          ],
          rule: ['收集时机区别：', { strong: '子集（#78）每个节点都收集' }, '；排列/组合/切割/括号只在', { strong: '叶子（终止条件）收集' }, '。'],
        },
      },
      {
        id: 't10-table',
        num: '02',
        title: 'Hot 100 回溯 8 题速查表',
        block: {
          type: 'table',
          table: {
            headers: ['题目', '决策树特征', '专属剪枝 / 状态'],
            rows: [
              {
                highlight: true,
                cells: [
                  { rich: [{ problem: 46 }], bold: true },
                  { text: '排列 · 叶子收集' },
                  { rich: [{ code: 'boolean[] used' }, '，满长 ', { term: '深拷贝收集' }, '。'] },
                ],
              },
              {
                cells: [
                  { text: '#78 子集', bold: true },
                  { text: '组合 · 全节点收集' },
                  { text: '每进 dfs 先 res.add(new ArrayList<>(path))，循环从 start 往后。' },
                ],
              },
              {
                cells: [
                  { text: '#17 电话号码组合', bold: true },
                  { text: '多集合逐层取 1' },
                  { text: '按数字索引逐层走，StringBuilder append + deleteCharAt 撤销。' },
                ],
              },
              {
                cells: [
                  { text: '#39 组合总和', bold: true },
                  { text: '可重复选组合' },
                  { text: '先排序；remain < candidates[i] 直接 break 剪枝，下层起点仍传 i。' },
                ],
              },
              {
                cells: [
                  { text: '#22 括号生成', bold: true },
                  { text: '二叉选左/右括号' },
                  { text: 'left < n 可加 "("；right < left 才可加 ")"（天然保合法）。' },
                ],
              },
              {
                cells: [
                  { text: '#79 单词搜索', bold: true },
                  { text: '二维网格路径回溯' },
                  { text: '原地改字符 "#" 标记访问，返回前恢复原字符。' },
                ],
              },
              {
                cells: [
                  { text: '#131 分割回文串', bold: true },
                  { text: '字符串切割组合' },
                  { text: '枚举右端 i，[start..i] 是回文才切入下一层 i+1。' },
                ],
              },
              {
                cells: [
                  { text: '#51 N 皇后', bold: true },
                  { text: '逐行放皇后' },
                  { text: '列 cols、主斜线 r-c、副斜线 r+c 三个 Set/boolean 数组 O(1) 判冲突。' },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't10-pitfalls',
        num: '03',
        title: '高频避坑与口诀',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '必写 new ArrayList<>(path)：' }, '直接 ', { code: 'res.add(path)' }, ' 是回溯第一大低级错误，最后结果全为空列表！'],
            [{ strong: '做选择与撤销严格成对镜像：' }, '进递归前改了几个变量（', { code: 'path / used / board' }, '），出来就必须原样撤回几个。'],
            [{ strong: '排序剪枝用 break 别用 continue：' }, '像 #39 排序后当前数已经超标，后面更大的数肯定全超标，直接 ', { code: 'break' }, '。'],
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
    subtitle: '本质是二段性 · 一把 lowerBound 通吃边界 · 旋转数组判有序半边',
    intro: [
      '二分查找最怕死背五花八门的 ',
      { code: '< / <= / mid+1 / mid-1' },
      '。只要统一采用',
      { blue: '左闭右闭 [left, right] + lowerBound（找首个 >= target）' },
      '这一把尺子，Hot 100 全部 6 道二分题都能零死循环一次写对。',
    ],
    agenda: [
      '破除误区：二分靠的是“二段性”，不只是整体有序',
      'lowerBound 万能闭区间模板（左界 & 右界一次通吃）',
      '专题 11 全题型对照（6 题）与避坑',
    ],
    sections: [
      {
        id: 't11-code',
        num: '01',
        title: '一把尺子通吃边界：lowerBound 标准闭区间模板',
        block: {
          type: 'code',
          lead: ['闭区间 ', { code: '[left, right]' }, ' 语义最直观：循环不变量保证“', { code: 'left' }, ' 左边全 < value，', { code: 'right' }, ' 右边全 >= value”，退出时 ', { code: 'left' }, ' 就是第一个 >= value 的下标：'],
          title: 'lowerBound.java（通用边界模板）',
          java: `// 返回第一个 >= value 的下标；若全小于 value 则返回 nums.length
private int lowerBound(int[] nums, int value) {
    int left = 0, right = nums.length - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2; // 防溢出
        if (nums[mid] >= value) {
            right = mid - 1; // 答案在左侧或就是 mid，继续向左压
        } else {
            left = mid + 1;  // mid 严格偏小，答案必在右侧
        }
    }
    return left;
}
// 衍生用法：
// 1. 第一个 >= x : lowerBound(nums, x)
// 2. 第一个 >  x : lowerBound(nums, x + 1)
// 3. 最后一个 <= x : lowerBound(nums, x + 1) - 1`,
        },
      },
      {
        id: 't11-table',
        num: '02',
        title: 'Hot 100 二分 6 题全览',
        block: {
          type: 'table',
          table: {
            headers: ['题目', '二段性来源', '核心变换'],
            rows: [
              {
                cells: [
                  { text: '#35 搜索插入位置', bold: true },
                  { text: '标准非递减数组' },
                  { text: '直接返回 lowerBound(nums, target)。' },
                ],
              },
              {
                cells: [
                  { text: '#74 搜索二维矩阵', bold: true },
                  { text: '行首大于上行尾（整体拉直有序）' },
                  { rich: ['区间 [0, m*n-1] 二分，坐标映射 ', { code: 'matrix[mid / n][mid % n]' }, '。'] },
                ],
              },
              {
                highlight: true,
                cells: [
                  { rich: [{ problem: 34 }], bold: true },
                  { text: '非递减重复元素区间' },
                  { rich: ['左界 = ', { code: 'lowerBound(target)' }, '（验存在），右界 = ', { code: 'lowerBound(target + 1) - 1' }, '。'] },
                ],
              },
              {
                cells: [
                  { text: '#33 搜索旋转排序数组', bold: true },
                  { text: '中点切开必有一半完全升序' },
                  { text: '先判断哪半边有序，再判断 target 是否落在该有序区间内，决定留哪半。' },
                ],
              },
              {
                cells: [
                  { text: '#153 旋转数组最小值', bold: true },
                  { text: '与右端点比大小呈二段性' },
                  { text: 'nums[mid] > nums[right] 说明断点在右半（left = mid + 1），否则 right = mid。' },
                ],
              },
              {
                cells: [
                  { text: '#4 两正序数组中位数', bold: true },
                  { text: '短数组分割线左大 <= 右小' },
                  { text: '只在短数组二分切点 i，长数组切点 j = (m+n+1)/2 - i，边界用 ±INF 兜底。' },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't11-pitfalls',
        num: '03',
        title: '高频避坑与口诀',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '查左界后必须验越界和相等：' }, { code: 'if (idx == nums.length || nums[idx] != target)' }, '，先判越界再取值防 ', { code: 'ArrayIndexOutOfBounds' }, '。'],
            [{ strong: '#33 判断有序半边注意 <=：' }, { code: 'nums[left] <= nums[mid]' }, '（当区间只剩 2 个元素时 ', { code: 'left == mid' }, '，漏等号会误判左半无序！）。'],
            [{ strong: '找边界别提前 return mid：' }, '普通查找遇到相等就返回，但 ', { term: 'lowerBound' }, ' 遇到相等必须继续 ', { code: 'right = mid - 1' }, ' 向左压缩。'],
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
    subtitle: 'LIFO 嵌套配对 · 辅助栈同步最值 · 单调栈存下标找左右首个更值',
    intro: [
      '栈的核心特质是',
      { strong: '“最近还没处理完的，最先被处理（LIFO）”' },
      '。在 Hot 100 中分化为两条清晰主线：',
      { blue: '嵌套/状态暂存栈' },
      '（括号、解码、最小栈）与 ',
      { red: '单调栈' },
      '（每日温度、柱状图最大矩形、接雨水）。',
    ],
    agenda: [
      '普通栈 vs 单调栈的题眼信号',
      '单调栈方向口诀：找更大用递减栈，找更小用递增栈',
      '专题 12 全题型对照（5 题）与 Java ArrayDeque 规范',
    ],
    sections: [
      {
        id: 't12-contrast',
        num: '01',
        title: '单调栈方向一秒判断法',
        block: {
          type: 'contrast',
          lead: ['不要死背递增还是递减——只要想清“', { strong: '什么样的新元素来了，才算帮栈顶等到了答案' }, '”：'],
          columns: [
            {
              tag: '找右侧第一个更大',
              title: '栈底 → 栈顶 非递增（递减栈）',
              accent: 'blue',
              highlight: 'nums[i] > nums[stack.peek()] → pop',
              sub: '代表：#739 每日温度、#42 接雨水',
              note: ['只要比栈顶矮就继续入栈等待；一旦来个更高的，立刻循环把栈顶收割出栈。'],
            },
            {
              tag: '找左右第一个更小',
              title: '栈底 → 栈顶 非递减（递增栈）',
              accent: 'red',
              highlight: 'heights[i] < heights[stack.peek()] → pop',
              sub: '代表：#84 柱状图中最大的矩形',
              note: ['遇到矮柱子说明栈顶高柱子向右扩张到头了，出栈算面积（新栈顶就是左边界！）。'],
            },
          ],
          rule: ['单调栈铁律：', { strong: '容器一律用 Deque<Integer> stack = new ArrayDeque<>()，且几乎一律存下标！' }],
        },
      },
      {
        id: 't12-table',
        num: '02',
        title: 'Hot 100 栈 5 题全览',
        block: {
          type: 'table',
          table: {
            headers: ['题目', '栈类型', '核心动作'],
            rows: [
              {
                cells: [
                  { text: '#20 有效的括号', bold: true },
                  { text: '匹配栈' },
                  { text: '遇左括号压对应右括号，遇右括号检查栈非空且弹顶相等，结束须栈空。' },
                ],
              },
              {
                cells: [
                  { text: '#155 最小栈', bold: true },
                  { text: '辅助同步栈' },
                  { text: '辅栈与主栈同步 push(min(val, minTop))，出栈同弹，getMin O(1)。' },
                ],
              },
              {
                cells: [
                  { text: '#394 字符串解码', bold: true },
                  { text: '双栈存上下文' },
                  { text: '遇 "[" 把当前倍数和前串压栈清零，遇 "]" 弹栈拼回。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { rich: [{ problem: 739 }], bold: true },
                  { text: '单调递减栈' },
                  { rich: ['存下标，新温度高于栈顶则循环 ', { code: 'pop' }, ' 算 ', { code: 'i - prevIdx' }, '。'] },
                ],
              },
              {
                cells: [
                  { text: '#84 柱状图最大矩形', bold: true },
                  { text: '单调递增栈 + 哨兵' },
                  { text: '数组首尾各补一个 0 哨兵，保证所有柱子必定出栈结算，宽 = i - stack.peek() - 1。' },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't12-pitfalls',
        num: '03',
        title: '高频避坑与口诀',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '用 ArrayDeque 别用 Stack：' }, '栈操作统一用 ', { code: 'push / pop / peek / isEmpty' }, '，不要混用队列的 ', { code: 'offer / poll' }, '。'],
            [{ strong: '#84 别忘收尾清空栈：' }, '首尾加 0 哨兵比在循环外补第二段 while 干净十倍，直接消除判空与越界。'],
            [{ strong: '单调栈时间复杂度仍是 O(n)：' }, '虽然 for 里套 while，但每个下标至多入栈一次、出栈一次。'],
          ],
        },
      },
    ],
  },
];
