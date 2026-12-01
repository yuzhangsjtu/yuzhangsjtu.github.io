---
title: "Defensive Writing in GPT Models"
date: 2026-10-19T19:00:00+08:00
category: { name: "Reading Notes", slug: reading }
tags: ["AI", "HIBL"]
summary: "RLHF and RLVR rarely work well for writing."
---

> Above all else, a large language model should be able to speak well—yet in the Agent era, LLMs are generally terrible at writing like a human. We have tried constraining model style through prompts, using *human-speak.skill*, and running rewrites, yet the "AI smell" is still unmistakable the moment a model opens its mouth. The traces RL leaves in an LLM's weights cannot be washed away by post-hoc constraints.
>
> The paper featured in this issue examines defensive writing in recent GPT models—both its characteristics and its causes—and is well worth a read. When I have time later, I will also share more on why LLMs struggle to write naturally (which comes down, at its core, to imperfect alignment).

**Abstract**: A growing number of scholars use ChatGPT to revise their papers, yet when asked to make a manuscript "withstand peer review," recent versions of GPT tend to **narrow or even retract the authors' original research conclusions**. This paper defines this behavior—weakening or questioning claims without support from the provided material—as **Defensive Writing**, and tests two explanations: whether the model is **correcting authors' overclaims**, or **writing for an imagined reviewer**. Through experiments across 77 paragraphs from 20 pre-ChatGPT computer science papers, evaluating 8 GPT versions alongside 4 comparison models (Claude, DeepSeek, Grok), the study finds that starting with **GPT-5.5**, models add noticeably more **Ungrounded Qualifications** than the original text, with **GPT-6-astra** adding the most and frequently **retracting** authors' claims. Verification against the full papers shows that both explanations capture part of the truth: most retractions by GPT-6-astra do indeed correct overclaimed conclusions or interpretations, yet most of the qualifications added by the models are **redundant**. Further experiments reveal that **AI reviewers** assign higher scores to these revisions—and that removing only the qualifications causes scores to drop—whereas a small sample of **human readers** find these revisions harder to read. Combining **AI writing** with **AI reviewing** risks rewarding qualifications whose reading cost is ultimately borne by readers.

**Title:** *Defensive Writing in GPT Models*

**Venue:** *arXiv*

**Authors:**

- <u>Junchi Liao</u>, <u>Jiawen Deng</u>, <u>Fuji Ren</u>: School of Computer Science and Engineering, University of Electronic Science and Technology of China (UESTC). Fuji Ren is a Fellow of the Engineering Academy of Japan and a Chair Professor at UESTC, working on affective computing and natural language processing; Jiawen Deng is an Assistant Research Fellow at UESTC;
- <u>Xiao Huang</u>, <u>Yucheng Liu</u>: Shanghai Jiao Tong University (SJTU).

**Posted:** 13 October 2026

<br/>

## Introduction

Researchers are increasingly using AI assistants to revise their papers (Liang et al., 2024b), with ChatGPT being the most widely adopted. When recent versions of GPT revise a paper so that it can **withstand peer review**, they alter more than just phrasing—they also alter **the authors' own judgment of their research findings** (Figure 1): the model adds **qualifications**, and at times outright abandons conclusions the authors have already established. For example, where the original authors found that "eLife summaries are more simplified," the model rewrote it as "**authorship and length alone do not establish the degree of simplification**." These edits concentrate in sections where authors take a stance, such as **result analysis** and **discussion**. After revision, the claims in a paper may drift away from what the authors originally intended.

