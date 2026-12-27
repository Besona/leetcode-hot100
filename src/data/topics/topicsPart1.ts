import { GuideDocumentData } from '../../types';

export const TOPICS_PART_1: GuideDocumentData[] = [
  // 1. Hash
  {
    key: 'topic-1',
    topicId: 1,
    repProblemId: 49,
    badge: '专题 01 · 哈希表',
    title: '哈希表通用思维',
    subtitle: '空间换时间 · 设计唯一 Key · 边查边存 · 起点剪枝',
    intro: [
      '当暴力解法的瓶颈是反复查询“某个值是否存在、在什么位置、属于哪一组”时，用 ',
      { ds: 'map-set', label: 'HashMap / HashSet' },
      ' 把 O(n) 查找降到 O(1)。',
    ],
    agenda: [
      'HashMap 和 HashSet 的选型区分',
      '本专题 3 道题对应的三种用法（边查边存 / 分组 Key / 起点剪枝）',
      '写代码时容易踩的 3 个坑',
    ],
    sections: [
      {
        id: 't1-signal',
        num: '01',
        title: '什么时候用、怎么选容器',
        block: {
          type: 'formula',
          parts: [
            { text: 'O(n) 查找慢', sub: '双重循环卡在查值' },
            { text: '选容器', sub: '只判存在用 Set，带值用 Map', accent: 'blue' },
            { text: '定 Key', sub: '原值 / 补数 / 排序规范串', accent: 'red' },
            { text: 'O(1) 查询', sub: '整体降至线性' },
          ],
          bullets: [
            ['只查“在不在”或去重，用 ', { term: 'HashSet' }, '；需要同时保存下标、频次或分组列表，用 ', { code: 'HashMap' }, '。'],
            ['分组题的关键在于给等价元素构造同一个 Key，例如字母异位词按字符排序后结果相同（', { problem: 49 }, '）。'],
          ],
        },
      },
      {
        id: 't1-patterns',
        num: '02',
        title: 'Hot 100 题型对照（3 题）',
        block: {
          type: 'table',
          table: {
            headers: ['题目', '容器', '做法要点'],
            rows: [
              {
                cells: [
                  { text: '#1 两数之和', bold: true },
                  { text: 'HashMap<值, 下标>', code: true },
                  { rich: [{ term: '先查后存' }, '：先查 ', { code: 'target - nums[i]' }, '，再存入当前值和下标，一次遍历完成。'] },
                ],
              },
              {
                highlight: true,
                cells: [
                  { rich: [{ problem: 49 }], bold: true },
                  { text: 'HashMap<排序串, List>', code: true },
                  { rich: ['排序消除字符顺序作 Key，用 ', { term: 'computeIfAbsent' }, ' 追加到对应列表。'] },
                ],
              },
              {
                cells: [
                  { text: '#128 最长连续序列', bold: true },
                  { text: 'HashSet<Integer>', code: true },
                  { rich: ['要求 O(n) 不能排序；只从 ', { code: '!set.contains(x - 1)' }, ' 的起点向上数，每个数最多访问两次。'] },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't1-pitfalls',
        num: '03',
        title: '写代码注意',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '配对题先查后存：' }, '#1 先查补数再 put 当前元素，防止同一个下标被用两次。'],
            [{ strong: 'map.values() 需要包装成 ArrayList：' }, '它返回的是 Collection，不能直接作为 List 返回。'],
            [{ strong: '#128 遍历去重后的 Set：' }, '写成 ', { code: 'for (int x : set)' }, ' 而不是遍历原数组 ', { code: 'nums' }, '，否则大量重复起点会导致超时。'],
          ],
        },
      },
    ],
  },

  // 2. 双指针
  {
    key: 'topic-2',
    topicId: 2,
    repProblemId: 15,
    badge: '专题 02 · 双指针',
    title: '双指针通用思维',
    subtitle: '同向快慢 vs 相向对撞 · 依据单调性或短板移动 · 排序去重',
    intro: [
      '写双指针时，关键是想清楚',
      { strong: '“移动哪一侧不会漏掉更优答案”' },
      '。只要能说明某侧的信息已经确定、继续留着它不可能变好，移动方向就能自己推出来。',
    ],
    agenda: [
      '同向快慢指针与相向对撞指针的分工',
      '本专题 4 道题的移动依据对比',
      '去重时机与循环条件（< 还是 <=）',
    ],
    sections: [
      {
        id: 't2-contrast',
        num: '01',
        title: '两类双指针骨架',
        block: {
          type: 'contrast',
          lead: ['数组双指针常见就两种结构，按题目要“原地整理”还是“两头配对/求最值”区分：'],
          columns: [
            {
              tag: '同向快慢指针',
              title: '原地筛选与覆盖',
              accent: 'blue',
              highlight: 'fast 扫描 · slow 记写入位置',
              sub: 'O(1) 空间 · 保留原顺序',
              note: ['fast 找符合条件的元素，slow 指向下一个写入位置，如 #283 移动零。'],
            },
            {
              tag: '相向对撞指针',
              title: '两端向中间收拢',
              accent: 'red',
              highlight: 'left = 0 · right = n - 1',
              sub: '依赖有序性或短板边界',
              note: ['每次只动注定不能更优的那一侧（和偏小移左、较矮侧移向内），把 O(n²) 降到 O(n)。'],
            },
          ],
          rule: ['动指针前先确认：', { strong: '“把当前指针往里移一步，会不会错过合法或更优解？”' }],
        },
      },
      {
        id: 't2-table',
        num: '02',
        title: 'Hot 100 题型对照（4 题）',
        block: {
          type: 'table',
          table: {
            headers: ['题目', '类型', '指针怎么移'],
            rows: [
              {
                cells: [
                  { text: '#283 移动零', bold: true },
                  { text: '快慢指针' },
                  { text: 'fast 遇到非零就和 slow 交换，slow 右移。' },
                ],
              },
              {
                cells: [
                  { text: '#11 盛水最多的容器', bold: true },
                  { text: '对撞指针' },
                  { text: '宽度只会变小，移动高的一侧面积一定不增，所以每次移动较矮的一侧。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { rich: [{ problem: 15 }], bold: true },
                  { text: '排序 + 对撞指针' },
                  { rich: ['先排序再固定 ', { code: 'nums[i]' }, '；和偏小移 left，偏大移 right，命中后再做 ', { term: '三处去重' }, '。'] },
                ],
              },
              {
                cells: [
                  { text: '#42 接雨水', bold: true },
                  { text: '对撞指针' },
                  { text: '动态维护 leftMax 和 rightMax；较矮侧的积水上限已由本侧决定，直接结算并移动较矮侧。' },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't2-pitfalls',
        num: '03',
        title: '写代码注意',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '配对题循环用 left < right：' }, '要求两个不同下标时不能加等号（详见 ', { guide: 'boundary-rules', label: '边界条件与 <= 专项' }, '）。'],
            [{ strong: '未命中答案的分支不要去重：' }, '三数之和里只在固定数 i 和命中 ', { code: 'sum == 0' }, ' 后跳过重复值，避免误删 ', { code: '[0, 0, 0]' }, '。'],
            [{ strong: '接雨水看的是当前较矮侧的局部最高：' }, '只要 ', { code: 'leftMax < rightMax' }, '，左侧水位瓶颈就是 ', { code: 'leftMax' }, '，右侧还有没有更高的柱子不影响结果。'],
          ],
        },
      },
    ],
  },

  // 3. 滑动窗口
  {
    key: 'topic-3',
    topicId: 3,
    repProblemId: 3,
    badge: '专题 03 · 滑动窗口',
    title: '滑动窗口通用思维',
    subtitle: '连续区间右扩左缩 · 变长求最长/最短 · 定长比频次',
    intro: [
      '滑动窗口维护一段连续区间 ',
      { code: '[left, right]' },
      '。右指针负责向右扩张，条件不满足（或已满足且求最短）时左指针单调右移，两根指针各最多走 n 步，总时间 O(n)。',
    ],
    agenda: [
      '四步固定流程（入窗 → 更新状态 → while 缩窗 → 更新答案）',
      '变长窗口与定长窗口的差异',
      '什么时候滑动窗口会失效',
    ],
    sections: [
      {
        id: 't3-formula',
        num: '01',
        title: '四步通用流程',
        block: {
          type: 'formula',
          parts: [
            { text: 'right++', sub: '新元素进窗口', accent: 'blue' },
            { text: '更新计数', sub: 'Set 或 int[26]' },
            { text: 'while 缩窗', sub: '不合法或达标时移 left', accent: 'red' },
            { text: '更新答案', sub: '记长度 right - left + 1' },
          ],
          bullets: [
            [{ strong: '求最长' }, '（', { problem: 3 }, '）：窗口', { red: '非法' }, '时循环缩左，退出 while 后更新最大长度。'],
            [{ strong: '求最短' }, '（#76 最小覆盖子串）：窗口', { blue: '合法' }, '时循环缩左，边缩边更新最小长度。'],
            [{ strong: '定长窗口' }, '（#438 字母异位词）：长度超过 k 就踢出 ', { code: 's[right - k]' }, '，达标后比较频次数组。'],
          ],
        },
      },
      {
        id: 't3-table',
        num: '02',
        title: 'Hot 100 题型对照（2 题 + 联动 #76）',
        block: {
          type: 'table',
          table: {
            headers: ['题目', '窗口类型', '维护结构'],
            rows: [
              {
                highlight: true,
                cells: [
                  { rich: [{ problem: 3 }], bold: true },
                  { text: '变长窗口（求最长）' },
                  { rich: [{ term: 'HashSet' }, ' 判重，遇重持续 ', { code: 'while' }, ' 移出左侧字符。'] },
                ],
              },
              {
                cells: [
                  { text: '#438 找到所有字母异位词', bold: true },
                  { text: '定长窗口（长 = p.len）' },
                  { rich: ['两个 ', { code: 'int[26]' }, ' 记频次，', { code: 'Arrays.equals' }, ' 判断是否匹配。'] },
                ],
              },
              {
                cells: [
                  { text: '#76 最小覆盖子串（专题 04）', bold: true },
                  { text: '变长窗口（求最短）' },
                  { rich: [{ code: 'int[128]' }, ' + 达标种类计数器，覆盖后尽量右移 left。'] },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't3-pitfalls',
        num: '03',
        title: '写代码注意',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '缩窗用 while 不用 if：' }, '一个重复字符可能需要连续移除左侧好几个字符才能消掉（如 ', { code: '"abba"' }, '）。'],
            [{ strong: '数组含负数不能硬滑窗：' }, '负数会让“右扩变大、左缩变小”失效，这类求和题改用 ', { topic: 4, label: '专题 04 前缀和' }, '。'],
            [{ strong: '闭区间长度别漏 + 1：' }, { code: '[left, right]' }, ' 包含两端点，长度为 ', { code: 'right - left + 1' }, '。'],
          ],
        },
      },
    ],
  },

  // 4. 子串
  {
    key: 'topic-4',
    topicId: 4,
    repProblemId: 239,
    badge: '专题 04 · 子串进阶',
    title: '子串进阶通用思维（前缀和 · 单调队列 · 覆盖滑窗）',
    subtitle: '含负数求和用前缀和 · 窗口最值用单调队列 · 字符覆盖用双频次数组',
    intro: [
      '普通滑动窗口解决不了两类连续区间题：数组含负数导致无单调性，以及需要实时查询窗口内最大值。本专题 3 道题正好对应三种补充做法。',
    ],
    agenda: [
      '三道题分别解决什么瓶颈',
      '单调队列“存下标 + 双端淘汰”写法',
      '前缀和初始化与边界注意',
    ],
    sections: [
      {
        id: 't4-table',
        num: '01',
        title: 'Hot 100 题型对照（3 题）',
        block: {
          type: 'table',
          table: {
            headers: ['题目', '普通滑窗卡在哪', '对应做法'],
            rows: [
              {
                cells: [
                  { text: '#560 和为 K 的子数组', bold: true },
                  { text: '含负数，窗口扩缩不具备单调性' },
                  { rich: [{ term: '前缀和' }, ' + HashMap：查 ', { code: 'sum - k' }, ' 出现次数，初始化 ', { code: 'map.put(0, 1)' }, ' 并 ', { term: '先查后存' }, '。'] },
                ],
              },
              {
                highlight: true,
                cells: [
                  { rich: [{ problem: 239 }], bold: true },
                  { text: '单个 max 变量在最大值滑出左边界后失效' },
                  { rich: [{ term: '单调队列' }, '（', { ds: 'stack-queue', label: 'ArrayDeque' }, ' 存下标）：队首踢过期，队尾踢较小值，队首即当前最大。'] },
                ],
              },
              {
                cells: [
                  { text: '#76 最小覆盖子串', bold: true },
                  { text: '含大小写且要 O(1) 判断是否已覆盖全部目标字符' },
                  { rich: [{ code: 'int[128]' }, ' 记需求与现状，配达标计数器，达标后左缩求最短。'] },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't4-pitfalls',
        num: '02',
        title: '写代码注意',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '前缀和初始化 (0, 1) 且先查后存：' }, '前者处理从下标 0 开始的子数组，后者防止 ', { code: 'k = 0' }, ' 时把空区间算进去（见 ', { guide: 'init-sentinels', label: '初始化与哨兵技巧' }, '）。'],
            [{ strong: '单调队列存下标不存值：' }, '既能用 ', { code: 'nums[idx]' }, ' 比较大小，又能用 ', { code: 'peekFirst() < i - k + 1' }, ' 判断是否滑出窗口。'],
            [{ strong: '窗口凑满 k 个再写答案：' }, '#239 在 ', { code: 'i + 1 >= k' }, ' 时把队首写入 ', { code: 'res[i - k + 1]' }, '。'],
          ],
        },
      },
    ],
  },

  // 5. 普通数组
  {
    key: 'topic-5',
    topicId: 5,
    repProblemId: 56,
    badge: '专题 05 · 普通数组',
    title: '普通数组通用思维',
    subtitle: '排序合并 · 前后缀拆分 · 三次翻转 · 原地置换',
    intro: [
      'Hot 100 普通数组的 5 道题各自对应一种高频数组处理手法：负前缀舍弃、排序后线性合并、三次翻转原地轮转、左右乘积避开除法、下标归位实现 O(1) 空间查找。',
    ],
    agenda: [
      '5 道数组题的对应技巧',
      '原地操作与循环收尾的常见边界坑',
    ],
    sections: [
      {
        id: 't5-table',
        num: '01',
        title: 'Hot 100 题型对照（5 题）',
        block: {
          type: 'table',
          table: {
            headers: ['题目', '核心手法', '要点'],
            rows: [
              {
                cells: [
                  { text: '#53 最大子数组和', bold: true },
                  { text: 'Kadane / 贪心' },
                  { text: '前面累加和为负就从当前数重新开始：cur = max(nums[i], cur + nums[i])。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { rich: [{ problem: 56 }], bold: true },
                  { text: '左端点排序 + 贪心' },
                  { rich: ['排序后重叠区间相邻；', { code: 'curStart <= end' }, ' 扩展右端，否则结算前一段，循环后补录最后一段。'] },
                ],
              },
              {
                cells: [
                  { text: '#189 轮转数组', bold: true },
                  { text: '三次原地翻转' },
                  { rich: ['先 ', { code: 'k %= n' }, '，再整体翻转 → 翻前 k 个 → 翻后 n-k 个。'] },
                ],
              },
              {
                cells: [
                  { text: '#238 除自身以外数组的乘积', bold: true },
                  { text: '前缀积 × 后缀积' },
                  { text: '题目禁止用除法；先从左往右往结果数组填前缀积，再从右往左用一个变量累乘后缀积。' },
                ],
              },
              {
                cells: [
                  { text: '#41 缺失的第一个正数', bold: true },
                  { text: '原地哈希置换' },
                  { rich: ['答案落在 ', { code: '[1, n+1]' }, '；while 把每个合法值 ', { code: 'x' }, ' 换到下标 ', { code: 'x - 1' }, '，最后首个 ', { code: 'nums[i] != i + 1' }, ' 即答案。'] },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't5-pitfalls',
        num: '02',
        title: '写代码注意',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '#189 先做 k %= n：' }, 'k 可以大于数组长度 n，不取模会越界。'],
            [{ strong: '#41 置换条件带去重判断：' }, 'while 里必须加 ', { code: 'nums[nums[i] - 1] != nums[i]' }, '，否则数组含重复数字会死循环。'],
            [{ strong: '#56 别漏最后一段区间：' }, '双变量暂存法结束循环后还要补一次 ', { code: 'mergeList.add(new int[]{start, end})' }, '。'],
          ],
        },
      },
    ],
  },

  // 6. 矩阵
  {
    key: 'topic-6',
    topicId: 6,
    repProblemId: 54,
    badge: '专题 06 · 矩阵',
    title: '矩阵通用思维',
    subtitle: '首行首列复用标记 · 四边界收缩 · 转置加翻转 · 右上角单调搜索',
    intro: [
      '矩阵题重点在于 O(1) 额外空间和清晰的下标边界控制。记住下面 4 道题各自的处理视角，就能覆盖常见二维数组操作。',
    ],
    agenda: [
      '4 道矩阵题的核心建模视角',
      '防越界和原地操作容易出错的下标细节',
    ],
    sections: [
      {
        id: 't6-table',
        num: '01',
        title: 'Hot 100 题型对照（4 题）',
        block: {
          type: 'table',
          table: {
            headers: ['题目', '处理方式', '关键步骤'],
            rows: [
              {
                cells: [
                  { text: '#73 矩阵置零', bold: true },
                  { text: '复用首行首列作标记' },
                  { text: '先用两个 boolean 记首行/首列原本有没有 0，再用首行首列存其余行列的置零标记，最后处理首行首列。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { rich: [{ problem: 54 }], bold: true },
                  { text: '四边界收缩模拟' },
                  { rich: [{ term: '边界收缩' }, '：按右→下→左→上逐边走并内缩边界，每条边判 ', { code: 'res.size() < m * n' }, '。'] },
                ],
              },
              {
                cells: [
                  { text: '#48 旋转图像', bold: true },
                  { text: '转置 + 水平翻转' },
                  { text: '顺时针 90° 等价于沿主对角线交换 matrix[i][j] 和 matrix[j][i]，再把每一行左右翻转。' },
                ],
              },
              {
                cells: [
                  { text: '#240 搜索二维矩阵 II', bold: true },
                  { text: '右上角出发排行列' },
                  { text: '从 (0, n-1) 起步，当前值 > target 往左移一列，当前值 < target 往下移一行，时间 O(m + n)。' },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't6-pitfalls',
        num: '02',
        title: '写代码注意',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '#48 转置内层从 j = i + 1 开始：' }, '如果从 j = 0 开始，每个元素会被换两次等于原样没动。'],
            [{ strong: '#240 起点选右上角或左下角：' }, '只有这两个角满足“一个方向变小、另一个方向变大”，左上角和右下角无法做排除。'],
            [{ strong: '#54 单行/单列防重复走：' }, '四条边的循环条件都带 ', { code: 'res.size() < m * n' }, '，凑满元素立刻停下。'],
          ],
        },
      },
    ],
  },
];
