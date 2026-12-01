---
title: "Markdown-Based Paper Revision Workflow"
date: 2026-08-10T19:00:00+08:00
category: { name: "Tech", slug: tech }
tags: ["AAAR"]
summary: "The md-paper skill: making it easier for AI Agents to revise academic papers."
---

> Academic writing, collaborative revision, and journal submission in the humanities and social sciences have long revolved around **Word**. Word is very friendly to authors: it is WYSIWYG, makes formatting, commenting, and tracking changes easy, and integrates smoothly with reference managers like **Zotero**. Yet today, when AI Agents can read files, call tools, and carry out complex tasks continuously, Word has gradually become an **obstacle** to automated paper revision. Its internal structure is complex—packed with styles, citation fields, figure/table relationships, revision history, and embedded objects—making it hard for models to read reliably and even harder to edit continuously without breaking the underlying structure.
>
> To solve this problem, we (mainly pw) built **md-paper**, a set of paper-revision *Skills* designed for AI Agents. It first converts a Word manuscript into **Markdown**, lets Agents organize reviewer comments, revise the text, verify citations, and check the entire paper in Markdown, and then regenerates the Word document once done. This forms a complete **Word → Markdown → Agent Revision → Back to Word** pipeline: Word continues to serve for reading, formatting, collaboration, and submission, while Markdown becomes the working format for AI-assisted revision.