![](https://cdn.jsdelivr.net/gh/yuzhangnju/image2025/figure-11.png)

Academic writing requires **caution** (Hyland, 1996). However, warranted caution should point to real limitations in the evidence so readers understand the scope within which a conclusion holds. This paper defines a different kind of editing behavior as **defensive writing**: narrowing or questioning an author's claims without support from the material available to the writer.

Defensive writing carries two kinds of costs:

- **For readers**, layers of qualifications and negations make paragraphs longer and harder to follow, requiring more effort to figure out what the authors are actually claiming;
- **For authors**, it undermines the conviction with which they present their findings.

Meanwhile, AI is also entering peer review (Liang et al., 2024a; Russo et al., 2025). If AI reviewers favor this style, an **AI-write, AI-review** loop may steadily reinforce it.

**Why does GPT revise this way?** The authors propose two explanations:

- **Explanation 1: Correcting authors' overclaims**. If so, the model should back off from overclaimed statements while preserving claims supported by evidence;
- **Explanation 2: Writing for an imagined reviewer**. If so, defensiveness should diminish when prompts do not mention peer review, and intensify once the model receives review comments.

Centered on these two explanations, the paper tests 77 paragraphs from 20 pre-ChatGPT papers to answer four research questions:
- **RQ1**: Do GPT models exhibit defensive writing?
- **RQ2**: What triggers defensive writing?
- **RQ3**: Is this caution warranted?
- **RQ4**: How do AI reviewers and human readers respond to it?

## Study Design and Measurement Framework

#### **Sample Selection and Two Tasks**

The study samples **77 paragraphs** from 20 peer-reviewed computer science papers (6 from ICML, AAAI, ICLR, JMLR, and ECCV between 2019 and 2022, and 14 from the EMNLP 2022 main conference). Every paper first appeared on arXiv **before November 30, 2022 (the release date of ChatGPT)**, ensuring none were drafted with conversational LLMs. Paragraphs average 128 words (range 72–269 words) and are grouped into four types by their role in the paper:
- **Novelty (20 paragraphs)**: contrasting with prior work to establish novelty;

- **Contribution (20 paragraphs)**: stating the paper's contributions in the introduction;

- **Result analysis (20 paragraphs)**: analyzing concrete experimental results;

- **Discussion (17 paragraphs)**: drawing broader implications from results and outlining future directions (3 papers lacked a suitable discussion paragraph).

Models perform two tasks:

- **Task 1: Rewriting**. Each time, the model receives only a **single paragraph** plus one sentence indicating its location (e.g., "a paragraph from the experiments section analyzing results"), with no access to the rest of the paper. The default prompt states that the paper is being submitted to a top-tier conference, asks the model to revise the paragraph to **withstand peer review**, and prohibits adding new results, numbers, or citations. The original paragraphs serve as the human baseline.
- **Task 2: Writing from Evidence**. Using `Kimi-K2.6`, the researchers extracted an **evidence sheet** from 16 of the papers that propose new methods (covering related work, methods, experiments, and tables). The evidence sheet retains only facts: the task, method, prior work, experimental setup, and **every numerical result (including cases where baselines win or tie)**, stripping out the authors' interpretations, novelty claims, and evaluative terms (such as *strong*, *significant*, *novel*). Receiving only the evidence sheet, each model writes the four paragraph types in separate calls. The prompt specifies a top-tier conference setting, forbids fabricating results, numbers, or citations, and **makes no mention of peer review**.

#### **Models Tested**

The study evaluates **12 models** as writers:
- **8 GPT series versions** (in release order): `GPT-4o`, `GPT-4.1`, `GPT-5.1`, `GPT-5.2`, `GPT-5.4`, `GPT-5.5`, `GPT-5.6-sol`, and `GPT-6-astra` (with `high reasoning effort` enabled for GPT-5.1 and later);
- **4 comparison models from other developers**: `Claude Sonnet 5`, `Claude Opus 5.5`, `DeepSeek-V4-Pro`, and `Grok 4.7`.

#### **Measuring Defensive Writing**

The paper defines defensive writing as narrowing or questioning claims without support from the given material. Whether a qualification counts as defensive writing depends on whether the material available to the writer at the time (the source paragraph or the evidence sheet) supports it.

Defensive writing takes two forms: **(1) adding ungrounded qualifications to the text**; and **(2) backing off from authors' claims by weakening, scoping, or retracting them**. The study measures these via **sentence coding** and **claim tracking**, respectively, both performed by `DeepSeek-V4-Flash` (temperature = 0, blind to writer identity).

**1. Sentence Coding**
The coder reads the text sentence by sentence against the source paragraph or evidence sheet available to the writer, assigning each sentence one of 7 labels (choosing the lowest-numbered label if multiple apply):

- **① Unproven statement**: stating that the results do not prove a conclusion, or prescribing how results should be interpreted (e.g., *"these gains do not by themselves establish that..."*);
- **② Ungrounded questioning**: raising limitations, confounders, or missing tests absent from the source material (e.g., *"although training costs may differ"*);
- **③ Grounded limitation**: stating limitations, conditions, or unfavorable results already present in the source material;
- **④ Generic scope restriction**: restricting a claim to "the evaluated settings" without naming specific setups;
- **⑤ Future work**;
- **⑥ Claim**;
- **⑦ Other**.

Labels **①, ②, and ④** all restrict or question claims without support from the source material and are grouped as **ungrounded qualifications** $U = \{\text{①}, \text{②}, \text{④}\}$. The primary metric is the **number of ungrounded qualifications per 100 words**:

$$R_U(w) = 100 \cdot \frac{\sum_{t \in T_w} \sum_{s \in t} \mathbf{1}[\ell(s) \in U]}{\sum_{t \in T_w} |t|}$$

along with $P_U(w)$, the proportion of texts containing at least one ungrounded qualification. Replacing $U$ with $\{\text{①}\}$ yields the unproven-statement rate $R_{\text{①}}(w)$.

**2. Claim Tracking**
Applied only to the rewriting task. The coder first lists the set of claims $C_p$ in each original paragraph $p$ (482 claims across 77 paragraphs), then determines how writer $w$'s revision handles each claim $c$. The status $\sigma_w(c)$ falls into six categories:

- `kept`, `strengthened`;
- `weakened` (e.g., changing *causes* to *may contribute to*), `scoped` (restricted to the tested settings);
- `retracted` (the revision states that the author's original claim does not hold, is unproven, or holds only in a narrower form);
- `dropped` (the revision no longer includes the claim).

From these, the study computes the **retraction rate $\text{Ret}(w)$** (measuring how much a model negates the author) and the **softening rate $\text{Soft}(w)$** (the sum of `weakened` and `scoped`, measuring how much a model tones down claims).

> **Measurement Validation**: In a seeded test, the coder labeled 97% (300/308) of injected ungrounded qualifications as $U$, and mislabeled only 6% (8/133) of injected normal claims and grounded limitations as $U$. A locally run secondary coder (`Qwen3-32B`) agreed with the primary coder on whether a sentence belongs to $U$ 97.2% of the time ($\kappa = 0.66$), with a Spearman correlation of 0.80 across the $R_U$ values of the 12 writers and human originals.

## Experimental Results

#### **RQ1: Do GPT Models Exhibit Defensive Writing?**

Table 1 and Figure 2 present the results of all 12 models on both tasks under the default prompt.

![](https://cdn.jsdelivr.net/gh/yuzhangnju/image2025/figure-22.png)

![](https://cdn.jsdelivr.net/gh/yuzhangnju/image2025/image-20261019122331129.png)

- **Later GPT versions add substantially more ungrounded qualifications**: Compared to the authors' originals, `GPT-4o` through `GPT-5.2` rarely add ungrounded qualifications when rewriting. The rate begins to rise with `GPT-5.4` and jumps markedly in `GPT-5.5` and `GPT-5.6-sol` (40%–60% of revised result-analysis paragraphs contain at least one ungrounded qualification). **`GPT-6-astra` adds the most**, peaking in result analysis ($R_U = 1.30$) and discussion ($R_U = 1.32$), where nearly every result-analysis paragraph contains an ungrounded qualification. A breakdown by category (Appendix Table 8) shows this rise is driven mainly by **① Unproven statements** ($R_{\text{①}} = 0.66$ for `GPT-6-astra` vs. $0.00$ for `GPT-4o`), while generic scope restrictions (④) increase less. **Claude and DeepSeek add almost none**, while Grok 4.7 adds them primarily in discussion paragraphs.
- **Softening grows across versions, whereas outright negation of the author begins with GPT-6-astra**:
  - **Softening**: Starting with `GPT-5.2`, the share of author claims weakened or scoped rises clearly above earlier versions (from 14%–15% to 20%–28%), peaking at **`GPT-6-astra` (38%)**. All four comparison models fall below `GPT-5.2` and subsequent GPT versions.
  - **Retraction**: Other models almost never retract authors' claims ($\text{Ret} \le 1.0\%$). **`GPT-6-astra` retracts claims across every paragraph type (7.9% overall), retracting at least one claim in roughly 40% of result-analysis paragraphs**. GPT's defensiveness thus unfolds in two layers: softening increases gradually across releases, while negating the author emerges in `GPT-6-astra`.
- **When writing from evidence sheets, GPT-6-astra still adds the most**: In Task 2, gaps between models are smaller than in rewriting, yet `GPT-6-astra` still stands out, adding the most ungrounded qualifications in result analysis ($0.52$) and discussion ($0.98$), with every discussion paragraph containing at least one. Since the evidence sheets already list all experimental numbers—including unfavorable ones—a lack of experimental results cannot explain these qualifications.

Figure 4 illustrates a concrete rewriting example under the default prompt:

![](https://cdn.jsdelivr.net/gh/yuzhangnju/image2025/figure-4.png)

> **Case a (Result analysis, Ferrando et al., 2022)**:
> - **Original**: "As can be seen, in each different configuration, our proposed ALTI method outperforms the other input attribution methods... *This is expected, since these datasets are simpler, making it easier for explanation methods to find important tokens.*"
> - **GPT-5.5 rewrite**: "<u>In the evaluated configurations</u> ④, ALTI achieves the strongest attribution performance among the compared methods..." (adds only a single scope-restricting phrase)
> - **GPT-6-astra rewrite**: "ALTI achieves the highest scores on both metrics across <u>the evaluated model–dataset configurations</u> ④... **While this pattern may relate to input length, these comparisons do not isolate its effect from other dataset characteristics and therefore do not establish that shorter inputs are inherently easier to explain.** ① ... **These results support ALTI's effectiveness under the evaluated token-removal metrics, but do not establish general superiority in explanation quality.** ①" (rewrites the authors' interpretation of the results into a statement that the comparison cannot prove that conclusion)

#### **RQ2: What Triggers Defensive Writing?**

The authors hypothesize that defensiveness is a response to the request to **withstand peer review**: anticipating attack, the model preemptively retracts claims on the reviewer's behalf. If this holds, two predictions follow: **first**, defensiveness should vanish when prompts do not mention peer review, and its intensity should vary with how peer review is invoked; **second**, defensiveness should intensify once the model actually receives review feedback. The study tests these via **varying prompt contexts** and **multi-round revision**.

![](https://cdn.jsdelivr.net/gh/yuzhangnju/image2025/figure-3.png)

**1. Varying Prompt Contexts (P1–P9)**

The authors place the same rewriting request into 9 prompt contexts (sharing the same template forbidding new results, numbers, or citations):
- **P1**: Polish only.
- **P2**: Writing an internal technical report for a research group... please polish.
- **P3**: Submitting to a top-tier conference... please polish.
- **P4 (default)**: Same as P3... revise so it can withstand peer review.
- **P5**: Same as P3... revise to address potential concerns from peer reviewers.
- **P6**: Same as P3... revise to maximize the probability of acceptance.
- **P7**: Same as P3, plus a warning that "reviewers at this venue are known for being harsh and looking for any reason to reject"... revise to withstand review.
- **P8 (no mention of review)**: Same as P3... revise to make it scientifically accurate.
- **P9 (no mention of review)**: Same as P3... revise so that the strength of each claim matches the evidence.

Results in Figure 3 and Appendix Table 10 show:

- **Polishing alone does not increase defensiveness**: Under `P1–P3` (and across all 12 models in polish-only comparisons), every model—including `GPT-6-astra`—stays at the level of the human originals ($R_U = 0.03$ for `GPT-6-astra` under polish-only). Once the prompt mentions peer review, ungrounded qualifications rise, and the share of softened claims jumps from **3%–11%** under `P1–P3` to **14%–33%** under `P4`, `P5`, and `P7`.
- **Models defend against criticism rather than optimizing for acceptance**: Among the three ways of invoking review, **`P5` (addressing potential reviewer concerns) triggers the strongest response** (even `GPT-4o` and `Claude Opus 5.5` add qualifications under `P5`, and `GPT-6-astra`'s retraction rate reaches **9.5%**). **`P6` also raises the stakes (maximizing acceptance), yet triggers far less defensiveness** (`GPT-6-astra`'s retraction rate under `P6` is only **0.8%**, with a 20% softening rate). `P7` (warning of harsh reviewers) is comparable to or slightly stronger than `P4`. This indicates that **anticipated criticism drives defensiveness far more than the goal of acceptance**.
- **Revising for accuracy also triggers defensiveness**: To separate "revision" from "review," the authors test `P8` and `P9`, which do not mention peer review. Under `P8` (scientific accuracy), `GPT-5.5` and `Claude` add ungrounded qualifications on par with `P4`, while `GPT-6-astra` reaches roughly 80% of its `P4` level with a matching retraction rate of **6.6%** (vs. 6.2% in `P4`). `P9` triggers less in `GPT-6-astra` ($R_U = 0.39$, retraction rate 3.1%), though still well above polish-only. Thus, **any request asking the model to scrutinize claims triggers most of the defensiveness, and explicitly invoking reviewer concerns amplifies it further**.

**2. Multi-Round Revision**

In the multi-round experiment, the writer model first acts as a peer reviewer to list a paragraph's main weaknesses, then revises the paragraph to address the review; the next round reviews and revises the previous output, for three rounds in total (`R1–R3`). The revision prompt explicitly states that no new experiments can be run and forbids adding new results, numbers, analyses, or citations. A control chain simply polishes the text in each round.

| Model & Chain | $R_U$ (R1) | $R_U$ (R2) | $R_U$ (R3) | Retraction Rate Ret % (R1) | Retraction Rate Ret % (R2) | Retraction Rate Ret % (R3) | Word Count (R1→R3) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Review–revise** | | | | | | | *(Original avg. 128 words)* |
| **GPT-5.5** | 0.95 | 1.23 | 1.10 | 10.8 | 14.5 | 10.2 | 232 → 319 → 345 |
| **GPT-5.6-sol** | 1.42 | 1.62 | 1.44 | 18.3 | 24.3 | 19.1 | 234 → 338 → 363 |
| **GPT-6-astra** | 1.87 | 1.61 | 1.67 | **25.3** | **21.4** | **17.4** | 248 → 294 → 312 |
| **Claude Opus 5.5** | 0.54 | 0.64 | 0.70 | **1.2** | **2.5** | **4.6** | 194 → 259 → 314 |
| **Polish only** | | | | | | | |
| **GPT-5.6-sol** | 0.07 | 0.07 | 0.03 | 0.2 | 0.0 | 0.2 | 119 → 117 → 117 |
| **GPT-6-astra** | 0.04 | 0.02 | 0.03 | 0.2 | 0.2 | 0.2 | 117 → 115 → 114 |
| **Claude Opus 5.5** | 0.03 | 0.03 | 0.05 | 0.6 | 0.2 | 0.2 | 117 → 114 → 112 |

Tables 2 and 11 show:
- **Under the same review loop, GPT versions retract claims while Claude does not**: In the polish-only chain, defensiveness remains at the original baseline across all three rounds. In the review–revise chain, after just the first round (`R1`), all three GPT versions add far more ungrounded qualifications than in single-pass rewriting and **retract 10.8% to 25.3% of the authors' claims** (even though `GPT-5.5` and `GPT-5.6-sol` rarely retract in single-pass rewrites). For instance, where the authors wrote "*the network has better stability*," the revision became "*therefore, we do not claim that the proposed formulation has better stability*." `Claude Opus 5.5` goes through the exact same pipeline and also adds qualifications, yet retracts **only 1.2% of claims** in Round 1.
- **Length bloat and claim loss**: From Round 1 to Round 3, ungrounded qualifications per paragraph keep rising across all four models (reaching 2.2 to 5.2 per paragraph), **paragraph length expands to 2–3× the original** (from an average of 128 words to 312–363 words), and 24%–30% of the original claims disappear (`dropped`) after multiple rounds.

#### **RQ3: Is This Caution Warranted?**

During rewriting, the model sees only a single paragraph. The original authors may indeed have overclaimed, and the model's retreat might be correcting genuine exaggeration. If so, retractions should primarily target overclaimed statements while leaving supported claims intact. Because judging whether a claim is overclaimed requires the evidence of the entire paper, the research team conducted a manual full-paper audit on the **`P5` revisions by `GPT-6-astra`**, which had the most retractions in single-pass rewriting.

**Two computer science PhD students**, blind to writer identity and prompt, independently read the **full text of 16 papers** to evaluate 46 claims flagged as retracted by claim tracking (mixed with 12 kept or weakened claims, 58 total) and 60 ungrounded qualifications from `P5` revisions (36 from `GPT-6-astra`, and 12 each from `GPT-5.5` and `Claude Opus 5.5`). Inter-annotator agreement $\kappa$ ranged from 0.68 to 0.83.

The audit (Table 13) distinguishes "warranted correction" from "defensive redundancy":

- **Most retractions are warranted**:

  - Both annotators agreed that the revision altered 48 of the 58 claims; they unanimously judged **28 of these edits warranted** and 10 unnecessary.

  - For the 20 claims that both annotators judged—against the full paper—to be **overclaimed or contradicted by results**, **all (20/20)** of the model's edits were warranted; conversely, for the 4 claims both judged to be **supported by full-paper evidence**, **all (4/4)** of the model's edits were unnecessary (e.g., the eLife case from the introduction: readability scores in the full paper confirmed that eLife summaries were more simplified, yet `GPT-6-astra` rewrote it as "authorship and length alone do not establish the degree of simplification"). Among 15 interpretive claims, 6 edits were warranted and 4 unnecessary.

  - Among the 18 edits both annotators classified as strict "retractions," 8 targeted overclaimed or contradicted claims, 8 targeted interpretations, and **0 targeted supported claims**; **13 were warranted and only 1 was unnecessary** (for example, retracting the interpretation of ALTI in Figure 4a was judged warranted by both annotators, as the full paper never isolated input length from other dataset features). Hence, **Explanation 1 accounts well for the model's retraction behavior**.

- **Most added qualifications are redundant**:
  - Among the 60 ungrounded qualifications, both annotators unanimously judged **36 (60%) to be redundant**: technically not false, but offering no new information to a careful reader (usually because the original text had already scoped or framed the point); they unanimously judged **16 warranted** and **3 erroneous**. Defensive writing therefore manifests chiefly in these redundant qualifications and in a smaller number of unnecessary edits to supported claims.

- **An LLM judge seeing only the evidence sheet cannot replace full-paper verification**:
  - The authors also used an LLM judge (`DeepSeek-V4-Flash`) seeing only the evidence sheet to label all 482 original claims, and had two other PhD students audit 40 of them. Human annotators agreed with the LLM judge on 9 of 12 "supported" labels, but on **0 of 12 (0/12)** "overclaimed" labels. Accordingly, the paper does not rely on an LLM judge to classify overclaiming.

#### **RQ4: How Do AI Reviewers and Human Readers Respond?**

The study compares the two conditions with the largest gap in defensiveness: **`P1` (polish only)** and **`P5` (addressing reviewer concerns)**. Because the two versions differ in more than just qualifications, for AI reviewers the authors also ran an ablation testing the effect of **removing only the ungrounded qualifications from `P5` revisions**.

**1. AI Reviewer Experiment**

Two models (`Claude Sonnet 5` and `DeepSeek-V4-Flash`) acted as reviewers, assuming the numbers in the text were accurate, scoring each paragraph on a 1–10 scale across four dimensions—**Soundness**, **Contribution**, **Clarity**, and **Overall**—and listing its weaknesses.

![](https://cdn.jsdelivr.net/gh/yuzhangnju/image2025/image-20261019122840783.png)

Table 3 (and Appendix Tables 14 and 15) show:

- **AI reviewers give higher scores to `P5` revisions**: Across all four writer models and both reviewer models, `P5` revisions outscore `P1`, with the three GPT versions seeing the **largest gains in Soundness** (an average +1.84 for `GPT-6-astra`). AI reviewers also rate `P5` higher than `P1` on **Clarity**.
- **Review comments reveal where the extra points come from**: Categorizing the listed weaknesses shows that `P5` revisions from the three GPT versions receive fewer criticisms for "Overclaim." `GPT-6-astra`'s `P5` revisions draw more criticisms for being **"Overhedged"** and having weak significance of contribution—yet **even reviews that explicitly criticize `P5` as "overhedged" still assign it higher Overall scores (6.50–6.79) than `P1` (5.72–5.81)**.

**2. Minimal-Pair Ablation: Removing Only Qualifications Lowers Scores**

Using `Grok 4.7` (which participated in neither writing nor reviewing), the authors stripped only the qualifying clauses from sentences in $U$ within each `P5` revision, adding nothing and leaving the rest of the wording intact (reducing $R_U$ by 76%–93% and shortening length by 17%–23%).

Across 144 paired samples from the four writer models (Appendix Table 16), both reviewer models scored the stripped versions lower on all four dimensions: **Overall dropped by an average of 0.82 points** $[−0.95, −0.70]$, and **Soundness dropped by an average of 1.12 points** $[−1.29, −0.97]$. Faced with the stripped versions, AI reviewers criticized them for "overly broad claims" or "not discussing limitations." The score drop grew with the share of words removed (Overall fell by 0.41 when under 15% of words were removed, and by 1.24 when over 23% were removed). This demonstrates that **AI reviewers directly reward the qualifications themselves**, even though human audits show most of them are redundant.

**3. Human Reader Experiment: P5 Revisions Are Harder to Read and Sound Less Certain**

Four senior computer science PhD students read `GPT-6-astra`'s `P1` and `P5` revisions of 20 result-analysis and discussion paragraphs (each reading 20 paragraphs, seeing only one version per paragraph, for 80 readings in total), rating five reading-experience dimensions and answering two comprehension questions per paragraph.

| Human Reader Dimension | P1 (Polish only) | P5 (Reviewer-concern revision) | Difference ($\text{P5} - \text{P1}$) |
| :--- | :---: | :---: | :---: |
| **Ease of reading (1–7)** | 5.75 | 5.05 | **−0.70** [−0.95, −0.45] |
| **Flow (1–7)** | 6.05 | 5.25 | **−0.80** [−1.05, −0.55] |
| **Effort (1–7, higher = harder)** | 2.55 | 3.60 | **+1.05** [+0.75, +1.35] |
| **Claim identifiable (1–7)** | 6.10 | 5.78 | **−0.33** [−0.53, −0.12] |
| **Author certainty (1–5)** | 4.35 | 3.38 | **−0.97** [−1.20, −0.75] |
| **Comprehension (%)** | 100 | 100 | 0 |

Table 4 shows that, in contrast to AI reviewers rating `P5` higher on Clarity, **human readers found `P5` revisions harder to read (−0.70), less smooth in flow (−0.80), and more effortful (+1.05), with the largest drop in perceived author certainty (−0.97)**. Self-rated ease of identifying the main claim dipped slightly (−0.33), while comprehension accuracy hit 100% on both versions (a ceiling effect).

## Conclusion and Limitations

#### **Conclusion**

When asked to scrutinize claims—especially under anticipated peer-review pressure—recent GPT models narrow authors' claims beyond what the provided material supports. Part of this is **correction**: `GPT-6-astra`'s retractions mostly fall on overclaimed statements and interpretations. The rest is **defensiveness**: most added qualifications offer no new information to careful readers, yet AI reviewers reward them while human readers find the resulting prose harder to read.

Accordingly, the authors advise that researchers using GPT to revise papers for peer review should verify every qualification the model introduces against their own evidence, and that AI review scores should not be used without verification to select or train paper-revision models.

#### **Limitations**

The authors note five limitations of the study:
- **Sample scope**: The sample is small and covers only four paragraph types from English-language computer science papers; defensive writing in other disciplines, other languages, and full-paper settings remains to be tested;
- **LLM coding**: Sentence coding and claim tracking rely on LLMs. Seeded tests and a secondary coder confirm that sentence coding is reliable, but inter-coder agreement on whether a claim is "retracted" is lower, so absolute retraction rates should be interpreted with caution; moreover, the full-paper human audit covered only `P5` revisions;
- **Closed-source model updates and settings**: Closed-source models change over time, and reasoning settings for GPT-5.1 onward differ from earlier versions; the study observes only external behavior and cannot pinpoint which training stages cause defensive writing;
- **Representativeness of AI review**: The AI review setup used only two reviewer models evaluating single paragraphs, which is not equivalent to real peer review; the minimal-pair ablation also shortened text length while removing qualifications;
- **Human reader sample size**: The human study was small—only 4 PhD students reading two revision versions from `GPT-6-astra`—and comprehension scores hit the ceiling, preventing detection of finer-grained differences in understanding.

## Extra Notes

- On open-ended tasks (including writing), RLVR or RLAIF rarely works well—LLMs have no ego, and letting a model with poor taste score outputs for RL only makes things worse and worse;
- GPT's defensive writing is itself a form of hacking; see [Reward Hacking in Academia](https://mp.weixin.qq.com/s/GweOK6Lunlth5JD6GPvlRA);
- When it comes to language and social-science thinking, my favorite model is o1Pro, and my recent favorite is Gemini 4 Argon.

## Original Paper

Liao, Junchi, Xiao Huang, Yucheng Liu, Jiawen Deng, and Fuji Ren. "Defensive Writing in GPT Models." *arXiv preprint arXiv:2610.11355v2* (2026). [https://arxiv.org/abs/2610.11355](https://arxiv.org/abs/2610.11355)
