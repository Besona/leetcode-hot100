import { GuideDocumentData } from '../../types';

export const BOUNDARY_RULES_GUIDE: GuideDocumentData = {
  key: 'boundary-rules',
  badge: '通用专题 03 · BOUNDARY & <=',
  title: '边界条件与 <= 等号专项',
  subtitle: '什么时候加等号、什么时候不能加 · 循环上界 n / n-1 / n-2 · ±1 推导原则与反例',
  intro: [
    '算法思路对了但代码挂在边界，九成出在两件事：',
    { strong: '循环/比较条件该不该加等号（< 还是 <=、> 还是 >=）' },
    '，以及 ',
    { strong: '下标需不需要 +1 / -1' },
    '。这页不靠死记，每个场景直接给出',
    { blue: '判断依据 + 写错会挂的最小反例' },
    '。',
  ],
  agenda: [
    '总原则：先问清楚「重合 / 相等的那一刻，有没有意义、该算哪一边？」',
    '二分查找的三个等号（while left <= right、nums[mid] >= value、旋转数组 <=）',
    '双指针、滑动窗口、单调栈/单调队列里的 < vs <= 与 > vs >=',
    '循环上界（n / n-1 / n-2）、区间合并、矩阵四边界与 DP 下标错位',
  ],
  sections: [
    {
      id: 'br-principle',
      num: '01',
      title: '判断等号加不加的通用问法',
      block: {
        type: 'formula',
        parts: [
          { text: '1. 问重合', sub: 'left == right 时还能不能算一个合法解？', accent: 'blue' },
          { text: '2. 问相等', sub: '值相等时，旧元素该留还是该淘汰？', accent: 'red' },
          { text: '3. 测极小例', sub: '立刻代 [x] 和 [x, y] 手走一遍' },
        ],
        bullets: [
          ['拿不准 ', { code: '<' }, ' 还是 ', { code: '<=' }, ' 时，直接代一个 ', { strong: '1 个元素或 2 个元素' }, ' 的输入（如 ', { code: '[5]' }, ' 或 ', { code: '[3, 1]' }, '），手算两步就能看出来要不要加等号。'],
          ['区间长度记住唯一公式：闭区间 ', { code: '[l, r]' }, ' 长度是 ', { code: 'r - l + 1' }, '；半开区间 ', { code: '[l, r)' }, ' 长度是 ', { code: 'r - l' }, '。'],
        ],
      },
    },
    {
      id: 'br-bsearch',
      num: '02',
      title: '战场 ①：二分查找的三个等号',
      block: {
        type: 'table',
        table: {
          lead: ['统一使用左闭右闭 ', { code: '[left, right]' }, ' 区间时，所有等号都由区间定义直接推出：'],
          headers: ['位置', '正确写法', '写错会挂什么用例', '背后原因'],
          rows: [
            {
              highlight: true,
              cells: [
                { text: '循环条件（闭区间）', bold: true },
                { text: 'while (left <= right)', code: true, accent: 'blue', nowrap: true },
                { text: '单元素 nums = [8], target = 8', code: true },
                { text: '闭区间 [left, right] 在 left == right 时还剩 1 个元素没检查，不加 = 会漏掉它。' },
              ],
            },
            {
              cells: [
                { text: '找左边界 lowerBound（#34/#35）', bold: true },
                { text: 'if (nums[mid] >= value) right = mid - 1;', code: true, accent: 'blue' },
                { text: 'nums = [5,8,8], target = 8', code: true },
                { text: '要找“第一个 >=”，遇到相等说明左边可能还有，必须把等号归到收缩 right 这一侧。' },
              ],
            },
            {
              highlight: true,
              cells: [
                { text: '旋转数组判左半有序（#33）', bold: true },
                { text: 'if (nums[left] <= nums[mid])', code: true, accent: 'red' },
                { text: '2 元素 nums = [3, 1], target = 1', code: true },
                { text: '只剩 2 个数时 mid == left，nums[left] == nums[mid]；漏掉 = 会误判左半无序！' },
              ],
            },
            {
              cells: [
                { text: '旋转数组找最小值（#153）', bold: true },
                { text: 'while (left < right) + right = mid', code: true, accent: 'blue' },
                { text: '任意输入（加 = 会死循环）' },
                { text: '分支里有 right = mid 没减 1，当 left == right 时已锁定唯一答案，若写 <= 会死循环。' },
              ],
            },
          ],
          note: [
            '记住配对铁律：只要分支里同时有 ',
            { code: 'left = mid + 1' },
            ' 和 ',
            { code: 'right = mid - 1' },
            '，配 ',
            { code: 'while (left <= right)' },
            '；只要有一侧写成 ',
            { code: 'right = mid' },
            '（不减 1），配 ',
            { code: 'while (left < right)' },
            ' 防死循环。',
          ],
        },
      },
    },
    {
      id: 'br-pointers',
      num: '03',
      title: '战场 ②：双指针与滑动窗口',
      block: {
        type: 'table',
        table: {
          headers: ['场景', '正确写法', '写错反例', '原因'],
          rows: [
            {
              cells: [
                { text: '对撞双指针配对（#11 / #15）', bold: true },
                { text: 'while (left < right)', code: true, accent: 'blue', nowrap: true },
                { text: 'nums = [0, 0] 配 2 个不同下标' },
                { text: '题目要求两个不同元素（i != j），left == right 时指向同一个元素，不能配对。' },
              ],
            },
            {
              cells: [
                { text: '接雨水 / 荷兰国旗（#42 / #75）', bold: true },
                { text: 'while (mid <= right)', code: true, accent: 'blue', nowrap: true },
                { text: '#75 nums = [2, 0, 1]' },
                { text: '#75 中 right 指向尚未检查区域的右边界，mid == right 那个元素还没分类，必须进循环检查。' },
              ],
            },
            {
              highlight: true,
              cells: [
                { text: '滑动窗口右指针上界（#3 / #76）', bold: true },
                { text: 'for (int right = 0; right < s.length(); right++)', code: true, accent: 'red' },
                { text: '单字符 s = "a"（写 length-1 直接返回 0）' },
                { text: '右指针必须走到最后一个字符下标 s.length() - 1。' },
              ],
            },
            {
              cells: [
                { text: '定长窗口形成 & 队首过期（#239）', bold: true },
                { text: '过期：peekFirst() < i - k + 1；录结果：i + 1 >= k', code: true, accent: 'blue' },
                { text: 'k = 3, i = 2 时窗口刚凑齐 [0, 1, 2]' },
                { text: '当前闭区间窗口是 [i - k + 1, i]，严格小于左边界 i - k + 1（即 <= i - k）才算过期。' },
              ],
            },
          ],
        },
      },
    },
    {
      id: 'br-mono',
      num: '04',
      title: '战场 ③：单调栈 vs 单调队列（> 还是 >=，<= 还是 <）',
      block: {
        type: 'contrast',
        lead: ['单调结构最容易纠结“遇到相等的值到底弹不弹栈/队”，直接看业务语义：'],
        columns: [
          {
            tag: '单调栈 #739 每日温度',
            title: '严格大于 >（相等不弹）',
            accent: 'blue',
            highlight: 'temperatures[i] > temperatures[stack.peek()]',
            sub: '问的是“更高”温度，一样热不算升温',
            note: ['如果写成 ', { code: '>=' }, '，连续两天都是 75° 会误判“等了 1 天升温”，所以绝对不能加等号。'],
          },
          {
            tag: '单调队列 #239 滑动窗口最大值',
            title: '小于等于 <=（相等也要弹）',
            accent: 'red',
            highlight: 'nums[deque.peekLast()] <= nums[i]',
            sub: '新来的相等元素更晚过期，旧的毫无保留价值',
            note: ['旧下标既不比新元素大，还比新元素更早滑出窗口，直接从队尾淘汰掉，队列更短更干净。'],
          },
        ],
        rule: ['通用判断：', { strong: '问“严格更大/更小”就不带等号；如果相等时新元素彻底支配旧元素（或需要严格去重边界），就带等号。' }],
      },
    },
    {
      id: 'br-loop-dp',
      num: '05',
      title: '战场 ④：循环上界、区间合并、矩阵与 DP 下标',
      block: {
        type: 'table',
        table: {
          headers: ['场景', '正确写法', '为什么不能改'],
          rows: [
            {
              cells: [
                { text: '三数之和外层循环（#15）', bold: true },
                { text: 'i < nums.length - 2', code: true, accent: 'blue', nowrap: true },
                { text: '固定数后面至少还要留 left 和 right 两个位置。' },
              ],
            },
            {
              highlight: true,
              cells: [
                { text: '跳跃游戏 II（#45）', bold: true },
                { text: 'i < nums.length - 1', code: true, accent: 'red', nowrap: true },
                { text: '走到最后一个下标 n - 1 时已经到达终点不需要再跳；如果写 i < n，撞到 curEnd == n - 1 会多算 1 步。' },
              ],
            },
            {
              cells: [
                { text: '合并区间重叠判断（#56）', bold: true },
                { text: 'intervals[i][0] <= end', code: true, accent: 'blue', nowrap: true },
                { text: '题目明确 [1,4] 和 [4,5] 端点相接算重叠，必须带 =。' },
              ],
            },
            {
              cells: [
                { text: '螺旋矩阵四条边（#54）', bold: true },
                { text: 'j <= right && res.size() < total', code: true, accent: 'blue' },
                { text: '四边界都是闭区间端点，所以走边全用 <= / >=；每条边加 res.size() < total 防止单行/单列越界。' },
              ],
            },
            {
              cells: [
                { text: 'DP 多开空状态（#72 / #322）', bold: true },
                { text: 'new int[m + 1][n + 1]，循环 i <= m，取字符 i - 1', code: true, accent: 'blue' },
                { text: 'dp[i] 表示前 i 个字符（0 表示空串），数组下标到 m 为止，所以循环必须 <= m，回查原串必减 1。' },
              ],
            },
            {
              cells: [
                { text: '链表快慢指针判空（#141/#142）', bold: true },
                { text: 'while (fast != null && fast.next != null)', code: true, accent: 'blue' },
                { text: '每次 fast 要走两步 fast.next.next，必须先保 fast 非空再保 fast.next 非空（顺序不能反）。' },
              ],
            },
          ],
        },
      },
    },
  ],
};