![](https://cdn.jsdelivr.net/gh/yuzhangnju/image2025/image-20260810162951083.png)

## Word (DOCX) as the Default Format for Social Science Papers

The fact that writing and revising papers in the humanities and social sciences defaults to Word is shaped by the **entire system of scholarly communication**. Many **journals** require authors to submit `.docx` files; **advisors** and **coauthors** are used to reading papers, leaving comments, and turning on Track Changes in Word; even if an author writes in LaTeX, Typora, or another tool, they often still have to convert back to Word when discussing drafts with an advisor, sharing versions with coauthors, or submitting to a journal. Especially in the humanities and social sciences, it is not uncommon for advisors to "only read Word." Word is embedded in every stage from writing and revision to submission, and it is unlikely to be fully replaced anytime soon.

**Word is very friendly to humans.** Researchers do not need to understand a file's internal structure to adjust fonts, line spacing, and headings, insert figures, tables, footnotes, and equations, or manage references with Zotero. What you see on the page is largely what gets printed or submitted. For papers that require frequent commenting, revision, and version exchange, this graphical interface offers clear advantages.

However, our **Large Language Models** and **Agents** are fundamentally text-processing models. A modern `.docx` file is actually a compressed archive containing multiple **Office Open XML (OOXML)** files, along with images, equations, and other resources. Body text, styles, numbering, comments, tracked changes, footnotes, bookmarks, image relationships, and Zotero fields are stored in separate places, and Word assembles them into the page the user sees. Having an AI read Word directly wastes a huge amount of attention—for AI, the closer a file is to plain natural language, the easier it is to read.

Word files themselves are also quite **heavy**. For the same text-heavy paper, saving it as `.docx` carries not only the body text, but also stylesheets, relationship files, media files, and plugin metadata. Different versions of Word, as well as Windows and macOS, can also differ in how they handle fonts, pagination, equations, figure/table placement, and plugins. Once a file is passed back and forth among authors, advisors, coauthors, and editors, it easily spawns multiple near-identical versions mixed with different comments, tracked changes, and formatting settings.

Therefore, we **still need Word**, but there is no reason to force AI to work inside Word the whole time. A more reasonable approach is to keep Word as the format for human-to-human communication and final submission, while introducing a closer-to-plain-text, model-friendly working format in between.

## What Goes Wrong When AI Edits Word Directly

In the **ChatBot era**, the most common way to revise with AI was to copy a passage from Word into ChatGPT or Claude, wait for the revision, and paste it back. When tweaking just one or two sentences, that is convenient enough; once you face a full round of reviewer comments, it turns right back into heavy manual labor. The author has to copy comments one by one, supply context, locate the original passages, and put the revised text back in the right spot. If coordinated edits are needed across the abstract, introduction, theory, results, and conclusion, the author still has to check everything manually.

Today, AI Agents like **Claude Code** and **Codex** can read local files and edit documents directly, which seems to eliminate copy-pasting. Even so, having an Agent manipulate Word directly still runs into several thorny problems:

- **Word files consume too much context, easily causing attention loss.** Compared to plain text, Word files take up much more storage, which means far more tokens for an LLM to ingest. Academic papers are already long documents—there is no need to add extra burden to the LLM;

- **Zotero citation fields are easily corrupted.** What the author sees on the page is only the rendered display text; inside Word, Zotero stores metadata used to identify references, refresh styles, and generate bibliographies. When a model rewrites a paragraph, it may turn live citations into plain text, drop citations, split a citation group, or corrupt the citation fields;
- **Figures, tables, captions, and cross-references easily break.** Phrases like "see Figure 2" or "as shown in Table 4" are usually tied to Word bookmarks, captions, and automatic numbering. AI may preserve the visible text while breaking the underlying links. Equation numbers, footnotes, and table notes suffer from similar issues;
- **Tracked changes and formatting are hard to preserve reliably.** Track Changes, comments, paragraph styles, and page breaks in Word are not ordinary body text. After a model rewrites a file directly, you may end up with formatting drift, misplaced comments, or inconsistent rendering across systems;
- **Paper-wide revisions easily become inconsistent.** A single reviewer comment often affects multiple sections at once. Changing a core concept in the theory section requires synchronized updates in the introduction, hypotheses, results, and conclusion. Editing paragraph by paragraph makes it easy to miss some of them;
- **Multiple Agents editing the same file directly easily overwrite each other.** Different Agents may draft changes based on different versions, and a later write can wipe out an earlier one. Every Agent reporting that its task is done does not mean the final document actually retained all the edits.

These problems show that AI paper revision involves a lot of friction around document conversion, task decomposition, version control, citation protection, writing edits back, and final verification. Word can remain the final deliverable, but the intermediate revision process needs a simpler representation.

## Why Markdown

md-paper chooses **Markdown** as the intermediate format between Word and AI Agents. Markdown is a **lightweight markup language** that uses a small set of symbols to represent headings, bold text, lists, links, citations, and other structures. For example:

```markdown
# 文章标题

## 理论分析

这是一个正文段落。

**这是加粗文字。**

这里引用一篇文献 [@acemoglu2001]。
```

First and foremost, this format is plain text. Even if you are unfamiliar with Markdown syntax, you can still read most of it directly; for models, headings, paragraphs, citations, and figure/table labels are written explicitly in the text, with no need to reconstruct them from complex Word internals. It strikes a solid balance between human readability and machine processability.

Markdown is well suited for AI paper revision for several main reasons:

- **Lighter files and more direct body text.** Markdown mainly stores text and minimal structural markup, without carrying Word's heavy styles, relationship files, and UI metadata.
- **Easier for models to understand structure.** Heading hierarchies, paragraph boundaries, citation keys, and figure/table labels are directly visible, allowing the model to focus more attention on the content of the paper.
- **Clearer revision history.** Because Markdown is plain text, you can use Git to diff versions. Which sentences were replaced, which paragraphs were deleted, and which concepts were unified are all immediately visible.
- **Easier to roll back to earlier versions.** If a round of revisions does not turn out well, you can revert to a previous version instead of hunting for the right file among a pile of similarly named Word documents.
- **Easy to verify automatically.** Citations can be written as `[@citekey]`, and figures, tables, and equations can be assigned fixed labels. Scripts can check after each round of edits whether any citations were lost, whether all figures and tables are still intact, and whether cross-references remain valid.

Markdown does not take over final typesetting or journal submission. It serves specifically during the AI revision phase. A paper is converted from Word to Markdown before entering this stage, and converted back to Word once revisions are complete. This both respects Word's real-world role in social science scholarly communication and gives Agents a simpler, more stable working environment.

## How md-paper Works

md-paper consists of a five-stage workflow:

```text
Word 原稿
    ↓
md-unpack：转换为 Markdown
    ↓
manuscript.md
    ↓
md-iterate：修改一处文字
或
md-triage → 作者确认 → md-swarm：处理整轮修改意见
    ↓
md-build：重新生成 Word
    ↓
Word 终稿
```

1. **`md-unpack`: Convert the Word manuscript into Markdown.** It reads the original `.docx` file, converts the body text into `manuscript.md`, and handles Zotero citations, figures, tables, captions, footnotes, equations, and cross-references. From there on, Agents revise the paper mainly around this Markdown file rather than repeatedly touching Word directly.

2. **`md-iterate`: Make a targeted edit.** If you only need to revise a single paragraph or subsection, you can select the passage in VS Code and tell the Agent "tighten this paragraph while keeping all citations" or "this phrasing is too stiff, rewrite it." The system checks the target location and citations first, writes the update into the file, and keeps before-and-after versions for you to compare.

3. **`md-triage`: Organize a full round of revision comments.** The input can be journal reviewer reports, editorial letters, Word comments, advisor feedback, meeting notes, voice transcripts, or your own revision plan. The system turns these into concrete, itemized tasks—marking the likely affected sections, relationships among comments, literature or data that need to be added, and parts that must be handled by the author personally. Once the task list is generated, the author reviews and adjusts it first.

4. **`md-swarm`: Dispatch multiple Agents to revise in parallel and run checks.** After the author confirms the tasks, the system assigns different pieces of work to multiple Agents. Each Agent reads the entire paper, but is only responsible for its assigned task. To avoid overwriting each other, they generate their proposed edits separately, and a program writes them into the manuscript sequentially. After each round, the system verifies that citations, figures, tables, equations, and cross-references are intact; once all tasks are finished, it also checks that every comment has been addressed and verifies consistency across the paper in concepts, numbers, variable names, and phrasing.

5. **`md-build`: Regenerate Word from Markdown.** Once revisions are complete, the system compiles `manuscript.md` into a new `.docx` file. The generated Word document can include Zotero citations, figure and table numbering, cross-references, equations, footnotes, and a bibliography, as well as preset formatting styles. With that, the paper completes a full round-trip from Word to Markdown and back to Word.

## How to Use It

The project is open-sourced on GitHub:

[https://github.com/pwya/md-paper](https://github.com/pwya/md-paper)

You can download the ZIP directly, or use Git:

```bash
git clone https://github.com/pwya/md-paper.git
```

Or enter the following in an **Agent** tool such as Claude Code, Codex, OpenCode, or Hermes:

```text
读一下 https://github.com/pwya/md-paper 里的 INSTALL.md，帮我把 md-paper 装好。
```

The Agent will follow the installation guide to set up the relevant Skills, the Pandoc toolchain, and the verification scripts. The repository also includes complete usage documentation in Chinese.



## Extra

- Lately I keep hearing that many papers are already **written by AI, reviewed by AI, and revised by AI**, and AI reviewer comments can be brutally strict—come fight fire with fire using md-paper and bring down the traditional publishing system sooner rather than later;
- In the long run, I am a big advocate of **ARA** (Agent-Native Research Artifact). Since everyone is using AI anyway, keeping intermediate artifacts is essential to avoid indigestion—see the report: [PDF Must Die, Long Live ARA! It's Time for Papers to Be Agent-Native](https://mp.weixin.qq.com/s/AhCq486Hl4L_71ULjB-AyA) ;
- This repo was mainly developed by my good friend pw, who has been grinding away on it for a long time—feel free to follow his WeChat Official Account "**Computational Public Governance**".

![](https://github.com/pwya/md-paper/blob/main/assets/wechat-computational-public-governance.jpg?raw=true)
