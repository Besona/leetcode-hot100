import { ProblemHandout } from '../../types';

export const BATCH_02_PROBLEMS: ProblemHandout[] = [
  // 7. 链表 -> #160 相交链表
  {
    id: 160,
    topicId: 7,
    title: '相交链表',
    enTitle: 'Intersection of Two Linked Lists',
    difficulty: '简单',
    timeComplexity: 'O(m + n)',
    spaceComplexity: 'O(1)',
    tags: ['链表', '双指针', '路径对齐'],
    brief: {
      summary: [
        '给定两个无环单链表的头节点 ',
        { code: 'headA' },
        ' 和 ',
        { code: 'headB' },
        '，返回两链表相交的起始节点；不相交则返回 ',
        { code: 'null' },
        '，且不能修改原链表结构。',
      ],
      example: {
        input: 'listA = [4,1,8,4,5], listB = [5,0,1,8,4,5]（在节点 8 相交）',
        output: '节点 8',
        note: '两链表从节点 8 开始共享后续节点 8 → 4 → 5。',
      },
      constraints: ['1 ≤ m, n ≤ 3 × 10⁴', '链表中不存在环', '返回后需保持链表原结构'],
    },
    code: {
      approach: '双指针路径对齐（消除长度差）',
      java: `public class Solution {
    public ListNode getIntersectionNode(ListNode headA, ListNode headB) {
        if (headA == null || headB == null) return null;

        // 1. 双指针分别从两个表头出发
        ListNode pA = headA, pB = headB;

        // 2. 走完自身后切向对方表头，消除长度差
        while (pA != pB) {
            pA = (pA == null) ? headB : pA.next;
            pB = (pB == null) ? headA : pB.next;
        }
        return pA;
    }
}`,
      complexityNote: [
        '设两链表长度分别为 m 和 n：时间 ',
        { strong: 'O(m + n)' },
        '；空间 ',
        { strong: 'O(1)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '两链表在交点之前的长度通常不等，直接同步往后走没法同时到达交点。设 A 独有段长 ',
        { code: 'a' },
        '、B 独有段长 ',
        { code: 'b' },
        '、公共段长 ',
        { code: 'c' },
        '，第 2 块让 ',
        { code: 'pA' },
        ' 走完 A 后切去走 B（总步数 ',
        { code: 'a + c + b' },
        '），',
        { code: 'pB' },
        ' 走完 B 后切去走 A（总步数 ',
        { code: 'b + c + a' },
        '），路程拉齐后有交点时必然同时走到交点。',
      ],
      [
        '切换表头的判断很容易写错：',
        { red: '必须判断 pA == null 再切去 headB，不能写 pA.next == null' },
        '。当两链表不相交时，两个指针需要各走到一次末尾的 ',
        { code: 'null' },
        '，才能在 ',
        { code: 'pA == pB == null' },
        ' 时退出循环并返回 ',
        { code: 'null' },
        '；如果写成 ',
        { code: 'pA.next == null' },
        '，两指针会在尾节点直接跳转，永远碰不到 ',
        { code: 'null' },
        ' 而死循环。',
      ],
      [
        '循环条件 ',
        { code: 'pA != pB' },
        ' 比较的是',
        { red: '节点对象引用，不能比较节点值 val' },
        '，因为相交指共享同一个内存节点，值相同的两个独立节点不算相交。整个过程只移动两个临时指针，不改链表结构，也省掉了先求长度或开哈希表的额外空间。',
      ],
    ],
    dataStructures: {
      relatedDs: 'linked-list',
      methods: [
        {
          method: 'pA = (pA == null) ? headB : pA.next',
          structure: '双指针路径拼接',
          action: '走完当前链表后切换到另一条表头',
          complexity: 'O(1)',
          tip: ['逻辑上等价于遍历 ', { code: 'A + B' }, ' 与 ', { code: 'B + A' }, '，无交点时同步停在 ', { code: 'null' }, '。'],
        },
        {
          method: 'pA != pB',
          structure: 'ListNode',
          action: '按对象引用判断是否为同一节点',
          complexity: 'O(1)',
          tip: ['不要写成 ', { code: 'pA.val != pB.val' }, '，不同节点的值允许相同。'],
        },
      ],
    },
  },

  // 7. 链表 -> #206 反转链表
  {
    id: 206,
    topicId: 7,
    title: '反转链表',
    enTitle: 'Reverse Linked List',
    difficulty: '简单',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    tags: ['链表', '三指针', '迭代'],
    brief: {
      summary: [
        '给定单链表的头节点 ',
        { code: 'head' },
        '，将链表原地反转并返回新的头节点。',
      ],
      example: {
        input: 'head = [1, 2, 3, 4, 5]',
        output: '[5, 4, 3, 2, 1]',
        note: '原表头 1 变成尾节点指向 null，原表尾 5 成为新表头。',
      },
      constraints: ['0 ≤ n ≤ 5000（可能为空链表）', '-5000 ≤ Node.val ≤ 5000', '优先 O(1) 迭代实现'],
    },
    code: {
      approach: '三指针原地迭代反转',
      java: `class Solution {
    public ListNode reverseList(ListNode head) {
        ListNode prev = null;
        ListNode cur = head;

        while (cur != null) {
            // 1. 暂存后继节点，避免改向后断链
            ListNode next = cur.next;

            // 2. 反转当前指针并同步前移
            cur.next = prev;
            prev = cur;
            cur = next;
        }
        return prev;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（单趟遍历）；空间 ',
        { strong: 'O(1)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '反转单链表要把每个节点的 ',
        { code: 'next' },
        ' 改指向它的前驱，所以用 ',
        { code: 'cur' },
        ' 指向当前待处理节点，',
        { code: 'prev' },
        ' 记录它的前一个节点。原表头反转后会成为新表尾且指向 ',
        { code: 'null' },
        '，因此 ',
        { code: 'prev' },
        ' 初始设为 ',
        { code: 'null' },
        '，同时也自然兼容空链表输入。',
      ],
      [
        '循环内第 1 块 ',
        { code: 'ListNode next = cur.next' },
        ' 用来保住剩下的链表，',
        { red: '必须在 cur.next = prev 之前执行' },
        '，否则改完指向后后续节点全部失去引用。第 2 块改完指向后依次推进 ',
        { code: 'prev = cur' },
        ' 和 ',
        { code: 'cur = next' },
        '，两句顺序也不能反，否则 ',
        { code: 'prev' },
        ' 会跳过当前节点。',
      ],
      [
        '循环结束时 ',
        { code: 'cur' },
        ' 已经越过原表尾变成 ',
        { code: 'null' },
        '，而 ',
        { code: 'prev' },
        ' 正好停在原链表最后一个节点（即新表头），所以最后',
        { red: '必须返回 prev，不要返回 cur' },
        '。这套四行模板在 #234 回文链表和 #25 K 个一组翻转链表中会直接复用。',
      ],
    ],
    dataStructures: {
      relatedDs: 'linked-list',
      methods: [
        {
          method: 'ListNode next = cur.next;',
          structure: '断链保护',
          action: '修改指针前保存原后继节点',
          complexity: 'O(1)',
          tip: ['任何修改 ', { code: 'node.next' }, ' 且后续还需遍历的操作，都要先存后继。'],
        },
        {
          method: 'cur.next = prev; prev = cur; cur = next;',
          structure: '三指针滚动',
          action: '原地逐节点掉转指向',
          complexity: 'O(1)',
          tip: ['循环退出时 ', { code: 'prev' }, ' 是反转后的新头节点。'],
        },
      ],
    },
  },

  // 7. 链表 -> #234 回文链表
  {
    id: 234,
    topicId: 7,
    title: '回文链表',
    enTitle: 'Palindrome Linked List',
    difficulty: '简单',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    tags: ['链表', '快慢指针', '反转链表'],
    brief: {
      summary: [
        '给定单链表的头节点 ',
        { code: 'head' },
        '，判断该链表是否为回文链表，进阶要求 O(n) 时间和 O(1) 额外空间。',
      ],
      example: {
        input: 'head = [1, 2, 2, 1]',
        output: 'true',
        note: '反转右半段 [2, 1] 得 [1, 2]，与左半段逐位相等。',
      },
      constraints: ['1 ≤ n ≤ 10⁵', '0 ≤ Node.val ≤ 9', '进阶：O(n) 时间、O(1) 空间'],
    },
    code: {
      approach: '快慢指针找中点 + 反转右半段比对',
      java: `class Solution {
    public boolean isPalindrome(ListNode head) {
        if (head == null || head.next == null) return true;

        // 1. 快慢指针定位中点，奇数长度跳过正中节点
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        if (fast != null) slow = slow.next;

        // 2. 原地反转右半段链表
        ListNode right = reverse(slow);
        ListNode left = head;

        // 3. 左右两半同步向后比对
        while (right != null) {
            if (left.val != right.val) return false;
            left = left.next;
            right = right.next;
        }
        return true;
    }

    private ListNode reverse(ListNode head) {
        ListNode prev = null, cur = head;
        while (cur != null) {
            ListNode next = cur.next;
            cur.next = prev;
            prev = cur;
            cur = next;
        }
        return prev;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（找中点、反转、比对各走 n/2 步）；空间 ',
        { strong: 'O(1)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '数组判回文可以用 ',
        { term: '对撞双指针' },
        ' 从两头往中间扫，单链表不能向前退，先拷贝到数组又要花 O(n) 空间。为了在 O(1) 空间内完成，把过程拆成三段：找中点、原地反转右半段、再同时从表头和反转后的右半段表头往后比对。',
      ],
      [
        '第 1 块快 2 慢 1 找中点，',
        { code: 'while (fast != null && fast.next != null)' },
        ' 保证 ',
        { code: 'fast.next.next' },
        ' 不抛空指针。循环结束时可以靠 ',
        { code: 'fast' },
        ' 区分长度奇偶：偶数个节点（如 ',
        { code: '1→2→2→1' },
        '）',
        { code: 'fast' },
        ' 落在 ',
        { code: 'null' },
        '，',
        { code: 'slow' },
        ' 刚好在右半段起点；奇数个节点（如 ',
        { code: '1→2→3→2→1' },
        '）',
        { code: 'fast' },
        ' 停在尾节点，',
        { code: 'slow' },
        ' 停在正中间的 ',
        { code: '3' },
        '，因此',
        { red: '必须加 if (fast != null) slow = slow.next 跳过中点' },
        '。',
      ],
      [
        '第 2 块复用 #206 的 ',
        { code: 'reverse' },
        ' 反转右半段后，第 3 块逐个比较 ',
        { code: 'left.val' },
        ' 和 ',
        { code: 'right.val' },
        '。注意终止条件',
        { red: '必须写 while (right != null)，不能写 while (left != null)' },
        '——前半段尾节点没有和后面的节点断开，',
        { code: 'left' },
        ' 会多走，而 ',
        { code: 'right' },
        ' 严格只覆盖右半段，走到 ',
        { code: 'null' },
        ' 就比对完毕。如果面试要求不改动原链表结构，返回前再对右半段调用一次 ',
        { code: 'reverse' },
        ' 复原即可。',
      ],
    ],
    dataStructures: {
      relatedDs: 'linked-list',
      methods: [
        {
          method: 'while (fast != null && fast.next != null)',
          structure: '快慢指针找中点',
          action: '快 2 慢 1 定位后半段起点',
          complexity: 'O(n)',
          tip: ['两层判空顺序不能反，避免访问 ', { code: 'null.next' }, '。'],
        },
        {
          method: 'if (fast != null) slow = slow.next;',
          structure: '奇偶中点修正',
          action: '奇数长度时跳过无需比对的正中节点',
          complexity: 'O(1)',
          tip: ['偶数退出时 ', { code: 'fast == null' }, '，奇数退出时 ', { code: 'fast' }, ' 指向尾节点。'],
        },
      ],
    },
  },

  // 7. 链表 -> #141 环形链表
  {
    id: 141,
    topicId: 7,
    title: '环形链表',
    enTitle: 'Linked List Cycle',
    difficulty: '简单',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    tags: ['链表', '快慢指针', 'Floyd判圈'],
    brief: {
      summary: [
        '给定单链表的头节点 ',
        { code: 'head' },
        '，判断链表中是否存在环（沿 ',
        { code: 'next' },
        ' 指针能再次回到之前访问过的节点）。',
      ],
      example: {
        input: 'head = [3, 2, 0, -4], pos = 1',
        output: 'true',
        note: '尾节点 -4 的 next 指向下标 1 的节点 2，构成环。',
      },
      constraints: ['0 ≤ n ≤ 10⁴', 'pos 仅用于评测构造环，不作为参数传入', '进阶：O(1) 额外空间'],
    },
    code: {
      approach: 'Floyd 快慢指针判圈',
      java: `public class Solution {
    public boolean hasCycle(ListNode head) {
        if (head == null || head.next == null) return false;

        // 1. 快慢指针同起点出发
        ListNode slow = head, fast = head;

        // 2. 快指针走 2 步、慢指针走 1 步，有环必相遇
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) return true;
        }
        return false;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（有环时慢指针入环后一圈内被追上）；空间 ',
        { strong: 'O(1)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '用 ',
        { term: 'HashSet' },
        ' 存访问过的节点可以判环，但要花 O(n) 空间。这里用 ',
        { term: 'Floyd判圈' },
        ' 把空间降到 O(1)：',
        { code: 'slow' },
        ' 每次走 1 步，',
        { code: 'fast' },
        ' 每次走 2 步。无环时 ',
        { code: 'fast' },
        ' 会先走到 ',
        { code: 'null' },
        '；有环时两指针都进入环内，每轮相对距离缩短 1 步，快指针不会跳过慢指针，最终一定相遇。',
      ],
      [
        '第 2 块循环条件',
        { red: '必须写成 fast != null && fast.next != null' },
        '，两层判空缺一不可且顺序不能颠倒，这样无环链表走到末尾时 ',
        { code: 'fast.next.next' },
        ' 才不会抛空指针。开头特判 ',
        { code: 'head == null || head.next == null' },
        ' 排除了空链表和无环单节点；若单节点指向自身，',
        { code: 'head.next' },
        ' 不为空，会正常进循环并在首轮返回 ',
        { code: 'true' },
        '。',
      ],
      [
        '因为 ',
        { code: 'slow' },
        ' 和 ',
        { code: 'fast' },
        ' 都从 ',
        { code: 'head' },
        ' 起步，',
        { red: '必须先移动再判断 slow == fast' },
        '，不能把 ',
        { code: 'slow != fast' },
        ' 直接当 ',
        { code: 'while' },
        ' 条件（否则循环一次都不执行）。另外判等直接比对象引用 ',
        { code: 'slow == fast' },
        '，不要比 ',
        { code: 'val' },
        '。',
      ],
    ],
    dataStructures: {
      relatedDs: 'linked-list',
      methods: [
        {
          method: 'while (fast != null && fast.next != null)',
          structure: '快慢指针循环条件',
          action: '安全执行 fast = fast.next.next',
          complexity: 'O(1)',
          tip: ['必须先判 ', { code: 'fast != null' }, ' 再判 ', { code: 'fast.next != null' }, '。'],
        },
        {
          method: 'slow == fast',
          structure: 'ListNode',
          action: '按引用判断两指针是否落到同一节点',
          complexity: 'O(1)',
          tip: ['节点值允许重复，判相遇必须比较对象地址。'],
        },
      ],
    },
  },

  // 7. 链表 -> #142 环形链表 II
  {
    id: 142,
    topicId: 7,
    title: '环形链表 II',
    enTitle: 'Linked List Cycle II',
    difficulty: '中等',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    tags: ['链表', 'Floyd判圈', '数学推导'],
    brief: {
      summary: [
        '给定单链表的头节点 ',
        { code: 'head' },
        '，返回链表开始入环的第一个节点；若无环则返回 ',
        { code: 'null' },
        '，且不允许修改链表。',
      ],
      example: {
        input: 'head = [3, 2, 0, -4], pos = 1',
        output: '索引 1 的节点（值为 2）',
        note: '尾节点 -4 指向节点 2，节点 2 是环的入口。',
      },
      constraints: ['0 ≤ n ≤ 10⁴', '不允许修改链表', '进阶：O(1) 额外空间'],
    },
    code: {
      approach: 'Floyd 快慢指针判圈 + 同速二次相遇定位入口',
      java: `public class Solution {
    public ListNode detectCycle(ListNode head) {
        ListNode slow = head, fast = head;

        // 1. 快 2 慢 1 探测有环并定位首次相遇点
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) break;
        }

        // 2. 确认退出原因：快指针走到底则无环
        if (fast == null || fast.next == null) return null;

        // 3. 一针回表头，两针同速再遇即入环点
        fast = head;
        while (fast != slow) {
            fast = fast.next;
            slow = slow.next;
        }
        return fast;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（两阶段步数均不超过 n）；空间 ',
        { strong: 'O(1)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '本题在 #141 判环的基础上进一步求入环节点，需要完整跑完 ',
        { term: 'Floyd判圈' },
        ' 的两个阶段。第 1 块用快 2 慢 1 找到环内首次相遇点后只 ',
        { code: 'break' },
        ' 退出，',
        { red: '不要在这里直接 return fast' },
        '，首次相遇点通常落在环中间，不一定在入口。',
      ],
      [
        '第 2 块区分第 1 块退出是因为相遇还是走到了链表尾。这里',
        { red: '要写 if (fast == null || fast.next == null) return null，不要写 if (slow != fast)' },
        '：如果输入为空链表或单个无环节点，第 1 块根本不会进入循环，此时 ',
        { code: 'slow' },
        ' 和 ',
        { code: 'fast' },
        ' 仍等于 ',
        { code: 'head' },
        '，单判 ',
        { code: 'slow != fast' },
        ' 会误判成有环。',
      ],
      [
        '第 3 块把 ',
        { code: 'fast' },
        ' 放回表头 ',
        { code: 'head' },
        '，和停在相遇点的 ',
        { code: 'slow' },
        ' 同速各走 1 步，再次相遇就是入口。设表头到入口距离为 ',
        { code: 'x' },
        '、入口到首次相遇点为 ',
        { code: 'y' },
        '、相遇点绕回入口为 ',
        { code: 'z' },
        '，首次相遇时 ',
        { code: '2(x + y) = x + y + n(y + z)' },
        '，化简得 ',
        { code: 'x = (n - 1)(y + z) + z' },
        '，说明从表头走 ',
        { code: 'x' },
        ' 步到入口，刚好等于从相遇点走 ',
        { code: 'z' },
        ' 步（外加绕环若干整圈）回到入口。',
      ],
    ],
    dataStructures: {
      relatedDs: 'linked-list',
      methods: [
        {
          method: 'if (fast == null || fast.next == null) return null;',
          structure: '无环退出校验',
          action: '准确识别无环及空/单节点输入',
          complexity: 'O(1)',
          tip: ['比 ', { code: 'slow != fast' }, ' 更稳妥，天然覆盖未进入首轮循环的边界。'],
        },
        {
          method: 'fast = head; while (fast != slow)',
          structure: '同速二次相遇',
          action: '表头与相遇点同步前移锁定入环口',
          complexity: 'O(n)',
          tip: ['若环入口就是 ', { code: 'head' }, '（', { code: 'pos = 0' }, '），循环不执行直接返回 ', { code: 'head' }, '。'],
        },
      ],
    },
  },

  // 7. 链表 -> #21 合并两个有序链表
  {
    id: 21,
    topicId: 7,
    title: '合并两个有序链表',
    enTitle: 'Merge Two Sorted Lists',
    difficulty: '简单',
    timeComplexity: 'O(m + n)',
    spaceComplexity: 'O(1)',
    tags: ['链表', '哨兵节点', '归并'],
    brief: {
      summary: [
        '将两个升序单链表 ',
        { code: 'list1' },
        ' 和 ',
        { code: 'list2' },
        ' 拼接合并为一个新的升序链表并返回。',
      ],
      example: {
        input: 'list1 = [1, 2, 4], list2 = [1, 3, 4]',
        output: '[1, 1, 2, 3, 4, 4]',
        note: '直接复用原节点，每轮把值较小的表头接到新链表尾部。',
      },
      constraints: ['0 ≤ 链表长度 ≤ 50', '-100 ≤ Node.val ≤ 100', '两链表均按非递减顺序排列'],
    },
    code: {
      approach: '哨兵节点 + 双指针尾插迭代',
      java: `class Solution {
    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {
        // 1. 建哨兵节点锚定表头，cur 作移动尾指针
        ListNode dummy = new ListNode(-1);
        ListNode cur = dummy;

        // 2. 双指针比大小，较小节点尾插
        while (list1 != null && list2 != null) {
            if (list1.val <= list2.val) {
                cur.next = list1;
                list1 = list1.next;
            } else {
                cur.next = list2;
                list2 = list2.next;
            }
            cur = cur.next;
        }

        // 3. 剩余非空链表整段接在末尾
        cur.next = (list1 != null) ? list1 : list2;
        return dummy.next;
    }
}`,
      complexityNote: [
        '设两链表长度为 m、n：时间 ',
        { strong: 'O(m + n)' },
        '；空间 ',
        { strong: 'O(1)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '合并前无法确定新链表头来自 ',
        { code: 'list1' },
        ' 还是 ',
        { code: 'list2' },
        '，两者还可能为空。第 1 块先建 ',
        { term: '哨兵节点' },
        ' ',
        { code: 'dummy' },
        ' 锚住表头，再用 ',
        { code: 'cur' },
        ' 作为尾指针向后拼接，最后返回 ',
        { code: 'dummy.next' },
        '。注意',
        { red: '不要直接移动 dummy 本身' },
        '，否则拼完就找不到表头。',
      ],
      [
        '第 2 块用 ',
        { code: 'while (list1 != null && list2 != null)' },
        ' 保证两指针都非空再比较节点值：挑值更小的一侧挂到 ',
        { code: 'cur.next' },
        ' 并前进该侧指针，每轮结束',
        { red: '别漏掉 cur = cur.next' },
        ' 更新尾指针。判断写 ',
        { code: '<=' },
        ' 可以在值相等时保持 ',
        { code: 'list1' },
        ' 在前的相对顺序。',
      ],
      [
        '循环退出时最多只剩一条链表非空，且剩余部分本身有序，第 3 块直接执行 ',
        { code: 'cur.next = (list1 != null) ? list1 : list2' },
        ' 整段挂上，不用再写循环逐个搬运。相比递归版本（空间 O(m + n) 且长链表有栈溢出风险），迭代写法是 O(1) 空间，也是 #148 排序链表和 #23 合并 K 个链表直接复用的子过程。',
      ],
    ],
    dataStructures: {
      relatedDs: 'linked-list',
      methods: [
        {
          method: 'ListNode dummy = new ListNode(-1); ListNode cur = dummy;',
          structure: '哨兵节点 + 尾指针',
          action: '统一构造新链表的头节点与尾插操作',
          complexity: 'O(1)',
          tip: [{ code: 'dummy' }, ' 始终不动，', { code: 'cur' }, ' 负责向后推进，最后返回 ', { code: 'dummy.next' }, '。'],
        },
        {
          method: 'cur.next = (list1 != null) ? list1 : list2;',
          structure: '剩余链表整段挂接',
          action: 'O(1) 接上未耗尽的有序尾部',
          complexity: 'O(1)',
          tip: ['两链表都空时结果也是 ', { code: 'null' }, '，无需额外判空。'],
        },
      ],
    },
  },

  // 7. 链表 -> #2 两数相加
  {
    id: 2,
    topicId: 7,
    title: '两数相加',
    enTitle: 'Add Two Numbers',
    difficulty: '中等',
    timeComplexity: 'O(max(m, n))',
    spaceComplexity: 'O(1)',
    tags: ['链表', '哨兵节点', '进位模拟'],
    brief: {
      summary: [
        '两个非空链表按逆序存储两个非负整数的各位数字，以相同逆序返回表示两数之和的新链表。',
      ],
      example: {
        input: 'l1 = [2, 4, 3], l2 = [5, 6, 4]',
        output: '[7, 0, 8]',
        note: '对应 342 + 465 = 807，个位在表头可直接从低位往高位逐位相加。',
      },
      constraints: ['1 ≤ 链表长度 ≤ 100（超出 long 范围）', '0 ≤ Node.val ≤ 9', '除 0 外不含前导零'],
    },
    code: {
      approach: '哨兵节点 + 进位逐位模拟',
      java: `class Solution {
    public ListNode addTwoNumbers(ListNode l1, ListNode l2) {
        // 1. 哨兵节点收集结果，carry 记录进位
        ListNode dummy = new ListNode(-1);
        ListNode cur = dummy;
        int carry = 0;

        // 2. 任一链表未耗尽或仍有进位时继续计算
        while (l1 != null || l2 != null || carry != 0) {
            int sum = carry;
            if (l1 != null) {
                sum += l1.val;
                l1 = l1.next;
            }
            if (l2 != null) {
                sum += l2.val;
                l2 = l2.next;
            }

            // 3. 写入当前位并更新向高位的进位
            carry = sum / 10;
            cur.next = new ListNode(sum % 10);
            cur = cur.next;
        }
        return dummy.next;
    }
}`,
      complexityNote: [
        '设两链表长度为 m、n：时间 ',
        { strong: 'O(max(m, n))' },
        '；不计返回的结果链表，额外空间 ',
        { strong: 'O(1)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '链表最长可达 100 位，远超 ',
        { code: 'long' },
        ' 上限，不能转成整数直接加。题目按个位在前的逆序存放，刚好和手算竖式加法的顺序一致，不需要反转。第 1 块用 ',
        { term: '哨兵节点' },
        ' ',
        { code: 'dummy' },
        ' 和尾指针 ',
        { code: 'cur' },
        ' 收集新建的结果节点，',
        { code: 'carry' },
        ' 保存上一位产生的进位。',
      ],
      [
        '第 2 块循环条件把 ',
        { code: 'l1 != null || l2 != null' },
        ' 和 ',
        { red: 'carry != 0' },
        ' 写在一起，这是最容易漏掉的边界：比如 ',
        { code: '[9,9] + [9,9]' },
        '，两条链表都走完后 ',
        { code: 'carry' },
        ' 还是 1，漏掉 ',
        { code: 'carry != 0' },
        ' 就会丢掉最高位的 ',
        { code: '1' },
        '。循环内对 ',
        { code: 'l1' },
        ' 和 ',
        { code: 'l2' },
        ' 各自单独判空再取值后移，同时兼容了两链表不等长和最后只剩进位的情况。',
      ],
      [
        '第 3 块拆分 ',
        { code: 'sum' },
        ' 时注意别把除法和取余写反：',
        { red: 'sum % 10 写入当前新节点，sum / 10 赋给下一轮的 carry' },
        '。挂接新节点后记得推进 ',
        { code: 'cur = cur.next' },
        '，循环结束返回 ',
        { code: 'dummy.next' },
        '。',
      ],
    ],
    dataStructures: {
      relatedDs: 'linked-list',
      methods: [
        {
          method: 'while (l1 != null || l2 != null || carry != 0)',
          structure: '循环终止条件',
          action: '统一处理不等长链表与最高位进位',
          complexity: 'O(max(m, n))',
          tip: ['把 ', { code: 'carry != 0' }, ' 放进循环条件，省去循环后再单独补进位节点。'],
        },
        {
          method: 'carry = sum / 10; cur.next = new ListNode(sum % 10);',
          structure: '竖式进位拆分',
          action: '分离当前个位与下一位进位',
          complexity: 'O(1)',
          tip: ['两节点加进位最大为 ', { code: '9 + 9 + 1 = 19' }, '，进位只可能是 0 或 1。'],
        },
      ],
    },
  },

  // 7. 链表 -> #19 删除链表的倒数第 N 个结点
  {
    id: 19,
    topicId: 7,
    title: '删除链表的倒数第 N 个结点',
    enTitle: 'Remove Nth Node From End of List',
    difficulty: '中等',
    timeComplexity: 'O(L)',
    spaceComplexity: 'O(1)',
    tags: ['链表', '快慢指针', '哨兵节点'],
    brief: {
      summary: [
        '给定单链表头节点 ',
        { code: 'head' },
        ' 和整数 ',
        { code: 'n' },
        '，删除倒数第 ',
        { code: 'n' },
        ' 个节点并返回新表头，进阶要求一趟扫描实现。',
      ],
      example: {
        input: 'head = [1, 2, 3, 4, 5], n = 2',
        output: '[1, 2, 3, 5]',
        note: '倒数第 2 个节点是 4，定位到前驱 3 后直接跳过 4。',
      },
      constraints: ['1 ≤ L ≤ 30', '1 ≤ n ≤ L（可能删掉头节点）', '进阶：一趟扫描'],
    },
    code: {
      approach: '哨兵节点 + 固定间距快慢指针（一趟扫描）',
      java: `class Solution {
    public ListNode removeNthFromEnd(ListNode head, int n) {
        // 1. 挂哨兵节点，消除删除头节点的特判
        ListNode dummy = new ListNode(-1);
        dummy.next = head;
        ListNode fast = dummy, slow = dummy;

        // 2. fast 先走 n + 1 步，与 slow 拉开固定间距
        for (int i = 0; i <= n; i++) {
            fast = fast.next;
        }

        // 3. 快慢指针同速前进，fast 触底时 slow 停在待删前驱
        while (fast != null) {
            fast = fast.next;
            slow = slow.next;
        }

        // 4. 跳过目标节点
        slow.next = slow.next.next;
        return dummy.next;
    }
}`,
      complexityNote: [
        '设链表长度为 L：时间 ',
        { strong: 'O(L)' },
        '（一趟扫描）；空间 ',
        { strong: 'O(1)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '删除单链表节点需要修改它前驱的 ',
        { code: 'next' },
        '，如果要删的是头节点（例如 ',
        { code: 'head = [1], n = 1' },
        '），原头节点没有前驱。第 1 块挂上 ',
        { term: '哨兵节点' },
        ' ',
        { code: 'dummy' },
        ' 并让 ',
        { code: 'fast' },
        '、',
        { code: 'slow' },
        ' 都从 ',
        { code: 'dummy' },
        ' 出发，把删头节点和删中间节点统一起来。收尾时',
        { red: '必须返回 dummy.next，不能返回原 head' },
        '，否则删掉头节点时会把旧头返回。',
      ],
      [
        '第 2 块让 ',
        { code: 'fast' },
        ' 先行拉开间距，循环条件',
        { red: '必须写 i <= n（共走 n + 1 步）' },
        '。题目保证 ',
        { code: '1 ≤ n ≤ L' },
        '，从 ',
        { code: 'dummy' },
        ' 出发走 ',
        { code: 'n + 1' },
        ' 步最多正好落到末尾 ',
        { code: 'null' },
        '，不会越界。如果误写成 ',
        { code: 'i < n' },
        ' 只走 ',
        { code: 'n' },
        ' 步，最后 ',
        { code: 'slow' },
        ' 会停在待删节点本身，没法直接删除。',
      ],
      [
        '第 3 块保持两针间距同步往后移动，',
        { code: 'fast' },
        ' 走到 ',
        { code: 'null' },
        ' 时，',
        { code: 'slow' },
        ' 刚好停在倒数第 ',
        { code: 'n + 1' },
        ' 个节点（待删节点的前驱）。第 4 块用 ',
        { code: 'slow.next = slow.next.next' },
        ' 摘掉目标节点，一趟遍历就完成了定位和删除。',
      ],
    ],
    dataStructures: {
      relatedDs: 'linked-list',
      methods: [
        {
          method: 'ListNode dummy = new ListNode(-1); dummy.next = head;',
          structure: '哨兵节点',
          action: '为头节点提供合法前驱',
          complexity: 'O(1)',
          tip: ['删头节点时 ', { code: 'slow' }, ' 停在 ', { code: 'dummy' }, '，执行 ', { code: 'dummy.next = head.next' }, '。'],
        },
        {
          method: 'for (int i = 0; i <= n; i++) fast = fast.next;',
          structure: '定距快慢指针',
          action: '建立 n + 1 步前置偏移',
          complexity: 'O(n)',
          tip: ['配合 ', { code: 'while (fast != null)' }, ' 使用；若只走 ', { code: 'n' }, ' 步，下方循环需改为 ', { code: 'while (fast.next != null)' }, '。'],
        },
      ],
    },
  },

  // 7. 链表 -> #24 两两交换链表中的节点
  {
    id: 24,
    topicId: 7,
    title: '两两交换链表中的节点',
    enTitle: 'Swap Nodes in Pairs',
    difficulty: '中等',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    tags: ['链表', '哨兵节点', '三指针'],
    brief: {
      summary: [
        '给定单链表 ',
        { code: 'head' },
        '，两两交换相邻的节点并返回新表头，要求直接交换节点指针而不能只改节点值。',
      ],
      example: {
        input: 'head = [1, 2, 3, 4]',
        output: '[2, 1, 4, 3]',
        note: '成对相邻节点互换位置，奇数长度时末尾单节点保持不变。',
      },
      constraints: ['0 ≤ n ≤ 100', '不能只修改 Node.val，必须调整节点指针'],
    },
    code: {
      approach: '哨兵节点 + 三指针逐对交换',
      java: `class Solution {
    public ListNode swapPairs(ListNode head) {
        // 1. 建哨兵节点，prev 始终指向当前待交换对的前驱
        ListNode dummy = new ListNode(0);
        dummy.next = head;
        ListNode prev = dummy;

        // 2. 后面至少有两个节点时执行三步重连
        while (prev.next != null && prev.next.next != null) {
            ListNode first = prev.next;
            ListNode second = prev.next.next;

            prev.next = second;
            first.next = second.next;
            second.next = first;

            // 3. 交换后 first 落在后位，成为下一对的前驱
            prev = first;
        }
        return dummy.next;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '；空间 ',
        { strong: 'O(1)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '交换第一对节点会让原第 2 个节点成为新表头，所以第 1 块先挂 ',
        { term: '哨兵节点' },
        ' ',
        { code: 'dummy' },
        '，让 ',
        { code: 'prev' },
        ' 从 ',
        { code: 'dummy' },
        ' 起步。每一轮都统一交换 ',
        { code: 'prev' },
        ' 后面的两个节点 ',
        { code: 'first' },
        ' 和 ',
        { code: 'second' },
        '，空链表或单节点链表直接跳过循环返回 ',
        { code: 'dummy.next' },
        '。',
      ],
      [
        '第 2 块循环条件 ',
        { code: 'prev.next != null && prev.next.next != null' },
        ' 确保后面至少有两个节点（先判 ',
        { code: 'prev.next' },
        ' 防止空指针）。三行重连把 ',
        { code: 'prev → first → second → next' },
        ' 改为 ',
        { code: 'prev → second → first → next' },
        '，其中',
        { red: 'first.next = second.next 必须写在 second.next = first 之前' },
        '：如果写反，',
        { code: 'second.next' },
        ' 会先被改成 ',
        { code: 'first' },
        '，原后续链表丢失并形成两节点死环。',
      ],
      [
        '第 3 块更新前驱指针时容易看混：交换完成后 ',
        { code: 'second' },
        ' 在前、',
        { code: 'first' },
        ' 在后，所以下一对的前驱要写成 ',
        { red: 'prev = first，不要误写成 prev = second' },
        '。相比递归解法（O(n) 调用栈空间），三指针迭代把额外空间压到了 O(1)。',
      ],
    ],
    dataStructures: {
      relatedDs: 'linked-list',
      methods: [
        {
          method: 'while (prev.next != null && prev.next.next != null)',
          structure: '成对存在检查',
          action: '确保后续至少两个节点再交换',
          complexity: 'O(1)',
          tip: ['奇数长度链表最后剩下 1 个节点时自动退出循环。'],
        },
        {
          method: 'prev.next = second; first.next = second.next; second.next = first;',
          structure: '三步节点交换',
          action: '原地调换相邻两节点并保住后续链',
          complexity: 'O(1)',
          tip: ['先让 ', { code: 'first.next' }, ' 接住 ', { code: 'second.next' }, '，再把 ', { code: 'second.next' }, ' 指回 ', { code: 'first' }, '。'],
        },
      ],
    },
  },

  // 7. 链表 -> #25 K 个一组翻转链表
  {
    id: 25,
    topicId: 7,
    title: 'K 个一组翻转链表',
    enTitle: 'Reverse Nodes in k-Group',
    difficulty: '困难',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    tags: ['链表', '分组反转', '哨兵节点'],
    brief: {
      summary: [
        '给定单链表 ',
        { code: 'head' },
        ' 和正整数 ',
        { code: 'k' },
        '，每 ',
        { code: 'k' },
        ' 个节点一组进行翻转并返回新表头，末尾不足 ',
        { code: 'k' },
        ' 个的节点保持原序。',
      ],
      example: {
        input: 'head = [1, 2, 3, 4, 5], k = 3',
        output: '[3, 2, 1, 4, 5]',
        note: '前 3 个节点反转为 3 → 2 → 1，剩余 4 → 5 不足 3 个保持原序。',
      },
      constraints: ['1 ≤ k ≤ n ≤ 5000', '不能只修改节点值，需实际改指针', '进阶：O(1) 额外空间'],
    },
    code: {
      approach: '哨兵节点 + 探路断链分组反转',
      java: `class Solution {
    public ListNode reverseKGroup(ListNode head, int k) {
        ListNode dummy = new ListNode(0);
        dummy.next = head;
        ListNode pre = dummy, end = dummy;

        while (end.next != null) {
            // 1. 探路走 k 步定位当前组尾，不足 k 个直接结束
            for (int i = 0; i < k && end != null; i++) {
                end = end.next;
            }
            if (end == null) break;

            // 2. 记录本组起点与下组起点，切断本组尾部
            ListNode start = pre.next;
            ListNode next = end.next;
            end.next = null;

            // 3. 反转本组并重新接回前后链表
            pre.next = reverse(start);
            start.next = next;

            // 4. 推进 pre 与 end 到本组新尾，准备下一组
            pre = start;
            end = pre;
        }
        return dummy.next;
    }

    private ListNode reverse(ListNode head) {
        ListNode prev = null, cur = head;
        while (cur != null) {
            ListNode next = cur.next;
            cur.next = prev;
            prev = cur;
            cur = next;
        }
        return prev;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（每个节点在探路和反转中各访问一次）；空间 ',
        { strong: 'O(1)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '这题把 #24 两两交换推广到每 ',
        { code: 'k' },
        ' 个一组，并要求末尾不足 ',
        { code: 'k' },
        ' 个时保留原序。开头建 ',
        { term: '哨兵节点' },
        ' ',
        { code: 'dummy' },
        ' 处理第一组反转后的表头变动，用 ',
        { code: 'pre' },
        ' 守住当前组的前驱，用 ',
        { code: 'end' },
        ' 向前探路定位当前组尾。',
      ],
      [
        '第 1 块让 ',
        { code: 'end' },
        ' 走 ',
        { code: 'k' },
        ' 步，',
        { code: 'for' },
        ' 循环里',
        { red: '必须带 && end != null' },
        '，这样剩余不足 ',
        { code: 'k' },
        ' 个时 ',
        { code: 'end' },
        ' 落到 ',
        { code: 'null' },
        ' 就直接 ',
        { code: 'break' },
        '，末尾保持原样。第 2 块先保存 ',
        { code: 'start = pre.next' },
        ' 和 ',
        { code: 'next = end.next' },
        '，再',
        { red: '执行 end.next = null 切断当前组' },
        '；如果不断开，第 3 块的 ',
        { code: 'reverse(start)' },
        ' 会一路把后面所有节点全部反转。',
      ],
      [
        '第 3 块调用 #206 的 ',
        { code: 'reverse(start)' },
        ' 拿到本组新表头并接到 ',
        { code: 'pre.next' },
        '；原起点 ',
        { code: 'start' },
        ' 反转后变成当前组的尾节点，用 ',
        { code: 'start.next = next' },
        ' 接回下一组。第 4 块把 ',
        { code: 'pre' },
        ' 移到 ',
        { code: 'start' },
        ' 后，',
        { red: '别漏掉 end = pre 重置探路指针' },
        '，否则 ',
        { code: 'end' },
        ' 还停在本组新表头位置，下一轮步数会全乱。',
      ],
    ],
    dataStructures: {
      relatedDs: 'linked-list',
      methods: [
        {
          method: 'for (int i = 0; i < k && end != null; i++) end = end.next;',
          structure: '分组探路',
          action: '确认当前组是否凑满 k 个节点',
          complexity: 'O(k)',
          tip: ['跳出后检查 ', { code: 'end == null' }, ' 即可决定是否保留剩余原序。'],
        },
        {
          method: 'end.next = null; pre.next = reverse(start); start.next = next;',
          structure: '断链反转再接回',
          action: '隔离当前子链反转并重新挂回主链',
          complexity: 'O(k)',
          tip: ['反转后 ', { code: 'start' }, ' 成为新尾节点，刚好接上 ', { code: 'next' }, ' 并作为下组 ', { code: 'pre' }, '。'],
        },
      ],
    },
  },

  // 7. 链表 -> #138 随机链表的复制
  {
    id: 138,
    topicId: 7,
    title: '随机链表的复制',
    enTitle: 'Copy List with Random Pointer',
    difficulty: '中等',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    tags: ['链表', '原地拼接拆分', '深拷贝'],
    brief: {
      summary: [
        '给定每个节点带额外 ',
        { code: 'random' },
        ' 指针的链表，构造并返回其深拷贝：所有新节点的 ',
        { code: 'next' },
        ' 和 ',
        { code: 'random' },
        ' 只能指向新链表，且不能破坏原链表。',
      ],
      example: {
        input: 'head = [[7,null],[13,0],[11,4],[10,2],[1,0]]',
        output: '[[7,null],[13,0],[11,4],[10,2],[1,0]]',
        note: '每个拷贝节点的值与 random 目标索引与原链表一致，且全是新对象。',
      },
      constraints: ['0 ≤ n ≤ 1000', 'random 可为 null 或指向任意节点', '必须保持原链表结构不变'],
    },
    code: {
      approach: '原地拼接 + 拆分（O(1) 额外空间）',
      java: `class Solution {
    public Node copyRandomList(Node head) {
        if (head == null) return null;

        // 1. 每个原节点后紧邻插入拷贝：原1 -> 新1 -> 原2 -> 新2
        Node p = head;
        while (p != null) {
            Node copy = new Node(p.val);
            copy.next = p.next;
            p.next = copy;
            p = copy.next;
        }

        // 2. 借助邻接位置设置拷贝节点的 random 指针
        p = head;
        while (p != null) {
            if (p.random != null) {
                p.next.random = p.random.next;
            }
            p = p.next.next;
        }

        // 3. 将交织链表拆分为原链表与新链表
        Node dummy = new Node(-1);
        Node cur = dummy;
        p = head;
        while (p != null) {
            cur.next = p.next;
            cur = cur.next;
            p.next = cur.next;
            p = p.next;
        }
        return dummy.next;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n)' },
        '（三轮线性遍历）；不计返回的拷贝链表，额外空间 ',
        { strong: 'O(1)' },
        '。',
      ],
    },
    walkthrough: [
      [
        '深拷贝的难点在于遍历到某个节点时，它的 ',
        { code: 'random' },
        ' 目标节点可能还没新建。常规做法是用 ',
        { code: 'HashMap<Node, Node>' },
        ' 存“原节点 → 新节点”映射（空间 O(n)）；为了把额外空间降到 O(1)，第 1 块直接把每个拷贝节点插在原节点后面，拼出 ',
        { code: '原1 → 新1 → 原2 → 新2' },
        ' 的交织链表。插入时先写 ',
        { code: 'copy.next = p.next' },
        ' 再改 ',
        { code: 'p.next = copy' },
        '，最后按 ',
        { code: 'p = copy.next' },
        ' 跳到下一个原节点。',
      ],
      [
        '拼接完成后，任意原节点 ',
        { code: 'x' },
        ' 的拷贝就是 ',
        { code: 'x.next' },
        '。第 2 块每次跨两步（',
        { code: 'p = p.next.next' },
        '）只停在原节点上，把拷贝节点的随机指针设为 ',
        { code: 'p.next.random = p.random.next' },
        '。这里',
        { red: '必须先判断 if (p.random != null)' },
        '，否则遇到 ',
        { code: 'random == null' },
        ' 的节点直接访问 ',
        { code: 'p.random.next' },
        ' 会抛空指针。',
      ],
      [
        '第 3 块用 ',
        { term: '哨兵节点' },
        ' ',
        { code: 'dummy' },
        ' 依次摘出拷贝节点，同时恢复原链表的 ',
        { code: 'next' },
        '。这里很容易偷懒出错：',
        { red: '必须先执行 p.next = cur.next 复原原链表，不能省掉它直接写 p = cur.next' },
        '——只跳指针虽然能把新链表连出来，但原节点仍指向拷贝节点，原链表结构被破坏，评测会直接判错。',
      ],
    ],
    dataStructures: {
      relatedDs: 'linked-list',
      methods: [
        {
          method: 'copy.next = p.next; p.next = copy; p = copy.next;',
          structure: '原地交织插入',
          action: '把拷贝节点紧贴挂在原节点后方',
          complexity: 'O(1)',
          tip: ['用物理邻接代替 ', { code: 'HashMap' }, '，省去 O(n) 映射表。'],
        },
        {
          method: 'p.next.random = p.random.next;',
          structure: '邻接定位拷贝',
          action: 'O(1) 找到 random 目标对应的新节点',
          complexity: 'O(1)',
          tip: ['调用前必须检查 ', { code: 'p.random != null' }, '。'],
        },
        {
          method: 'cur.next = p.next; cur = cur.next; p.next = cur.next; p = p.next;',
          structure: '双链拆分复原',
          action: '摘出新链并完整恢复原链表结构',
          complexity: 'O(1)',
          tip: ['最后一步 ', { code: 'cur.next' }, ' 为 ', { code: 'null' }, '，新链表末尾自然收口，原链表也同步断开指向新节点。'],
        },
      ],
    },
  },

  // 7. 链表 -> #148 排序链表
  {
    id: 148,
    topicId: 7,
    title: '排序链表',
    enTitle: 'Sort List',
    difficulty: '中等',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(log n)',
    tags: ['链表', '归并排序', '快慢指针'],
    brief: {
      summary: [
        '给定单链表头节点 ',
        { code: 'head' },
        '，将其按升序排列并返回排序后的链表，要求 O(n log n) 时间复杂度。',
      ],
      example: {
        input: 'head = [4, 2, 1, 3]',
        output: '[1, 2, 3, 4]',
        note: '快慢指针切成 [4, 2] 和 [1, 3]，递归排好后合并成升序链表。',
      },
      constraints: ['0 ≤ n ≤ 5 × 10⁴', '-10⁵ ≤ Node.val ≤ 10⁵', '要求 O(n log n) 时间'],
    },
    code: {
      approach: '自顶向下归并排序（找左中点断链 + 合并）',
      java: `class Solution {
    public ListNode sortList(ListNode head) {
        // 1. 递归出口：空链表或单节点已有序
        if (head == null || head.next == null) return head;

        // 2. 快慢指针定位左中点并切断成两半
        ListNode slow = head, fast = head.next;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        ListNode rightHead = slow.next;
        slow.next = null;

        // 3. 递归排序左右两半并合并
        ListNode left = sortList(head);
        ListNode right = sortList(rightHead);
        return merge(left, right);
    }

    // 4. 复用 #21 合并两个有序链表
    private ListNode merge(ListNode l1, ListNode l2) {
        ListNode dummy = new ListNode(0);
        ListNode cur = dummy;
        while (l1 != null && l2 != null) {
            if (l1.val <= l2.val) {
                cur.next = l1;
                l1 = l1.next;
            } else {
                cur.next = l2;
                l2 = l2.next;
            }
            cur = cur.next;
        }
        cur.next = (l1 != null) ? l1 : l2;
        return dummy.next;
    }
}`,
      complexityNote: [
        '时间 ',
        { strong: 'O(n log n)' },
        '（递归树高 log n，每层合并 O(n)）；空间 ',
        { strong: 'O(log n)' },
        '（递归调用栈）。',
      ],
    },
    walkthrough: [
      [
        '链表无法 O(1) 随机访问下标，快排和堆排都不顺手；归并排序只需拆分和有序合并，且链表合并只改 ',
        { code: 'next' },
        ' 指针，不像数组归并那样需要 O(n) 临时数组。整个函数按分治拆成三步：找中点切开、递归排两半、合并有序链表。',
      ],
      [
        '第 2 块找中点有两个最容易导致栈溢出的坑：一是',
        { red: 'fast 必须从 head.next 出发，不能从 head 出发' },
        '。当只剩 2 个节点（如 ',
        { code: '4 → 2' },
        '）时，如果 ',
        { code: 'fast' },
        ' 也从 ',
        { code: 'head' },
        ' 出发，循环会走一步把 ',
        { code: 'slow' },
        ' 推到第 2 个节点 ',
        { code: '2' },
        '，切完后左半仍是 ',
        { code: '4 → 2' },
        '、右半为 ',
        { code: 'null' },
        '，',
        { code: 'sortList(head)' },
        ' 会无限递归；令 ',
        { code: 'fast = head.next' },
        ' 才能让偶数节点时 ',
        { code: 'slow' },
        ' 停在前半段末尾（左中点）。二是存完 ',
        { code: 'rightHead = slow.next' },
        ' 后',
        { red: '务必写 slow.next = null 断链' },
        '，否则左半仍连着右半，同样无限递归。',
      ],
      [
        '第 3、4 块递归排完两半后，用 ',
        { term: '哨兵节点' },
        ' 复用 #21 的双指针合并即可。如果面试官追问 O(1) 空间的进阶做法，补充自底向上的迭代归并思路：子链表步长 ',
        { code: 'subLength' },
        ' 按 ',
        { code: '1, 2, 4, ...' },
        ' 翻倍，每轮两两切分合并，消掉递归栈。',
      ],
    ],
    dataStructures: {
      relatedDs: 'linked-list',
      methods: [
        {
          method: 'ListNode slow = head, fast = head.next;',
          structure: '快慢找左中点',
          action: '偶数长度时停在前半段末尾',
          complexity: 'O(n)',
          tip: ['与 #234 找右半起点的 ', { code: 'fast = head' }, ' 不同，归并拆分必须找左中点。'],
        },
        {
          method: 'ListNode rightHead = slow.next; slow.next = null;',
          structure: '中点断链',
          action: '把原链表拆成两条独立子链',
          complexity: 'O(1)',
          tip: ['漏写 ', { code: 'slow.next = null' }, ' 会让左递归持续处理原长度链表直到栈溢出。'],
        },
      ],
    },
  },

  // 7. 链表 -> #23 合并 K 个升序链表
  {
    id: 23,
    topicId: 7,
    title: '合并 K 个升序链表',
    enTitle: 'Merge k Sorted Lists',
    difficulty: '困难',
    timeComplexity: 'O(N log K)',
    spaceComplexity: 'O(log K)',
    tags: ['链表', '分治合并', '归并'],
    brief: {
      summary: [
        '给定包含 ',
        { code: 'k' },
        ' 个升序单链表的数组 ',
        { code: 'lists' },
        '，将所有链表合并为一个升序链表并返回。',
      ],
      example: {
        input: 'lists = [[1,4,5], [1,3,4], [2,6]]',
        output: '[1, 1, 2, 3, 4, 4, 5, 6]',
        note: '折半配对合并：先合并前两条，再与第三条归并。',
      },
      constraints: ['0 ≤ k ≤ 10⁴（数组可能为空或含空链表）', '总节点数 N ≤ 10⁴', '每条链表均按升序排列'],
    },
    code: {
      approach: '分治两两合并（复用 #21 有序合并）',
      java: `class Solution {
    public ListNode mergeKLists(ListNode[] lists) {
        if (lists == null || lists.length == 0) return null;
        return mergeRange(lists, 0, lists.length - 1);
    }

    // 1. 分治：折半合并 lists[left..right] 区间内的链表
    private ListNode mergeRange(ListNode[] lists, int left, int right) {
        if (left == right) return lists[left];

        int mid = left + (right - left) / 2;
        ListNode l1 = mergeRange(lists, left, mid);
        ListNode l2 = mergeRange(lists, mid + 1, right);
        return mergeTwoLists(l1, l2);
    }

    // 2. 复用 #21 合并两个有序链表
    private ListNode mergeTwoLists(ListNode l1, ListNode l2) {
        ListNode dummy = new ListNode(0);
        ListNode cur = dummy;
        while (l1 != null && l2 != null) {
            if (l1.val <= l2.val) {
                cur.next = l1;
                l1 = l1.next;
            } else {
                cur.next = l2;
                l2 = l2.next;
            }
            cur = cur.next;
        }
        cur.next = (l1 != null) ? l1 : l2;
        return dummy.next;
    }
}`,
      complexityNote: [
        '设总节点数为 N、链表数为 K：时间 ',
        { strong: 'O(N log K)' },
        '；空间 ',
        { strong: 'O(log K)' },
        '（递归调用栈，优于小顶堆的 O(K)）。',
      ],
    },
    walkthrough: [
      [
        '如果拿第 1 条链表顺序和后面的逐条合并，前面合成的长链表会在后续每一轮被反复重扫，总时间退化到 O(NK)。第 1 块改用分治两两配对，链表数量按 ',
        { code: 'K → K/2 → ... → 1' },
        ' 折半，总共只需 ',
        { code: 'log K' },
        ' 轮，每轮每个节点只参与一次合并，总时间降为 O(N log K)，空间也只有递归栈的 O(log K)。',
      ],
      [
        '入口的 ',
        { red: 'if (lists == null || lists.length == 0) return null 不能省' },
        '，否则空数组会把 ',
        { code: 'right = -1' },
        ' 传给 ',
        { code: 'mergeRange' },
        '，永远命中不了 ',
        { code: 'left == right' },
        ' 导致栈溢出。拆分点用 ',
        { term: '防溢出中点' },
        ' 分成 ',
        { code: '[left, mid]' },
        ' 和 ',
        { code: '[mid + 1, right]' },
        '，单元素区间直接返回 ',
        { code: 'lists[left]' },
        '（即便某项是 ',
        { code: 'null' },
        ' 空链表，下方合并函数也能直接兼容）。',
      ],
      [
        '第 2 块用 ',
        { term: '哨兵节点' },
        ' 原样复用 #21 的双指针合并。面试时也可以补充另一种等价方案：用 ',
        { term: 'PriorityQueue' },
        ' 小顶堆维护 K 条链表的当前头节点，每次弹出最小节点并把它的 ',
        { code: 'next' },
        ' 入堆（时间同为 O(N log K)、空间 O(K)），注意初始化入堆前要跳过 ',
        { code: 'null' },
        ' 链表，并用 ',
        { term: '比较器防溢出' },
        ' 写比较器。',
      ],
    ],
    dataStructures: {
      relatedDs: 'linked-list',
      methods: [
        {
          method: 'mergeRange(lists, left, mid) / mergeRange(lists, mid + 1, right)',
          structure: '区间折半分治',
          action: '把 K 路合并拆成 log K 轮两两归并',
          complexity: 'O(N log K)',
          tip: ['递归出口 ', { code: 'left == right' }, ' 直接返回单条链表，兼容 ', { code: 'null' }, ' 项。'],
        },
        {
          method: 'mergeTwoLists(l1, l2)',
          structure: '哨兵节点尾插',
          action: '原地合并两条升序链表',
          complexity: 'O(m + n)',
          tip: ['与 #21 写法完全一致，额外空间 O(1)。'],
        },
      ],
    },
  },
];
