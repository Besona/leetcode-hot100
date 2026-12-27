import { GuideDocumentData } from '../../types';

export const TOPICS_PART_1: GuideDocumentData[] = [
  // 1. Hash
  {
    key: 'topic-1',
    topicId: 1,
    repProblemId: 49,
    badge: '专题 01 · 哈希表',
    title: '哈希表通用思维',
    subtitle: '空间换时间 · Key 设计 · 边查边存 · 起点剪枝',
    intro: [
      '哈希表是所有专题里最常用的“降维加速件”：只要暴力解法的瓶颈是',
      { strong: '反复查找“某值是否存在 / 在哪 / 归哪一组”' },
      '，就用 ',
      { code: 'HashMap / HashSet' },
      ' 把 O(n) 扫描压成 O(1)。',
    ],
    agenda: [
      '何时用 HashMap vs HashSet vs int[26]',
      '三大核心手法：边查边存、设计规范 Key、O(n) 起点剪枝',
      '专题 01 全题型对照（3 题）与避坑',
    ],
    sections: [
      {
        id: 't1-signal',
        num: '01',
        title: '题眼信号与选型逻辑',
        block: {
          type: 'formula',
          parts: [
            { text: 'O(n) 查找痛点', sub: '双重循环卡查询' },
            { text: '选容器', sub: '仅判存在用 Set / 带信息用 Map', accent: 'blue' },
            { text: '设计 Key', sub: '值 / 补数 / 排序规范串', accent: 'red' },
            { text: 'O(1) 命中', sub: '整体降至线性' },
          ],
          bullets: [
            ['只问“在不在 / 去重” → ', { term: 'HashSet' }, '；既要查存在又要记下标、频次或分组列表 → ', { code: 'HashMap' }, '。'],
            ['分组类问题的灵魂不是哈希本身，而是', { strong: '把等价对象归一成同一个唯一 Key' }, '（如异位词按字符排序当 Key）。'],
          ],
        },
      },
      {
        id: 't1-patterns',
        num: '02',
        title: 'Hot 100 本专题题型归类（3 题）',
        block: {
          type: 'table',
          table: {
            headers: ['题目', '核心容器', '破局关键手法'],
            rows: [
              {
                cells: [
                  { text: '#1 两数之和', bold: true },
                  { text: 'HashMap<值, 下标>', code: true },
                  { rich: [{ term: '先查后存' }, '：边查 ', { code: 'target - nums[i]' }, ' 边存当前下标，一次遍历过。'] },
                ],
              },
              {
                highlight: true,
                cells: [
                  { rich: [{ problem: 49 }], bold: true },
                  { text: 'HashMap<排序串, List>', code: true },
                  { rich: ['排序消除顺序当统一 Key，', { term: 'computeIfAbsent' }, ' 一行建组追加。'] },
                ],
              },
              {
                cells: [
                  { text: '#128 最长连续序列', bold: true },
                  { text: 'HashSet<Integer>', code: true },
                  { rich: ['要求 O(n) 禁排序；只从 ', { code: '!set.contains(x - 1)' }, ' 的起点向上数，每个数最多访问两次。'] },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't1-pitfalls',
        num: '03',
        title: '高频避坑与口诀',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '先查后存防自匹配：' }, '像 #1 这类配对题，务必先查补数再 put 当前元素，防止同一个元素被用两次。'],
            [{ strong: '返回 List 别直接 return map.values()：' }, { code: 'map.values()' }, ' 返回的是 Collection，必须包一层 ', { code: 'new ArrayList<>(map.values())' }, '。'],
            [{ strong: '起点去重遍历 Set 而非原数组：' }, '#128 遍历 ', { code: 'for (int x : set)' }, ' 而不是原数组 ', { code: 'nums' }, '，否则大量重复起点会导致退化超时！'],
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
    subtitle: '同向快慢 vs 相向对撞 · 单调性剪枝 · 排序去重组合拳',
    intro: [
      '双指针的核心不是背“两个变量怎么移”，而是想清',
      { strong: '“哪一侧的信息已经足够确定，可以安全移动而不漏最优解”' },
      '。想通边界确定性，移动规则自己就能推出来。',
    ],
    agenda: [
      '两大流派对比：同向快慢指针（原地整理） vs 相向对撞指针（两头夹逼）',
      '「排序 + 双指针」组合拳如何同时解锁单调性与去重',
      '专题 02 全题型对照（4 题）与避坑',
    ],
    sections: [
      {
        id: 't2-contrast',
        num: '01',
        title: '两大流派一眼分清',
        block: {
          type: 'contrast',
          lead: ['数组双指针只有两种骨架，先看题干要“原地整理”还是“两头配对/求最值”：'],
          columns: [
            {
              tag: '同向快慢指针',
              title: '原地筛选与重排',
              accent: 'blue',
              highlight: 'fast 探路 · slow 划界',
              sub: '空间 O(1) · 保持相对顺序',
              note: ['fast 扫全数组找“合格元素”，slow 指向下一个写入坑位；如 #283 移动零。'],
            },
            {
              tag: '相向对撞指针',
              title: '两头夹逼整批排除',
              accent: 'red',
              highlight: 'left = 0 · right = n - 1',
              sub: '依赖有序性或短板边界确定性',
              note: ['每次只挪确定不再更优的那一侧（和偏小移左、谁矮移谁），把 O(n²) 降成 O(n)。'],
            },
          ],
          rule: ['核心追问：', { strong: '“如果我移动这一侧，会不会漏掉更优答案？”' }, ' 答案是“绝不会”时，移动规则就成立。'],
        },
      },
      {
        id: 't2-table',
        num: '02',
        title: 'Hot 100 本专题题型归类（4 题）',
        block: {
          type: 'table',
          table: {
            headers: ['题目', '流派', '移动决策依据'],
            rows: [
              {
                cells: [
                  { text: '#283 移动零', bold: true },
                  { text: '快慢指针' },
                  { text: 'fast 遇到非零就与 slow 交换，slow 前移一格。' },
                ],
              },
              {
                cells: [
                  { text: '#11 盛水最多的容器', bold: true },
                  { text: '对撞指针' },
                  { text: '宽度在缩小，移动较高一侧面积必不增 → 每次只移动较矮一侧。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { rich: [{ problem: 15 }], bold: true },
                  { text: '排序 + 对撞指针' },
                  { rich: ['固定 ', { code: 'nums[i]' }, ' 降维成两数之和；和 < 0 移左、> 0 移右，配 ', { term: '三处去重' }, '。'] },
                ],
              },
              {
                cells: [
                  { text: '#42 接雨水', bold: true },
                  { text: '对撞指针' },
                  { text: '动态维护 leftMax/rightMax，矮侧水位已被对侧封顶确定 → 谁矮结算谁。' },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't2-pitfalls',
        num: '03',
        title: '高频避坑与口诀',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '去重绝不写进未命中分支：' }, '三数之和里仅在固定数 i 和命中 sum==0 后去重，避免跳过 ', { code: '[0,0,0]' }, '。'],
            [{ strong: '接雨水不要误以为看全局最大：' }, '只要 ', { code: 'leftMax < rightMax' }, '，左侧瓶颈就必是 ', { code: 'leftMax' }, '（右侧再高也不影响 min）。'],
            [{ strong: '组合+去重先想排序：' }, '看到“找配对/组合且结果不重复”，第一反应先 ', { code: 'Arrays.sort' }, '。'],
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
    subtitle: '连续区间右扩左缩 · 变长求最值 vs 定长比频次',
    intro: [
      '滑动窗口本质是',
      { strong: '维护一段满足条件的连续区间 [left, right]' },
      '。因为右指针只进不退、左指针单调不回退，每个元素最多进窗一次、出窗一次，硬把 O(n²) 压成 O(n)。',
    ],
    agenda: [
      '识别信号：连续子串/子数组 + 单调可扩展条件',
      '变长窗口（求最长/最短） vs 定长窗口（长度固定 k）',
      '专题 03 全题型对照（2 题）与避坑',
    ],
    sections: [
      {
        id: 't3-formula',
        num: '01',
        title: '万能四步骨架',
        block: {
          type: 'formula',
          parts: [
            { text: 'right++', sub: '新元素入窗', accent: 'blue' },
            { text: '更新状态', sub: 'Set / int[26] 增量改' },
            { text: 'while 缩窗', sub: '不合法/达标时移 left', accent: 'red' },
            { text: '更新答案', sub: '合法窗口记录最优' },
          ],
          bullets: [
            [{ strong: '求最长' }, '（如 ', { problem: 3 }, '）：窗口', { red: '不合法' }, '时 ', { code: 'while' }, ' 缩左，缩完立刻更新最大长度。'],
            [{ strong: '求最短' }, '（如 #76 最小覆盖子串）：窗口', { blue: '已达标' }, '时 ', { code: 'while' }, ' 缩左，边缩边更新最小长度。'],
            [{ strong: '定长窗' }, '（如 #438 字母异位词）：长度超过 k 就出掉 ', { code: 's[right - k]' }, '，达标即比对 ', { code: 'int[26]' }, '。'],
          ],
        },
      },
      {
        id: 't3-table',
        num: '02',
        title: 'Hot 100 本专题题型归类（2 题 + 联动 #76）',
        block: {
          type: 'table',
          table: {
            headers: ['题目', '窗口类型', '窗内维护结构'],
            rows: [
              {
                highlight: true,
                cells: [
                  { rich: [{ problem: 3 }], bold: true },
                  { text: '变长窗口（求最长）' },
                  { rich: [{ term: 'HashSet' }, ' 判重，遇重持续 ', { code: 'while' }, ' 删左。'] },
                ],
              },
              {
                cells: [
                  { text: '#438 找到所有字母异位词', bold: true },
                  { text: '定长窗口（长度 = p.len）' },
                  { rich: ['两个 ', { code: 'int[26]' }, ' 增量维护频次，', { code: 'Arrays.equals' }, ' O(26) 判定。'] },
                ],
              },
              {
                cells: [
                  { text: '#76 最小覆盖子串（专题 04）', bold: true },
                  { text: '变长窗口（求最短）' },
                  { rich: [{ code: 'int[128]' }, ' + ', { code: 'matched' }, ' 达标计数器，达标后尽量左缩。'] },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't3-pitfalls',
        num: '03',
        title: '高频避坑与口诀',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '缩窗必须用 while 而非 if：' }, '遇重复可能要连删好几个左侧字符才能把旧重复值挤出去（如 ', { code: '"abba"' }, '）。'],
            [{ strong: '数组含负数不能硬套滑窗：' }, '负数会破坏“扩张必增、收缩必减”的单调性，含负数的连续子数组求和请直接转 ', { topic: 4, label: '专题 04 前缀和' }, '！'],
            [{ strong: '长度公式别差 1：' }, '闭区间 ', { code: '[left, right]' }, ' 长度永远是 ', { code: 'right - left + 1' }, '。'],
          ],
        },
      },
    ],
  },

  // 4. 子串 (前缀和, 单调队列等)
  {
    key: 'topic-4',
    topicId: 4,
    repProblemId: 239,
    badge: '专题 04 · 子串进阶',
    title: '子串进阶通用思维（前缀和 · 单调队列 · 覆盖滑窗）',
    subtitle: '破除滑窗失效场景 · 区间和转差值 · 窗口最值增量维护',
    intro: [
      '当普通滑动窗口搞不定连续子数组/子串时（比如',
      { red: '数组含负数' },
      '或',
      { blue: '要实时问窗口里的最大值' },
      '），本专题给出三把进阶重武器：前缀和 + 哈希、单调队列、双计数覆盖滑窗。',
    ],
    agenda: [
      '三道题分别解决哪类“普通滑窗做不到”的痛点',
      '单调队列“存下标 + 双端淘汰”的标准范式',
      '专题 04 全题型对照（3 题）与避坑',
    ],
    sections: [
      {
        id: 't4-table',
        num: '01',
        title: '三大痛点 → 三把武器对照（3 题）',
        block: {
          type: 'table',
          table: {
            headers: ['题目', '为什么普通滑窗不够', '专属破局武器'],
            rows: [
              {
                cells: [
                  { text: '#560 和为 K 的子数组', bold: true },
                  { text: '含负数，窗口扩大和可能变小，无单调性' },
                  { rich: [{ term: '前缀和' }, ' + HashMap：找 ', { code: 'sum - k' }, ' 频次，初始化 ', { code: '(0, 1)' }, ' + ', { term: '先查后存' }, '。'] },
                ],
              },
              {
                highlight: true,
                cells: [
                  { rich: [{ problem: 239 }], bold: true },
                  { text: '单一变量记 max 在最大值滑出窗口后会失效' },
                  { rich: [{ term: '单调队列' }, '（', { term: 'ArrayDeque' }, ' 存下标）：队首出过期，队尾踢小值，队首永远最大。'] },
                ],
              },
              {
                cells: [
                  { text: '#76 最小覆盖子串', bold: true },
                  { text: '字符集含大小写且需 O(1) 判定是否全部覆盖' },
                  { rich: [{ code: 'int[128]' }, ' 记需求与窗口 + ', { code: 'needCount / matched' }, ' 达标后左缩。'] },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't4-pitfalls',
        num: '02',
        title: '高频避坑与口诀',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '前缀和别忘 map.put(0, 1)：' }, '否则从下标 0 开始恰好等于 k 的子数组会漏算；且必须先查 ', { code: 'sum - k' }, ' 再 put 当前 sum（防 k=0 自匹配空区间）。'],
            [{ strong: '单调队列一定存下标：' }, '既能用 ', { code: 'nums[idx]' }, ' 比大小，又能用 ', { code: 'peekFirst() < i - k + 1' }, ' 判断是否滑出窗口。'],
            [{ strong: '窗口形成后再录结果：' }, '#239 在 ', { code: 'i + 1 >= k' }, ' 时才往 ', { code: 'res[i - k + 1]' }, ' 写队首值。'],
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
    subtitle: '排序理顺 · 前后缀拆分 · 三次翻转 · 原地哈希置换',
    intro: [
      '普通数组题看着五花八门，其实底层就 ',
      { blue: '4 种高复用套路' },
      '：区间先排序、禁除法拆左右积、原地轮转靠三次翻转、O(1) 空间找缺失靠下标归位。',
    ],
    agenda: [
      '四大数组高阶技巧一张表吃透',
      '区间合并“先按左端点排 + 末尾补结算”细节',
      '专题 05 全题型对照（5 题）与避坑',
    ],
    sections: [
      {
        id: 't5-table',
        num: '01',
        title: 'Hot 100 本专题 5 题核心手法',
        block: {
          type: 'table',
          table: {
            headers: ['题目', '专属技巧', '一句话核心动作'],
            rows: [
              {
                cells: [
                  { text: '#53 最大子数组和', bold: true },
                  { text: 'Kadane / 贪心 DP' },
                  { text: '负前缀必拖后腿直接抛弃：cur = max(nums[i], cur + nums[i])。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { rich: [{ problem: 56 }], bold: true },
                  { text: '左端点排序 + 贪心合并' },
                  { rich: ['排序后只看 ', { code: 'curStart <= end' }, '：重叠扩右端，不重叠结算，循环尾补一刀。'] },
                ],
              },
              {
                cells: [
                  { text: '#189 轮转数组', bold: true },
                  { text: '三次原地翻转' },
                  { rich: [{ code: 'k %= n' }, ' 后：全翻转 → 翻前 k → 翻后 n-k，O(1) 空间搞定。'] },
                ],
              },
              {
                cells: [
                  { text: '#238 除自身以外数组的乘积', bold: true },
                  { text: '前缀积 × 后缀积' },
                  { text: '不能用除法（且怕 0）：结果数组先装左积，再倒扫乘右积。' },
                ],
              },
              {
                cells: [
                  { text: '#41 缺失的第一个正数', bold: true },
                  { text: '原地哈希置换' },
                  { rich: ['答案必在 [1, n+1]；while 把合法数 ', { code: 'x' }, ' 换到下标 ', { code: 'x - 1' }, '，首个错位即答案。'] },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't5-pitfalls',
        num: '02',
        title: '高频避坑与口诀',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '轮转必先取模：' }, '#189 的 k 可能大于数组长度 n，忘写 ', { code: 'k %= n' }, ' 必越界。'],
            [{ strong: '原地置换用 while 且判目标不相等：' }, '#41 交换条件必须带 ', { code: 'nums[nums[i] - 1] != nums[i]' }, '，否则遇重复数字死循环！'],
            [{ strong: '区间合并别漏最后一组：' }, '双变量暂存法退出循环后务必补 ', { code: 'mergeList.add(new int[]{start, end})' }, '。'],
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
    subtitle: '四边界收缩 · 原地首行首列标记 · 几何分解 · 右上角 Z 字搜索',
    intro: [
      '矩阵题不考花哨数据结构，专考',
      { strong: '“O(1) 原地空间”与“下标边界控制”' },
      '。记住 4 道代表题的 4 种视角，所有二维网格操作都能丝滑手撕。',
    ],
    agenda: [
      '四种经典矩阵建模视角',
      '单行/单列防越界与原地旋转公式',
      '专题 06 全题型对照（4 题）',
    ],
    sections: [
      {
        id: 't6-table',
        num: '01',
        title: 'Hot 100 本专题 4 题核心视角',
        block: {
          type: 'table',
          table: {
            headers: ['题目', '核心视角', '一秒记牢公式'],
            rows: [
              {
                cells: [
                  { text: '#73 矩阵置零', bold: true },
                  { text: '原地标记复用' },
                  { text: '用两个 boolean 先记首行/首列本来有没有 0，再用首行首列当其余行列的置零标记牌。' },
                ],
              },
              {
                highlight: true,
                cells: [
                  { rich: [{ problem: 54 }], bold: true },
                  { text: '四边界剥洋葱' },
                  { rich: [{ term: '边界收缩' }, '：右→下→左→上逐边收缩，每条边判 ', { code: 'res.size() < m * n' }, ' 防单行/单列重走。'] },
                ],
              },
              {
                cells: [
                  { text: '#48 旋转图像', bold: true },
                  { text: '几何操作拆解' },
                  { text: '顺时针 90° = 主对角线转置（swap [i][j] 与 [j][i]）+ 每行左右翻转。' },
                ],
              },
              {
                cells: [
                  { text: '#240 搜索二维矩阵 II', bold: true },
                  { text: '右上角抽象 BST' },
                  { text: '从右上角 (0, n-1) 出发：当前值 > target 往左，当前值 < target 往下，O(m+n)。' },
                ],
              },
            ],
          },
        },
      },
      {
        id: 't6-pitfalls',
        num: '02',
        title: '高频避坑与口诀',
        block: {
          type: 'checklist',
          rules: [
            [{ strong: '转置内层循环从 j = i + 1 开始：' }, '#48 如果从 j = 0 遍历全表，每个元素会换两次等于没换！'],
            [{ strong: 'Z 字搜索起点选右上或左下：' }, '只有右上/左下是一侧全变小、一侧全变大的“单调分岔口”，左上和右下无法排除行/列。'],
            [{ strong: '螺旋矩阵防单行/单列倒走：' }, '四条边每次迭代都带 ', { code: 'res.size() < m * n' }, ' 是最稳、最不易漏判的防越界写法。'],
          ],
        },
      },
    ],
  },
];
