import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';

const PROJECT_ROOT = '/Users/besona/Desktop/Projects/leetcode-hot100';
const VAULT_ROOT = '/Users/besona/Desktop/Study/LeetCodeReview';

const GLOBAL_FILE_NAMES = {
  'cross-topic': '01-跨专题通用思维',
  'coding-pitfalls': '02-Java写代码避坑手册',
  'boundary-rules': '03-边界条件与等号专项',
  'init-sentinels': '04-初始化与哨兵值技巧',
  'recursion-design': '05-递归与回溯通用设计',
};

const DS_FILE_NAMES = {
  'array-string': '01-数组与字符串',
  'map-set': '02-HashMap与HashSet',
  'stack-queue': '03-栈与队列-ArrayDeque',
  heap: '04-堆-PriorityQueue',
  'linked-list': '05-链表操作原语',
  'tree-graph': '06-二叉树与图',
};

const GLOSSARY_FILE = '00-术语与API速查词典';

function sanitizeFileName(name) {
  return name.replace(/[\\/:*?"<>|]/g, '-').replace(/\s+/g, ' ').trim();
}

function sanitizeTag(tag) {
  return tag
    .replace(/\s+/g, '')
    .replace(/[()（）·,&+]/g, '')
    .replace(/\//g, '-')
    .replace(/^(\d+)$/, 'n$1');
}

function pad3(n) {
  return String(n).padStart(3, '0');
}

function escapeTableCell(str) {
  return String(str).replace(/\n/g, '<br>').replace(/(?<!\\)\|/g, '\\|');
}

function makeWikiLink(target, alias, inTable = false) {
  if (!alias || alias === target) return `[[${target}]]`;
  return inTable ? `[[${target}\\|${alias}]]` : `[[${target}|${alias}]]`;
}

function yamlStr(val) {
  return JSON.stringify(String(val));
}

function writeFileEnsure(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content.replace(/\n{3,}/g, '\n\n').trimEnd() + '\n', 'utf8');
}

async function main() {
  const server = await createServer({
    root: PROJECT_ROOT,
    logLevel: 'silent',
    server: { middlewareMode: true },
    appType: 'custom',
  });

  try {
    const catalog = await server.ssrLoadModule('/src/data/catalog.ts');
    const glossaryMod = await server.ssrLoadModule('/src/data/glossary.ts');
    const guidesMod = await server.ssrLoadModule('/src/data/guides/index.ts');
    const dsMod = await server.ssrLoadModule('/src/data/ds/index.ts');
    const topicsMod = await server.ssrLoadModule('/src/data/topics/index.ts');
    const problemsMod = await server.ssrLoadModule('/src/data/problems/index.ts');

    const { TOPICS, TOPIC_MAP, PROBLEMS_CATALOG, PROBLEM_ENTRY_MAP, getLeetCodeUrl } = catalog;
    const { GLOSSARY } = glossaryMod;
    const { ALL_GLOBAL_GUIDES } = guidesMod;
    const { ALL_DS_GUIDES } = dsMod;
    const { ALL_TOPIC_GUIDES } = topicsMod;
    const { ALL_PROBLEMS, PROBLEM_MAP } = problemsMod;

    // Build canonical filename lookup for every problem & topic
    const problemFileName = {};
    for (const p of PROBLEMS_CATALOG) {
      problemFileName[p.id] = sanitizeFileName(`${pad3(p.id)}-${p.title}`);
    }
    const topicFolderName = {};
    const topicGuideFileName = {};
    for (const t of TOPICS) {
      topicFolderName[t.id] = sanitizeFileName(`${t.num}-${t.name}`);
      topicGuideFileName[t.id] = sanitizeFileName(`00-${t.name}通用思维`);
    }

    function linkInlineProblemRefs(str, inTable = false) {
      if (!str || !str.includes('#')) return str;
      return str.replace(/#(\d{1,4})(?!\d)/g, (full, digits) => {
        const num = Number(digits);
        const fname = problemFileName[num];
        if (!fname) return full;
        return makeWikiLink(fname, full, inTable);
      });
    }

    function renderRich(parts, inTable = false) {
      if (!parts) return '';
      const out = parts
        .map((part) => {
          if (typeof part === 'string') return linkInlineProblemRefs(part, inTable);
          if ('term' in part) {
            const def = GLOSSARY[part.term];
            const label = def ? def.term : part.term;
            return makeWikiLink(`${GLOSSARY_FILE}#${label}`, label, inTable);
          }
          if ('strong' in part) return `**${part.strong}**`;
          if ('blue' in part) return `**${part.blue}**`;
          if ('red' in part) return `**${part.red}**`;
          if ('code' in part) return `\`${part.code}\``;
          if ('problem' in part) {
            const entry = PROBLEM_ENTRY_MAP[part.problem];
            const fname = problemFileName[part.problem];
            const label = part.label || (entry ? `#${entry.id} ${entry.title}` : `#${part.problem}`);
            return fname ? makeWikiLink(fname, label, inTable) : label;
          }
          if ('topic' in part) {
            const t = TOPIC_MAP[part.topic];
            const fname = topicGuideFileName[part.topic];
            const label = part.label || (t ? `专题 ${t.num} · ${t.name}` : `专题 ${part.topic}`);
            return fname ? makeWikiLink(fname, label, inTable) : label;
          }
          if ('guide' in part) {
            const fname = GLOBAL_FILE_NAMES[part.guide];
            return fname ? makeWikiLink(fname, part.label, inTable) : part.label;
          }
          if ('ds' in part) {
            const fname = DS_FILE_NAMES[part.ds];
            return fname ? makeWikiLink(fname, part.label, inTable) : part.label;
          }
          return '';
        })
        .join('');
      return inTable ? escapeTableCell(out) : out;
    }

    function renderTableBlock(tbl) {
      const lines = [];
      if (tbl.heading) lines.push(`### ${tbl.heading}`, '');
      if (tbl.lead) lines.push(renderRich(tbl.lead), '');
      lines.push(`| ${tbl.headers.map(escapeTableCell).join(' | ')} |`);
      lines.push(`| ${tbl.headers.map(() => '---').join(' | ')} |`);
      for (const row of tbl.rows) {
        const cells = row.cells.map((c) => {
          if (c.rich) return renderRich(c.rich, true);
          const raw = c.text ?? '';
          if (c.code) return `\`${raw.replace(/\|/g, '\\|')}\``;
          const linked = linkInlineProblemRefs(raw, true);
          if (c.bold) return `**${escapeTableCell(linked)}**`;
          return escapeTableCell(linked);
        });
        lines.push(`| ${cells.join(' | ')} |`);
      }
      if (tbl.note) {
        lines.push('', `> [!note] 说明`, `> ${renderRich(tbl.note)}`);
      }
      return lines.join('\n');
    }

    function renderGuideDoc(doc, extraFrontmatter = {}) {
      const lines = ['---'];
      lines.push(`title: ${yamlStr(doc.title)}`);
      if (extraFrontmatter.aliases?.length) {
        lines.push('aliases:');
        for (const a of extraFrontmatter.aliases) lines.push(`  - ${yamlStr(a)}`);
      }
      lines.push('tags:');
      for (const t of extraFrontmatter.tags || ['leetcode/hot100']) {
        lines.push(`  - ${t}`);
      }
      lines.push('---', '');

      lines.push(`# ${doc.title}`, '');
      lines.push(`> [!abstract] ${doc.subtitle}`);
      lines.push(`> ${renderRich(doc.intro)}`);
      if (doc.repProblemId && problemFileName[doc.repProblemId]) {
        const rep = PROBLEM_ENTRY_MAP[doc.repProblemId];
        lines.push(
          `>`,
          `> 代表题：${makeWikiLink(problemFileName[doc.repProblemId], `#${rep.id} ${rep.title}`)}`
        );
      }
      lines.push('');

      for (const sec of doc.sections) {
        lines.push(`## ${sec.num} ${sec.title}`, '');
        const b = sec.block;
        if (b.type === 'formula') {
          const chain = b.parts.map((p) => `**${p.text}**（${p.sub}）`).join(' → ');
          lines.push(`> [!tip] 核心脉络`, `> ${chain}`, '');
          for (const bullet of b.bullets) {
            lines.push(`- ${renderRich(bullet)}`);
          }
          lines.push('');
        } else if (b.type === 'items') {
          if (b.lead) lines.push(renderRich(b.lead), '');
          for (const item of b.items) {
            const badge = item.codeBadge ? ` \`${item.codeBadge}\`` : '';
            lines.push(`### ${item.label}：${item.title}${badge}`, '');
            for (const n of item.notes) {
              lines.push(`- ${renderRich(n)}`);
            }
            if (item.warning) {
              lines.push('', `> [!warning] 注意`, `> ${renderRich(item.warning)}`);
            }
            lines.push('');
          }
          if (b.callout) {
            const kind = b.callout.kind === 'warning' ? 'warning' : 'info';
            lines.push(`> [!${kind}]`, `> ${renderRich(b.callout.text)}`, '');
          }
        } else if (b.type === 'contrast') {
          lines.push(renderRich(b.lead), '');
          lines.push('| 维度 | 方案 A | 方案 B |');
          lines.push('| --- | --- | --- |');
          const [c1, c2] = b.columns;
          lines.push(`| 场景 | **${escapeTableCell(c1.tag)}** | **${escapeTableCell(c2.tag)}** |`);
          lines.push(`| 要点 | ${escapeTableCell(c1.title)} | ${escapeTableCell(c2.title)} |`);
          lines.push(`| 写法 | \`${escapeTableCell(c1.highlight)}\` | \`${escapeTableCell(c2.highlight)}\` |`);
          lines.push(`| 说明 | ${renderRich(c1.note, true)} | ${renderRich(c2.note, true)} |`);
          lines.push('', `> [!tip] 结论`, `> ${renderRich(b.rule)}`, '');
        } else if (b.type === 'table') {
          lines.push(renderTableBlock(b.table), '');
        } else if (b.type === 'code') {
          if (b.lead) lines.push(renderRich(b.lead), '');
          lines.push('```java', b.java.trim(), '```', '');
          if (b.note) lines.push(renderRich(b.note), '');
        } else if (b.type === 'checklist') {
          if (b.lead) lines.push(renderRich(b.lead), '');
          b.rules.forEach((r, idx) => {
            lines.push(`${idx + 1}. ${renderRich(r)}`);
          });
          if (b.takeaway) {
            lines.push('', `> [!tip]`, `> ${renderRich(b.takeaway)}`);
          }
          lines.push('');
        }
      }

      return lines.join('\n');
    }

    function renderProblemDoc(p) {
      const topic = TOPIC_MAP[p.topicId];
      const entry = PROBLEM_ENTRY_MAP[p.id];
      const lcUrl = entry ? getLeetCodeUrl(entry.slug) : '';
      const tagSet = new Set([
        'leetcode/hot100',
        `topic/${sanitizeTag(topic.name)}`,
        `difficulty/${p.difficulty}`,
        ...p.tags.map(sanitizeTag).filter(Boolean),
      ]);

      const lines = ['---'];
      lines.push(`title: ${yamlStr(`#${p.id} ${p.title}`)}`);
      lines.push('aliases:');
      lines.push(`  - ${yamlStr(`${p.id}. ${p.title}`)}`);
      lines.push(`  - ${yamlStr(p.enTitle)}`);
      lines.push(`topic: ${yamlStr(`${topic.num}-${topic.name}`)}`);
      lines.push(`difficulty: ${p.difficulty}`);
      lines.push(`time: ${yamlStr(p.timeComplexity)}`);
      lines.push(`space: ${yamlStr(p.spaceComplexity)}`);
      if (lcUrl) lines.push(`leetcode: ${yamlStr(lcUrl)}`);
      lines.push('tags:');
      for (const t of tagSet) lines.push(`  - ${t}`);
      lines.push('---', '');

      lines.push(`# #${p.id} ${p.title}（${p.enTitle}）`, '');
      lines.push(`> [!info] 题目卡片`);
      lines.push(
        `> 专题：${makeWikiLink(topicGuideFileName[topic.id], `专题 ${topic.num} · ${topic.name}通用思维`)} ｜ 难度：**${p.difficulty}** ｜ 时间：\`${p.timeComplexity}\` ｜ 空间：\`${p.spaceComplexity}\`${lcUrl ? ` ｜ [力扣原题](${lcUrl})` : ''}`
      );
      lines.push('');

      // 01 极简题面
      lines.push('## 01 极简题面', '');
      lines.push(renderRich(p.brief.summary), '');
      lines.push('> [!example] 核心样例');
      lines.push(`> - **输入**：\`${p.brief.example.input}\``);
      lines.push(`> - **输出**：\`${p.brief.example.output}\``);
      if (p.brief.example.note) {
        lines.push(`> - **说明**：${p.brief.example.note}`);
      }
      lines.push('');
      lines.push(`**关键约束**：${p.brief.constraints.map((c) => `\`${c}\``).join(' · ')}`, '');

      // 02 Java 代码
      lines.push('## 02 Java 代码', '');
      lines.push(`**解法**：${p.code.approach}`, '');
      lines.push('```java', p.code.java.trim(), '```', '');
      lines.push(`> [!note] 复杂度`, `> ${renderRich(p.code.complexityNote)}`, '');

      // 03 代码思路
      lines.push('## 03 代码思路', '');
      p.walkthrough.forEach((para, idx) => {
        lines.push(`${idx + 1}. ${renderRich(para)}`);
      });
      lines.push('');

      // 04 数据结构 & API 速查
      lines.push('## 04 数据结构 & API 速查', '');
      if (p.dataStructures.relatedDs && DS_FILE_NAMES[p.dataStructures.relatedDs]) {
        lines.push(
          `完整速查：${makeWikiLink(DS_FILE_NAMES[p.dataStructures.relatedDs])}`,
          ''
        );
      }
      if (p.dataStructures.lead) {
        lines.push(renderRich(p.dataStructures.lead), '');
      }
      lines.push('| 方法 / 写法 | 数据结构 | 作用 | 复杂度 | 实战说明 |');
      lines.push('| --- | --- | --- | --- | --- |');
      for (const m of p.dataStructures.methods) {
        lines.push(
          `| \`${escapeTableCell(m.method)}\` | ${escapeTableCell(m.structure)} | ${escapeTableCell(m.action)} | ${m.complexity ? `\`${m.complexity}\`` : '—'} | ${renderRich(m.tip, true)} |`
        );
      }
      lines.push('');

      return lines.join('\n');
    }

    // Recreate vault cleanly
    fs.rmSync(VAULT_ROOT, { recursive: true, force: true });
    fs.mkdirSync(VAULT_ROOT, { recursive: true });

    let fileCount = 0;

    // 1. Global Guides (5)
    for (const g of ALL_GLOBAL_GUIDES) {
      const fname = GLOBAL_FILE_NAMES[g.key];
      const outPath = path.join(VAULT_ROOT, '01-通用专题', `${fname}.md`);
      writeFileEnsure(
        outPath,
        renderGuideDoc(g, {
          tags: ['leetcode/hot100', 'guide/通用专题'],
        })
      );
      fileCount++;
    }

    // 2. Standalone Data Structure Guides (6)
    for (const ds of ALL_DS_GUIDES) {
      const fname = DS_FILE_NAMES[ds.dsId];
      const outPath = path.join(VAULT_ROOT, '02-数据结构速查', `${fname}.md`);
      writeFileEnsure(
        outPath,
        renderGuideDoc(ds, {
          tags: ['leetcode/hot100', 'guide/数据结构'],
        })
      );
      fileCount++;
    }

    // 3. Glossary Note (1)
    {
      const gLines = [
        '---',
        'title: "术语与 Java API 速查词典"',
        'tags:',
        '  - leetcode/hot100',
        '  - guide/词典',
        '---',
        '',
        '# 术语与 Java API 速查词典',
        '',
        '全站正文里的双链术语都指向本页对应二级标题，便于在 Obsidian 中悬停预览或跳转。',
        '',
      ];
      for (const def of Object.values(GLOSSARY)) {
        gLines.push(`## ${def.term}`, '');
        gLines.push(`- **分类**：${def.category} ｜ **标识**：\`${def.sub}\``);
        gLines.push(`- **说明**：${def.oneLiner}`);
        gLines.push(`- **注意**：${def.tip}`);
        gLines.push(`- **常用写法**：${def.examples.map((e) => `\`${e}\``).join(' · ')}`);
        gLines.push(`- **关联**：${def.ref}`, '');
      }
      writeFileEnsure(
        path.join(VAULT_ROOT, '02-数据结构速查', `${GLOSSARY_FILE}.md`),
        gLines.join('\n')
      );
      fileCount++;
    }

    // 4. 17 Topic Guides + All 100 Problems
    for (const tGuide of ALL_TOPIC_GUIDES) {
      const topic = TOPIC_MAP[tGuide.topicId];
      const folder = path.join(VAULT_ROOT, '03-专题与题解', topicFolderName[topic.id]);
      writeFileEnsure(
        path.join(folder, `${topicGuideFileName[topic.id]}.md`),
        renderGuideDoc(tGuide, {
          tags: ['leetcode/hot100', `topic/${sanitizeTag(topic.name)}`, 'guide/专题思维'],
        })
      );
      fileCount++;
    }

    for (const p of ALL_PROBLEMS) {
      const folder = path.join(VAULT_ROOT, '03-专题与题解', topicFolderName[p.topicId]);
      writeFileEnsure(
        path.join(folder, `${problemFileName[p.id]}.md`),
        renderProblemDoc(p)
      );
      fileCount++;
    }

    // 5. Master MOC Index (00-Hot100总览.md)
    const moc = [
      '---',
      'title: "LeetCode Hot 100 快速复习总览"',
      'aliases:',
      '  - "Hot 100 MOC"',
      '  - "刷题复习总览"',
      'tags:',
      '  - leetcode/hot100',
      '  - moc',
      '---',
      '',
      '# LeetCode Hot 100 快速复习总览',
      '',
      '> [!abstract] 笔记说明',
      `> 收录 **5 篇全题目通用专题**、**6 篇独立 Java 数据结构速查**、**17 篇专题通用思维**、**${ALL_PROBLEMS.length} 道 Hot 100 精简题解**与 **${Object.keys(GLOSSARY).length} 条术语速查**。每道题按「极简题面 → Java 代码 → 代码思路 → 数据结构 & API 速查」编排，支持 Obsidian 双链跳转与悬停预览。`,
      '',
      '## 一、全题目通用专题（5 篇）',
      '',
      ...ALL_GLOBAL_GUIDES.map(
        (g) => `- ${makeWikiLink(GLOBAL_FILE_NAMES[g.key], g.title)} — ${g.subtitle}`
      ),
      '',
      '## 二、Java 数据结构常用方法（6 篇 + 词典）',
      '',
      ...ALL_DS_GUIDES.map(
        (ds) => `- ${makeWikiLink(DS_FILE_NAMES[ds.dsId], ds.title)} — ${ds.subtitle}`
      ),
      `- ${makeWikiLink(GLOSSARY_FILE, '术语与 Java API 速查词典')} — ${Object.keys(GLOSSARY).length} 条高频术语与避坑`,
      '',
      '## 三、17 大算法专题与 100 题索引',
      '',
    ];

    for (const t of TOPICS) {
      const topicProblems = PROBLEMS_CATALOG.filter((p) => p.topicId === t.id);
      moc.push(
        `### ${t.num} · ${t.name}（${topicProblems.length} 题）`,
        '',
        `- **专题导读**：${makeWikiLink(topicGuideFileName[t.id], `${t.name}通用思维`)} — ${t.oneLiner}`
      );
      for (const entry of topicProblems) {
        const ready = Boolean(PROBLEM_MAP[entry.id]);
        const link = ready
          ? makeWikiLink(problemFileName[entry.id], `#${entry.id} ${entry.title}`)
          : `#${entry.id} ${entry.title}（待补充）`;
        moc.push(`- ${link} · \`${entry.difficulty}\` · ${entry.tags.join(' / ')}`);
      }
      moc.push('');
    }

    writeFileEnsure(path.join(VAULT_ROOT, '00-Hot100总览.md'), moc.join('\n'));
    fileCount++;

    console.log(
      `Exported Obsidian vault to ${VAULT_ROOT}: ${fileCount} markdown files (${ALL_PROBLEMS.length} problems, ${ALL_TOPIC_GUIDES.length} topic guides, ${ALL_GLOBAL_GUIDES.length} global guides, ${ALL_DS_GUIDES.length} DS guides, 1 glossary, 1 MOC).`
    );
  } finally {
    await server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
