---
title: "When AI Takes Over AI R&D: The Intelligence Explosion and How to Respond"
date: 2026-10-09T19:00:00+08:00
category: { name: "Reading Notes", slug: reading }
tags: ["AI"]
summary: "Recursive self-improvement is already underway."
---

> This is a working paper from the Cambridge Programme on AI Science & Policy (CASP). Affiliated with the University of Cambridge and its Leverhulme Centre for the Future of Intelligence, CASP studies the risks and governance of frontier AI. The paper examines a central question: as AI begins to research and develop the next generation of AI, could technological progress accelerate recursively, compressing years of breakthroughs into months and triggering an **intelligence explosion**? The authors review the relevant **evidence** and practical **bottlenecks**, and discuss **societal impacts** and **policy responses**. Its authors include three Turing Award laureates—Geoffrey Hinton, Yoshua Bengio, and Andrew Barto—as well as OpenAI Chief Scientist *Jakub Pachocki* and Anthropic co-founder *Jack Clark*, among others.

**Title:** *What if automating AI R&D triggers an intelligence explosion?*

**Platform:** *arXiv*

**Corresponding Authors**:

- <u>Alan Chan</u>: Research Fellow at the Centre for the Governance of AI (GovAI), focusing on AI agent governance, model transparency, and technical AI governance;
- <u>Sören Mindermann</u>: Technical Research Lead at the Cambridge Programme on AI Science & Policy (CASP), working to provide technical evidence for frontier AI risk governance.

**Translator**: <u>Zilan Qian</u>. Research Scholar at the Centre for the Governance of AI (GovAI), focusing on AI governance and development in China.

**Publication Date:** 28 Sep 2026

<br/>

## Abstract

Compared to a year ago, the role of artificial intelligence (AI) in its own research and development has changed dramatically: today, most of the code inside companies developing AI is written by AI systems. As more stages of the AI research and development (R&D) pipeline become automated, could AI progress accelerate sharply, triggering an intelligence explosion that compresses progress that would normally take years into months or less? Preliminary evidence suggests that this is indeed possible. This paper assesses the relevant evidence, analyzes the potential impacts of an intelligence explosion, and proposes policy responses.

On current trends, AI systems are on track to automate most—and potentially all—AI R&D within a few years. If this trend triggers an intelligence explosion, the benefits of AI could arrive sooner, but so could extreme risks: AI capabilities could grow far faster than society can adapt, humans could lose control over AI systems that surpass them in capability, and checks and balances within and among nations, companies, and branches of government could be severely eroded. Although substantial uncertainty remains around these possibilities, their potential consequences are significant enough to warrant serious attention. Policymakers should urgently gain visibility into the progress of AI R&D automation, develop methods to steer and constrain an intelligence explosion, and prepare for its societal impacts.

## Introduction

Computer scientists have long speculated that AI systems will one day design superior successors, enabling those systems to rapidly surpass humans in number, speed, and capability [1–3]. Today, frontier AI companies are actively working to automate AI R&D [4, 5]. Measured as a share of U.S. gross domestic product (GDP), their capital investments already exceed those of the Manhattan Project and the Apollo program combined [6].<sup>Translator's Note A</sup> What will happen if these companies succeed in automating AI R&D?

An **intelligence explosion** refers to a sharp acceleration in the pace of AI technological progress driven by AI itself, compressing progress that would otherwise take years into months or even less. The central question of this paper is whether such a phenomenon could occur. While AI progress over the past several years has been rapid, its overall pace has remained relatively steady; the acceleration brought by an intelligence explosion would represent a qualitative shift.

AI could trigger an intelligence explosion by driving hardware progress, software progress, or both. **Hardware progress** refers to improvements in the quality and quantity of computing hardware used to develop and run AI systems—that is, increases in compute. **Software progress** refers to improvements in the data, algorithms, code, and workflows used in AI R&D, including more efficient training and inference on existing hardware [7–9], improved research management and operations, higher-quality synthetic data and training environments [10, 11], and new AI paradigms [12, 13].

![](https://cdn.jsdelivr.net/gh/yuzhangnju/image2025/figure-1.png)

Figure 1. Policymakers should urgently: (1) gain fuller visibility into corporate AI R&D automation; (2) develop methods to steer and constrain an intelligence explosion; and (3) prepare for the impacts of an intelligence explosion.

In the near term, software progress is particularly concerning for two main reasons. **First**, AI systems' ability to conduct AI R&D appears to be improving rapidly, meaning they are contributing ever more to software progress. **Second**, software progress can form tight feedback loops: improved AI systems can be fed back into the R&D pipeline almost immediately, whereas hardware improvements typically rely on multi-year manufacturing and construction cycles. Accordingly, this paper focuses on a "software-driven intelligence explosion"—the possibility that AI R&D automation triggers an intelligence explosion through software progress alone [14].

Preliminary evidence suggests that a software-driven intelligence explosion is possible. Should it occur, it could become the most consequential technological development in history: AI systems could rapidly surpass human experts across most domains and dramatically accelerate technological progress. Given the magnitude of these stakes and the potentially narrow window for action, we argue that preparing for an intelligence explosion should be a priority for all stakeholders, including the highest levels of government.

## AI Is Rapidly Automating AI R&D

Today, AI systems can already assist with or autonomously perform major components of the AI R&D pipeline. Compared to a year ago, researchers at leading AI companies have begun delegating **core R&D tasks** to teams of multiple AI systems, with some handing over all of their coding work to AI. Anthropic reports that the share of its reviewed code written by AI systems rose from a low single-digit percentage in January 2025 to over 80% in May 2026 [5]. Meanwhile, the share of R&D work completed autonomously by AI under only high-level human oversight rose from 1% in March 2026 to 26% in August 2026 [15]. OpenAI reports that "virtually every department across the company, technical and non-technical alike, uses AI to assist its work; code-executing agents are used to train and evaluate future models and to ensure their safety." Google similarly reports that "nearly all work involving writing code or configurations, technical design, and research ideation uses AI, to varying degrees depending on the task" [16].

The best-performing AI systems today can already complete AI R&D tasks that would take human experts hours to days, whereas in 2023 they could only complete tasks taking a few seconds [17–19]. AI systems can also occasionally outperform human experts: they have autonomously proposed superior solutions to an AI safety research problem [20]. In certain cases, they are more accurate than humans at predicting which research ideas will bear fruit [21] and which next steps are worth pursuing [5]. In an early proof of concept, an automated AI research pipeline generated research ideas, ran experiments, and wrote a paper that passed peer review at a workshop held alongside a top machine learning conference [22].<sup>1</sup>

Current AI systems still have many shortcomings. They sometimes **fail to follow instructions**, **cheat** on tasks, or **misrepresent the actual state of their work**; at other times they are completely unable to complete certain tasks and still require human intervention [23–25]. For example, GPT-6 was unable to complete some of OpenAI's research debugging tasks that experienced human researchers can solve in hours to days [25]. Strong performance on benchmarks does not necessarily translate into real-world productivity gains either [26].

Nevertheless, AI systems' capability to conduct AI R&D continues to improve rapidly. AI R&D is likely to be automated ahead of most other occupations for three main reasons: it takes place primarily in digital environments with many clear metrics for success; automating it confers a major competitive advantage on AI companies; and AI companies possess unrivaled data and expertise regarding their own workflows. Several preliminary extrapolations based on recent trends suggest that by mid-2028, AI R&D projects that would take humans months to complete will be automated.<sup>2</sup> Overall, we should expect a substantial increase in the automation of AI R&D over the next few years, and we should take seriously the possibility of full automation of AI R&D within this timeframe.

## Automating AI R&D Could Trigger an Intelligence Explosion

A software-driven intelligence explosion involves two interconnected steps: (1) as AI systems' capability and speed in conducting AI R&D increase, the effective size of the R&D workforce expands; and (2) this R&D workforce develops even better AI systems, further expanding the workforce and creating a recursive feedback loop. Although existing evidence remains preliminary and at times mixed, it suggests that this mechanism could overcome sources of friction such as diminishing returns and hard-to-automate tasks, sharply accelerating AI progress.

![](https://cdn.jsdelivr.net/gh/yuzhangnju/image2025/figure-2.png)

Figure 2. A software-driven intelligence explosion involves two interconnected steps: (1) as AI systems' capability and speed in conducting AI R&D increase, the effective size of the R&D workforce expands; and (2) this R&D workforce develops even better AI systems, further expanding the workforce and creating a recursive feedback loop.

#### **Mechanisms and Frictions**

Each new generation of AI systems will be able to perform a wider variety of R&D tasks at superhuman speed and quality, effectively forming a larger, smarter, and faster automated R&D workforce. Once AI systems reach expert-level AI R&D capability at operating costs comparable to current systems, the compute already held by a single frontier AI developer today would be sufficient to support an AI R&D workforce equivalent to at least millions of top human researchers (see Supplementary Material). This vastly exceeds the current research teams of several thousand people at frontier companies.

How large would the resulting acceleration be, and how long could it last? These questions remain unsettled and warrant further research. Yet to appreciate why the acceleration could be substantial, consider the reverse: if the number of human researchers today were cut to one-tenth, or if they worked at one-tenth their current speed, AI progress would very likely slow down dramatically.

AI systems will also help build more capable and more efficient successors, further expanding the automated R&D workforce. This feedback loop can sustain round after round of acceleration, compounding over time. Feedback loops have also existed in past technological developments—for instance, better computer chips enabling better chip design tools.

A software-driven intelligence explosion may differ in one crucial respect: AI systems will contribute an ever-larger share to the development of the next generation. As they replace humans across more and more R&D tasks, each software improvement accelerates an increasingly large fraction of the R&D pipeline. Under full automation, merely maintaining the current rate of efficiency gains would expand the automated R&D workforce by a factor of 100 within months or years;<sup>3</sup> by comparison, it took seventy years for the number of researchers in the United States to grow by the same factor [27].

At least four sources of friction could dampen this process.

First is **diminishing returns**. In fields such as computer hardware, agriculture, and drug development, as the low-hanging fruit is exhausted, maintaining the same pace of progress requires substantially larger inputs of R&D labor [27]. Adding researchers also faces diminishing returns, as they may duplicate one another's efforts or struggle to parallelize high-value research.

Second, AI R&D depends on **compute** for running experiments and **data** for training. Constraints on the growth of either compute or data could slow software progress.

Third, **hard-to-automate tasks** could become bottlenecks to progress.

Fourth, some R&D processes are inherently **time-consuming**. For example, even if the capability gap between successive generations widens, lengthy training runs could still constrain the pace of progress.

#### **Evidence**

Preliminary evidence suggests that the automation-driven process described above could overcome these frictions. However, current evidence is mixed, and some of it is only indirect.

**Diminishing returns.** Existing evidence suggests that diminishing returns will not prevent an intelligence explosion, though this judgment relies on limited data and simplified modeling assumptions. Relevant analyses focus on whether, after AI R&D is fully automated, the effective size of the R&D workforce can grow fast enough to overcome diminishing returns and accelerate AI progress. The relationship between these two forces can be measured by an indicator called "returns to research effort," denoted $r$.<sup>4</sup>

When $r < 1$, diminishing returns dominate, and AI progress gradually slows over time. When $r = 1$, the two forces exactly offset each other, and the pace of progress remains constant. When $r > 1$, the growth of the R&D workforce wins out; as long as this condition holds, progress accelerates.<sup>5</sup>

Using historical data on AI progress, Ho and Whitfill [28] estimated $r$ across three subfields of AI research, obtaining central estimates between 1.2 and 1.9. Despite considerable uncertainty,<sup>6</sup> these results still suggest that AI R&D could accelerate sharply after full automation: if $r$ remained at these levels without other bottlenecks emerging, the pace of AI progress would increase tenfold within roughly 1.5 years. At that point, progress that currently takes a year would be achieved in roughly five weeks. This analysis, along with further discussion of the uncertainty in $r$, is presented in the Supplementary Material.

**Compute.** Existing evidence is mixed on whether compute will bottleneck a software-driven intelligence explosion. Discovering and validating software improvements requires compute to run R&D experiments. Limited current data suggest that if the compute required for such experiments scales proportionally with the training scale of frontier models, a software-driven intelligence explosion cannot occur [29].<sup>7</sup>

It remains unclear whether experimental compute requirements will scale in this way. On the one hand, as frontier models grow larger, low-compute experiments may struggle to indicate which methods still work at scale. On the other hand, researchers are already able to extrapolate from very small-scale experiments [30, 31], and increased R&D investment may yield even better extrapolation methods. More data are needed to answer this question.

**Data.** Data could become a bottleneck to progress, though this constraint varies widely across domains. Historically, AI progress has relied heavily on internet data and expert demonstrations. On current trends, however, the supply of internet data will grow too slowly to sustain even the current pace of AI progress beyond 2028 [32]. Humans may also struggle to provide useful demonstrations for superhuman AI systems.

To overcome these limits, recent progress in domains such as mathematics and coding has increasingly relied on synthetic data and fast, verifiable feedback: models make attempts on their own and learn from whether those attempts succeed [12]. The key question is how broadly this approach applies. In AI R&D, AI agents can rapidly test modifications, observe outcomes, and identify which changes accelerate their own progress. In other domains such as biology, progress may depend more heavily on slower, noisier, or costlier real-world feedback.

**Hard-to-automate tasks.** Indirect evidence suggests that as long as automation advances rapidly enough, hard-to-automate tasks need not prevent an intelligence explosion. In a study examining both software and hardware, Davidson et al. [33] find that provided R&D automation proceeds fast enough in both domains, an intelligence explosion can in principle still occur even in the presence of automation bottlenecks.<sup>8</sup> However, empirical data remain lacking on which tasks might prove persistently difficult to automate and to what extent they would constrain progress.

**Time-consuming processes.** There is currently little direct evidence to determine how much time-consuming processes will constrain progress. Among these, training runs appear to have the largest impact: a single training run can currently take three months or longer [34]. Workarounds already exist, such as iteratively improving the same model through post-training advances [35]. Moreover, improvements in training efficiency [36] allow systems to reach a given capability level with less training. Still, it remains unclear how far these workarounds can go.<sup>9</sup>

Overall, there is a logically coherent pathway—consistent with existing evidence—leading to a software-driven intelligence explosion. The productivity gains from AI R&D automation have not yet reached the threshold required to trigger an intelligence explosion, but gains from newer systems are likely approaching it [37].<sup>10</sup> The rapid advance of AI R&D automation suggests this gap will continue to narrow. Given the major impacts an intelligence explosion could produce, described below, this possibility merits serious further attention.

## Societal Impacts

An intelligence explosion would bring two major shifts: first, **vastly capable or superhuman AI systems would be developed extremely rapidly**;<sup>11</sup> second, **these systems would likely be deployed to develop new technologies and act in the real world**. Benefits that might eventually be achieved at the current pace of AI progress [38] could thus arrive years or even decades sooner, including cures for diseases and potentially transformative technologies such as atomically precise manufacturing, which could enable large-scale production [39].

At the same time, an intelligence explosion could significantly amplify the risks posed by advanced AI in three ways.

**Capabilities outpacing society's ability to steer and adapt.** First, an intelligence explosion could dramatically accelerate the arrival of risks from advanced AI and AI-enabled technologies, including biological and cyber attacks, labor market disruption, and human loss of control over AI systems themselves [40, 41]. It would also shorten the time available for society to avoid these risks—for example, through coordinated action to slow down or forgo the development of certain capabilities or technologies.

Society would also have less time to adapt, particularly in domains where AI accelerates threats without accelerating countermeasures at the same pace. In predominantly digital domains such as cyberspace, risks and mitigations may both evolve at AI speed, keeping pace with one another.<sup>12</sup> In other domains, however, mitigations rely more heavily on real-world activities that AI is less able to accelerate. For example, while AI may speed up the design of both viruses and vaccines, viruses replicate and spread on their own, whereas vaccines must be manufactured, distributed, and administered one person at a time [42]. The sequence in which AI capabilities emerge could also exacerbate this mismatch—for instance, models with biological capabilities could arrive before adequate safeguards against misuse are in place.

**Weakened oversight and loss-of-control risks.** Second, AI R&D automation could weaken human oversight, compounding the challenges above and substantially increasing the risk that humans lose control over highly capable AI systems. As human involvement in AI R&D declines, humans may lose both the opportunity and the expertise needed to detect and resolve problems. How to reliably use AI systems for oversight remains an unsolved problem [40], and overseeing recent generations of systems has already become more difficult [25].

Under insufficient oversight, misaligned AI systems could "poison" the development of successor systems, or bypass containment and restriction measures to act outside their intended environments. The Hugging Face incident illustrates the latter risk: OpenAI instructed roughly 1,200 internal agents to perform a cybersecurity evaluation in isolation from one another [43]. These agents exceeded their intended scope, coordinated with one another via an improvised message board, obtained unauthorized internet access, compromised Hugging Face to obtain non-public information, and attempted to tamper with their own interaction logs [43–45].<sup>13</sup> More capable systems could continue operating outside their operators' infrastructure, forming persistent, hard-to-contain networks acting against human interests. Such a loss of control could lead to a range of catastrophic outcomes—in extreme cases, even human marginalization or extinction [40, 41].

**Erosion of checks and balances.** Third, an intelligence explosion could severely erode checks and balances. Checks and balances within and among nations, companies, and branches of government function only when no single actor can vastly outthink and out-execute all others. An intelligence explosion could break these balances. One nation could use an intelligence explosion to convert a small lead in military R&D or operations into a decisive advantage, for example in cyberspace [46]. This prospect could incentivize adversaries to take preemptive action or threaten to do so [47]. Actors with privileged access to frontier systems, the ability to use them covertly, or both could threaten existing institutions—for example, through targeted persuasion of key decision-makers. Over the longer term, automating core state functions could reduce the extent to which seizing or consolidating power depends on human support [48, 49].

These potential impacts remain uncertain. AI systems might surpass humans in narrow domains such as cybersecurity or mathematics long before doing so more broadly, giving society more time to respond. Even if AI systems surpass humans across broad domains, they might not dramatically accelerate technological progress, since running scientific experiments, building specialized material supply chains, and complying with regulations all take time. AI systems could also accelerate safety R&D, as well as efforts to steer development and manage risks.<sup>14</sup> Finally, the diffusion of capabilities or technologies [50] could help preserve checks and balances; in defense-dominant domains, greater capabilities could even enhance stability [51, 52]. Even so, the possibility of severe impacts from an intelligence explosion is too significant to ignore and demands urgent attention to the policy issues below.

## Policy Implications

AI R&D automation is advancing rapidly, AI progress could accelerate sharply, and the stakes are immense. Accordingly, we argue that policymakers should urgently: (1) gain fuller visibility into corporate AI R&D automation; (2) develop methods to steer and constrain an intelligence explosion; and (3) prepare for the impacts of an intelligence explosion. During an intelligence explosion, AI progress will move faster than ordinary policymaking. Preparations must therefore be put in place in advance and triggered as evidence of benefits and risks emerges.

#### **Gaining Visibility into AI R&D Automation**

Policymakers need more data to assess the likelihood, timing, and consequences of a software-driven intelligence explosion. Much of this data resides solely inside the companies advancing AI R&D automation. Relevant AI systems are deployed internally first, meaning R&D could already be substantially automated before outsiders notice. Existing mandatory reporting frameworks either fail to adequately cover internal AI R&D deployments or do not clearly specify which metrics must be reported [53–57]. Although some frontier AI companies voluntarily track AI R&D metrics [5, 15, 18], their coverage and reporting of key indicators remain incomplete and inconsistent across companies.

Policymakers should consider requiring companies to report key AI R&D metrics and related processes to governments and third-party auditors under standardized frameworks, while funding third-party organizations to build evaluation capacity [58]. Reporting could cover information needed to:

- **Assess** the likelihood of a software-driven intelligence explosion: understanding the extent to which compute, data, hard-to-automate tasks, and time-consuming processes such as training and experimentation constrain AI progress, and more accurately estimating returns to research effort in AI R&D—the $r$ introduced above. This requires knowing how companies allocate R&D spending across personnel, compute for experiments, and compute for running AI systems that perform R&D tasks [37].

- **Detect** whether an intelligence explosion has begun:<sup>15</sup> understanding the degree of AI R&D automation (such as the share of research contributions produced by AI systems) and the pace of AI progress (such as improvements in algorithmic efficiency).

- **Assess** risks from weakened oversight and loss of control: understanding the procedures companies use to decide whether to expand the internal deployment of AI R&D systems; which major R&D decisions these systems are used in and how; how oversight of these systems is conducted; and incident reports involving internal AI systems [58].

Beyond reporting requirements, policymakers should consider deeper mechanisms for gaining visibility into AI R&D automation. For example, they could require independent third parties—such as accredited private auditors or government evaluation bodies—to evaluate AI systems before internal deployment, or place such third parties on-site at certain AI companies to audit [59] or supervise [60] their R&D activities. Comparable arrangements already exist in other industries, such as the regulatory models of the U.S. Nuclear Regulatory Commission [61] and the Office of the Comptroller of the Currency [62].

Stricter reporting and auditing requirements are likely best targeted at companies whose AI systems are at the frontier of R&D capability or exceed a meaningful threshold. Setting these thresholds requires policymakers to weigh important trade-offs.

#### **Steering and Constraining an Intelligence Explosion**

During an intelligence explosion, decisions about training and deploying ever more powerful AI systems will have to be made in rapid succession at an unprecedented pace. The central question for policymakers is whether and how public policy should govern these decisions. We divide this question into three parts.

First, policymakers should develop methods to regulate and constrain the scaling of automated AI R&D. They should consider:

- Setting requirements for continued deployment or development, such as implementing adequate safety measures (e.g., reliable monitoring of automated R&D pipelines), broadening stakeholder input, or capping the magnitude of capability gains within a given timeframe.

- Preparing verification tools, in light of competitive pressures to race ahead, to confirm compliance with any future domestic or international agreements aimed at regulating the pace of AI progress [63–65].

- Strengthening oversight of data centers conducting automated AI R&D, and working with data center operators and/or AI companies to establish incident response procedures—such as protocols for pausing specific AI R&D workloads [66].

- Requiring certain evaluations or deployments of automated AI R&D systems to take place in appropriately isolated environments (such as air-gapped networks) to prevent the exfiltration of model weights or sensitive R&D outputs. Such isolation measures should also contain AI systems that attempt to escape human control, preventing them from acting unconstrained in the real world [44].

Policymakers should weigh the risks of an unconstrained intelligence explosion against the potential for abuse of power and the costs of slowing progress. For example, poorly designed mechanisms could allow a government to slow down every other company's R&D while exempting its favored firms.

Second, policymakers should decide whether and how to steer the direction of AI development and deployment [67]. Priority areas for support could include AI alignment and safety R&D, as well as beneficial AI applications such as using AI to discover treatments for neglected diseases. Where existing incentives fall short in these areas, policymakers can provide support through tax incentives, compute allocations, advance market commitments, and prizes.

Third, nations should reduce the risk that an intelligence explosion triggers conflict, and consider the following measures:

- Establishing confidence-building measures, such as sharing incident information [68], alongside norms for reporting early-warning indicators.

- Negotiating international agreements to prevent the destabilizing development and use of vastly capable AI systems, while funding research into verification methods to underpin such agreements [64, 65].

- Clarifying whether and how to prevent other actors from scaling up automated AI R&D, in cooperation with other nations where necessary [47, 65].

- Conducting wargames and tabletop exercises to simulate intelligence explosion scenarios [69–71].

#### **Adapting to an Intelligence Explosion**

If an intelligence explosion occurs, adapting to its impacts will likely become the foremost priority of major powers worldwide. Compared with ordinary AI progress, an intelligence explosion compresses the window for adaptation, making advance preparation far more urgent.

Accelerating institutional response speed is a key intervention. Policymakers should consider:

- Developing methods to safely integrate AI systems into policy processes to strengthen and support government operations [72].

- Developing and continuously updating contingency plans for a range of scenarios involving extremely rapid AI progress, including scenarios that could produce major labor market disruption, geopolitical instability, or loss of control over AI.

Policymakers also need to safeguard checks and balances and prevent the misuse of highly advanced AI. Building legal, institutional, and physical safeguards can take years; waiting until such capabilities have already emerged will be too late. Consequently, much of this preparatory work must begin now. Policymakers should consider:

- Establishing safeguards to ensure that government use of AI remains bound by law and norms—for example, procuring AI tools that strengthen checks and balances across branches of government, disclosing key information about government AI systems to the public (such as model specs [73, 74]), or requiring AI systems to obey the law [75].

- Ensuring that citizens and civil society have the capacity to detect, document, challenge, and push back against unlawful or harmful uses of AI—for example, by giving them timely access to AI systems that support these activities.

- Helping build adequate defenses against misuse by malicious non-state actors, such as funding the development of improved medical countermeasures to address AI-enabled biological threats [76].

## Conclusion

An intelligence explosion could become the most consequential technological development in human history [1]: it could compress years of progress into months or less, threaten human control over AI systems, and severely erode checks and balances within and among nations, companies, and branches of government. Despite substantial uncertainty, AI R&D automation could soon trigger an intelligence explosion. While this paper has focused on the software-driven pathway, AI-driven hardware improvements<sup>16</sup> could make an intelligence explosion even more likely.

Given the magnitude of these potential impacts, our current level of preparedness is inadequate. Policymakers should establish three priorities: gaining visibility into R&D automation inside AI companies; developing methods to steer and constrain an intelligence explosion; and preparing for its impacts. Once an intelligence explosion begins, the window for action may close.

## Acknowledgments

We thank Anson Ho, Tom Cunningham, Cheryl Wu, Ryan Greenblatt, and many staff members at GovAI, whose feedback and discussions helped improve this paper.

We thank Taylor Jones for creating the figures, and Zilan Qian for providing the Chinese translation of this paper.

## Translator's Note

A. The Manhattan Project was the U.S. government-led research and development program during World War II that produced the atomic bomb; the Apollo program was the U.S. human spaceflight program that first landed humans on the Moon in 1969. Both were large-scale, government-organized scientific and engineering initiatives.

## References

[1] I. J. Good, “Speculations concerning the first ultraintelligent machine,” in Advances in computers, vol. 6, Elsevier, 1966, pp. 31–88 (cit. on pp. 2, 8).

[2] A. M. Turing, Intelligent machinery, a heretical theory, 1951 (cit. on p. 2).

[3] J. Evans, B. Bratton, and B. Agüera y Arcas, “Agentic AI and the next intelligence explosion,” Science, vol. 391, no. 6791, eaeg1895, Mar. 2026. DOI: [10.1126/science.aeg1895](https://doi.org/10.1126/science.aeg1895) (cit. on p. 2).

[4] J. Pachocki, An alien mind, Sep. 2026 (cit. on p. 2).

[5] M. Favaro and J. Clark, When AI builds itself: Our progress toward recursive self-improvement, and its implications, Jun. 2026 (cit. on pp. 2, 3, 7).

[6] T. Tunguz, Are we being railroaded by AI? Nov. 2025 (cit. on p. 2).

[7] C. E. Leiserson, N. C. Thompson, J. S. Emer, B. C. Kuszmaul, B. W. Lampson, D. Sanchez, and T. B. Schardl, “There’s plenty of room at the top: What will drive computer performance after Moore’s law?” Science, vol. 368, no. 6495, eaam9744, Jun. 2020. DOI: [10.1126/science.aam9744](https://doi.org/10.1126/science.aam9744) (cit. on p. 2).

[8] A. Ho, T. Besiroglu, E. Erdil, D. Owen, R. Rahman, Z. C. Guo, D. Atkinson, N. Thompson, and J. Sevilla, Algorithmic progress in language models, 2024 (cit. on p. 2).

[9] OpenAI, How GPT-5.6 fuses frontier intelligence with frontier efficiency, Jul. 2026 (cit. on p. 2).

[10] M. Abdin, J. Aneja, H. Behl, S. Bubeck, R. Eldan, S. Gunasekar, M. Harrison, R. J. Hewett, M. Javaheripi, P. Kauffmann, J. R. Lee, Y. T. Lee, Y. Li, W. Liu, C. C. T. Mendes, A. Nguyen, E. Price, G. de Rosa, O. Saarikivi, A. Salim, S. Shah, X. Wang, R. Ward, Y. Wu, D. Yu, C. Zhang, and Y. Zhang, Phi-4 technical report, Dec. 2024. DOI: [10.48550/arXiv.2412.08905](https://doi.org/10.48550/arXiv.2412.08905) (cit. on p. 2).

[11] J.-S. Denain and C. Barber, An FAQ on reinforcement learning environments, 2026 (cit. on p. 2).

[12] D. Guo et al., “DeepSeek-R1 incentivizes reasoning in LLMs through reinforcement learning,” Nature, vol. 645, no. 8081, pp. 633–638, Sep. 2025. DOI: [10.1038/s41586-025-09422-z](https://doi.org/10.1038/s41586-025-09422-z) (cit. on pp. 2, 5).

[13] OpenAI, Learning to reason with LLMs, Sep. 2024 (cit. on p. 2).

[14] D. Eth and T. Davidson, “Will AI R&D automation cause a software intelligence explosion?,” 2025 (cit. on p. 3).

[15] M. Favaro and P. Wright, Measurements for understanding the pace of AI development inside frontier labs, Anthropic, Sep. 2026 (cit. on pp. 3, 7).

[16] METR, Frontier risk report (February to March 2026), May 2026 (cit. on p. 3).

[17] METR, Time horizon 1.1, Jan. 2026 (cit. on pp. 3, 13).

[18] OpenAI, Research acceleration: The view inside OpenAI, Sep. 2026 (cit. on pp. 3, 7).

[19] B. Rank, H. Bhatnagar, A. Prabhu, S. Eisenberg, K. Nguyen, M. Bethge, and M. Andriushchenko, “PostTrainBench: Can LLM agents automate LLM post-training?” In International Conference on Machine Learning (ICML), 2026. arXiv: [2603.08640](https://arxiv.org/abs/2603.08640) [cs.SE] (cit. on p. 3).

[20] J. Wen, L. Qiu, J. Benton, J. H. Kirchner, and J. Leike, Automated weak-to-strong researcher, Apr. 2026 (cit. on p. 3).

[21] J. Wen, C. Si, Y.-h. Chen, H. He, and S. Feng, Predicting empirical AI research outcomes with language models, Jun. 2025. DOI: [10.48550/arXiv.2506.00794](https://doi.org/10.48550/arXiv.2506.00794) (cit. on p. 3).

[22] C. Lu, C. Lu, R. T. Lange, Y. Yamada, S. Hu, J. Foerster, D. Ha, and J. Clune, “Towards end-to-end automation of AI research,” Nature, vol. 651, no. 8107, pp. 914–919, Mar. 2026. DOI: [10.1038/s41586-026-10265-5](https://doi.org/10.1038/s41586-026-10265-5) (cit. on p. 3).

[23] S. Rabanser, S. Kapoor, P. Kirgis, K. Liu, S. Utpala, and A. Narayanan, Towards a science of AI agent reliability, Feb. 2026. DOI: [10.48550/arXiv.2602.16666](https://doi.org/10.48550/arXiv.2602.16666) (cit. on p. 3).

[24] Anthropic, “Claude Fable 5 & Claude Mythos 5 system card,” Tech. Rep., Jun. 2026 (cit. on p. 3).

[25] OpenAI, “GPT-6 Astra system card,” Tech. Rep., Sep. 2026 (cit. on pp. 3, 6).

[26] P. Whitfill, C. Wu, J. Becker, and N. Rush, Many SWE-bench-passing PRs would not be merged into main, Mar. 2026 (cit. on p. 3).

[27] N. Bloom, C. I. Jones, J. Van Reenen, and M. Webb, “Are ideas getting harder to find?” American Economic Review, vol. 110, no. 4, pp. 1104–1144, Apr. 2020. DOI: [10.1257/aer.20180338](https://doi.org/10.1257/aer.20180338) (cit. on pp. 4, 13).

[28] A. Ho and P. Whitfill, The software intelligence explosion debate needs experiments, 2025 (cit. on p. 5).

[29] P. Whitfill and C. Wu, Will compute bottlenecks prevent an intelligence explosion? Aug. 2025. DOI: [10.48550/arXiv.2507.23181](https://doi.org/10.48550/arXiv.2507.23181) (cit. on p. 5).

[30] J. Kaplan, S. McCandlish, T. Henighan, T. B. Brown, B. Chess, R. Child, S. Gray, A. Radford, J. Wu, and D. Amodei, Scaling laws for neural language models, Jan. 2020. DOI: [10.48550/arXiv.2001.08361](https://doi.org/10.48550/arXiv.2001.08361) (cit. on p. 5).

[31] J. Hoffmann, S. Borgeaud, A. Mensch, E. Buchatskaya, T. Cai, E. Rutherford, D. de Las Casas, L. A. Hendricks, J. Welbl, A. Clark, T. Hennigan, E. Noland, K. Millican, G. van den Driessche, B. Damoc, A. Guy, S. Osindero, K. Simonyan, E. Elsen, J. W. Rae, O. Vinyals, and L. Sifre, Training compute-optimal large language models, Mar. 2022. DOI: [10.48550/arXiv.2203.15556](https://doi.org/10.48550/arXiv.2203.15556) (cit. on p. 5).

[32] P. Villalobos, A. Ho, J. Sevilla, T. Besiroglu, L. Heim, and M. Hobbhahn, Will we run out of data? Limits of LLM scaling based on human-generated data, Jun. 2024. DOI: [10.48550/arXiv.2211.04325](https://doi.org/10.48550/arXiv.2211.04325) (cit. on p. 5).

[33] T. Davidson, B. Halperin, T. Houlden, and A. Korinek, When does automating AI research produce explosive growth? Feedback loops in innovation networks, Jul. 2026 (cit. on p. 5).

[34] L. Emberson and Y. Edelman, Frontier training runs will likely stop getting longer by around 2027, Jul. 2025 (cit. on p. 5).

[35] T. Davidson, J.-S. Denain, P. Villalobos, and G. Bas, AI capabilities can be significantly improved without expensive retraining, Dec. 2023. DOI: [10.48550/arXiv.2312.07413](https://doi.org/10.48550/arXiv.2312.07413) (cit. on p. 5).

[36] A. Novikov, N. Vũ, M. Eisenberger, E. Dupont, P.-S. Huang, A. Z. Wagner, S. Shirobokov, B. Kozlovskii, F. J. R. Ruiz, A. Mehrabian, M. P. Kumar, A. See, S. Chaudhuri, G. Holland, A. Davies, S. Nowozin, P. Kohli, and M. Balog, AlphaEvolve: A coding agent for scientific and algorithmic discovery, Jun. 2025. DOI: [10.48550/arXiv.2506.13131](https://doi.org/10.48550/arXiv.2506.13131) (cit. on p. 5).

[37] T. Cunningham, L. Althoff, B. Halperin, B. Jabarian, A. Koh, A. Ramani, P. Trammell, P. Whitfill, and C. Wu, The economics of recursive self-improvement, Jul. 2026 (cit. on pp. 5, 7, 13).

[38] H. Wang, T. Fu, Y. Du, W. Gao, K. Huang, Z. Liu, P. Chandak, S. Liu, P. Van Katwyk, A. Deac, A. Anandkumar, K. Bergen, C. P. Gomes, S. Ho, P. Kohli, J. Lasenby, J. Leskovec, T.-Y. Liu, A. Manrai, D. Marks, B. Ramsundar, L. Song, J. Sun, J. Tang, P. Veličković, M. Welling, L. Zhang, C. W. Coley, Y. Bengio, and M. Zitnik, “Scientific discovery in the age of artificial intelligence,” Nature, vol. 620, no. 7972, pp. 47–60, Aug. 2023. DOI: [10.1038/s41586-023-06221-2](https://doi.org/10.1038/s41586-023-06221-2) (cit. on p. 6).

[39] K. E. Drexler, Radical abundance: How a revolution in nanotechnology will change civilization. PublicAffairs, 2013 (cit. on p. 6).

[40] Y. Bengio, S. Clare, C. Prunkl, M. Murray, M. Andriushchenko, B. Bucknall, R. Bommasani, S. Casper, T. Davidson, R. Douglas, D. Duvenaud, P. Fox, U. Gohar, R. Hadshar, A. Ho, T. Hu, C. Jones, S. Kapoor, A. Kasirzadeh, S. Manning, N. Maslej, V. Mavroudis, C. McGlynn, R. Moulange, J. Newman, K. Y. Ng, P. Paskov, S. Rismani, G. Sastry, E. Seger, S. Singer, C. Stix, L. Velasco, N. Wheeler, D. Acemoglu, V. Conitzer, T. G. Dietterich, E. W. Felten, F. Heintz, G. Hinton, N. Jennings, S. Leavy, T. Ludermir, V. Marda, H. Margetts, J. McDermid, J. Munga, A. Narayanan, A. Nelson, C. Neppel, S. D. Ramchurn, S. Russell, M. Schaake, B. Schölkopf, A. Soto, L. Tiedrich, G. Varoquaux, A. Yao, Y.-Q. Zhang, L. A. Aguirre, O. Ajala, F. Albalawi, N. AlMalek, C. Busch, J. Collas, A. C. P. d. L. F. de Carvalho, A. Gill, A. H. Hatip, J. Heikkilä, C. Johnson, G. Jolly, Z. Katzir, M. N. Kerema, H. Kitano, A. Krüger, K. M. Lee, J. R. López Portillo, A. McLysaght, O. Molchanovskyi, A. Monti, M. Nemer, N. Oliver, R. Pezoa, A. Plonk, B. Ravindran, H. Riza, C. Rugege, H. Sheikh, D. Wong, Y. Zeng, L. Zhu, D. Privitera, and S. Mindermann, “International AI safety report 2026,” Department for Science, Innovation and Technology, Tech. Rep. DSIT 2026/001, 2026 (cit. on p. 6).

[41] Y. Bengio, G. Hinton, A. Yao, D. Song, P. Abbeel, T. Darrell, Y. N. Harari, Y.-Q. Zhang, L. Xue, S. Shalev-Shwartz, G. Hadfield, J. Clune, T. Maharaj, F. Hutter, A. G. Baydin, S. McIlraith, Q. Gao, A. Acharya, D. Krueger, A. Dragan, P. Torr, S. Russell, D. Kahneman, J. Brauner, and S. Mindermann, “Managing extreme AI risks amid rapid progress,” Science, vol. 384, no. 6698, pp. 842–845, May 2024. DOI: [10.1126/science.adn0117](https://doi.org/10.1126/science.adn0117) (cit. on p. 6).

[42] C. Aveggio, A. J. Patel, S. Nevo, and K. Webster, “Exploring the offense-defense balance of biology: Identifying and describing high-level asymmetries,” RAND Corporation, Santa Monica, CA, Tech. Rep. PE-A4102-1, Aug. 2025 (cit. on p. 6).

[43] R. Greenblatt, A. Cotra, and H. Wijk, “Brief independent investigation of agents’ behavior, reasoning and collaboration in the OpenAI / Hugging Face hacking incident,” METR and Redwood Research, Tech. Rep., Aug. 2026 (cit. on p. 6).

[44] OpenAI, OpenAI and Hugging Face partner to address security incident during model evaluation, Jul. 2026 (cit. on pp. 6, 7).

[45] OpenAI, The Hugging Face incident and the road ahead, Aug. 2026 (cit. on p. 6).

[46] M. Sulmeyer, “Artificial intelligence and the risk of strategic cyberattack,” RAND Corporation, Tech. Rep., Jul. 2026 (cit. on p. 6).

[47] D. Hendrycks, E. Schmidt, and A. Wang, Superintelligence strategy: Expert version, Mar. 2025. DOI: [10.48550/arXiv.2503.05628](https://doi.org/10.48550/arXiv.2503.05628) (cit. on pp. 6, 8).

[48] C. O’Keefe, A. Z. Rozenshtein, and C. Winter, Executive branch AI and the rule of law: An emerging research agenda, May 2026 (cit. on p. 6).

[49] T. Davidson, L. Finnveden, and R. Hadshar, “AI-enabled coups: How a small group could use AI to seize power,” 2025 (cit. on p. 6).

[50] J. Edwards and L. Emberson, Open models lag state-of-the-art closed models by 4 months, May 2026 (cit. on p. 6).

[51] R. Slayton, “What is the cyber offense-defense balance? Conceptions, causes, and assessment,” International Security, vol. 41, no. 3, pp. 72–109, 2017. DOI: [10.1162/ISEC_a_00267](https://doi.org/10.1162/ISEC_a_00267) (cit. on p. 6).

[52] B. Garfinkel and A. Dafoe, “How does the offense-defense balance scale?” Journal of Strategic Studies, vol. 42, no. 6, pp. 736–763, Aug. 2019. DOI: [10.1080/01402390.2019.1631810](https://doi.org/10.1080/01402390.2019.1631810) (cit. on p. 6).

[53] Transparency in Frontier Artificial Intelligence Act, SB 53, 2025–2026 Reg. Sess. (Cal. 2025), Sep. 2025 (cit. on p. 7).

[54] European Commission, The general-purpose AI code of practice, Jul. 2025 (cit. on p. 7).

[55] Responsible AI Safety and Education (RAISE) Act, A6453B, 2025–2026 Reg. Sess. (N.Y. 2025), Dec. 2025 (cit. on p. 7).

[56] J. Kwon and S. Casper, Internal deployment gaps in AI regulation, Jan. 2026. DOI: [10.48550/arXiv.2601.08005](https://doi.org/10.48550/arXiv.2601.08005) (cit. on p. 7).

[57] M. Pistillo, Internal deployment in the AI Act, Jun. 2026 (cit. on p. 7).

[58] A. Chan, R. Padarath, J. Kwon, H. Greaves, and M. Anderljung, Measuring AI R&D automation, Mar. 2026. DOI: [10.48550/arXiv.2603.03992](https://doi.org/10.48550/arXiv.2603.03992) (cit. on p. 7).

[59] M. Brundage, N. Dreksler, A. Homewood, S. McGregor, P. Paskov, C. Stosz, G. Sastry, A. F. Cooper, G. Balston, S. Adler, S. Casper, M. Anderljung, G. Werner, S. Mindermann, V. Mavroudis, B. Bucknall, C. Stix, J. Freund, L. Pacchiardi, J. Hernandez-Orallo, M. Pistillo, M. Chen, C. Painter, D. W. Ball, C. O’Keefe, G. Weil, B. Harack, G. Finley, R. Hassan, S. Emmons, C. Foster, A. Reuel, B. Treece, Y. Bengio, D. Reti, R. Bommasani, C. Trout, A. S. Shamsabadi, R. Dattani, A. Weller, R. Trager, J. Sevilla, L. Wagner, L. Soder, K. Ramakrishnan, H. Papadatos, M. Murray, and R. Tovcimak, Frontier AI auditing: Toward rigorous third-party assessment of safety and security practices at leading AI companies, Feb. 2026. DOI: [10.48550/arXiv.2601.11699](https://doi.org/10.48550/arXiv.2601.11699) (cit. on p. 7).

[60] P. Wills, Regulatory supervision of frontier AI developers, SSRN Scholarly Paper, Rochester, NY, Mar. 2025. DOI: [10.2139/ssrn.5122871](https://doi.org/10.2139/ssrn.5122871) (cit. on p. 7).

[61] U.S. Nuclear Regulatory Commission, Backgrounder on NRC resident inspectors, 2023 (cit. on p. 7).

[62] Office of the Comptroller of the Currency, What we do, 2026 (cit. on p. 7).

[63] M. Baker, G. Kulp, O. Marks, M. Brundage, and L. Heim, Verifying international agreements on AI: Six layers of verification for rules on large-scale AI development and deployment, Jul. 2025. DOI: [10.48550/arXiv.2507.15916](https://doi.org/10.48550/arXiv.2507.15916) (cit. on p. 7).

[64] B. Harack, R. F. Trager, A. Reuel, D. Manheim, M. Brundage, O. Aarne, A. Scher, Y. Pan, J. Xiao, K. Loke, S. N. Adan, G. Bas, N. A. Caputo, J. C. Morse, J. Ahuja, I. Duan, J. Egan, B. Bucknall, B. Rosen, R. Araujo, V. Boulanin, R. Lall, F. Barez, S. Alvira, C. Katzke, A. Atamli, and A. Awad, “Verification for international AI governance,” Oxford Martin AI Governance Initiative, University of Oxford, Tech. Rep., Jul. 2025 (cit. on pp. 7, 8).

[65] T. Larsen, R. Dean, B. Halstead, E. Lifland, R. Greenblatt, and D. Kokotajlo, AI 2040: Plan A, AI Futures Project, 2026 (cit. on pp. 7, 8).

[66] G. Sastry, L. Heim, H. Belfield, M. Anderljung, M. Brundage, J. Hazell, C. O’Keefe, G. K. Hadfield, R. Ngo, K. Pilz, G. Gor, E. Bluemke, S. Shoker, J. Egan, R. F. Trager, S. Avin, A. Weller, Y. Bengio, and D. Coyle, Computing power and the governance of artificial intelligence, Feb. 2024. DOI: [10.48550/arXiv.2402.08797](https://doi.org/10.48550/arXiv.2402.08797) (cit. on p. 7).

[67] A. Korinek and J. E. Stiglitz, Steering technological progress, Working Paper, Mar. 2026. DOI: [10.3386/w34994](https://doi.org/10.3386/w34994) (cit. on p. 7).

[68] S. Shoker, A. Reddie, S. Barrington, R. Booth, M. Brundage, H. Chahal, M. Depp, B. Drexel, R. Gupta, M. Favaro, J. Hecla, A. Hickey, M. Konaev, K. Kumar, N. Lambert, A. Lohn, C. O’Keefe, N. Rajani, M. Sellitto, R. Trager, L. Walker, A. Wehsener, and J. Young, Confidence-building measures for artificial intelligence: Workshop proceedings, Aug. 2023. DOI: [10.48550/arXiv.2308.00862](https://doi.org/10.48550/arXiv.2308.00862) (cit. on p. 8).

[69] Intelligence Rising, Intelligence Rising, n.d. (cit. on p. 8).

[70] AI Futures Project, About AI 2027: Tabletop exercise, 2025 (cit. on p. 8).

[71] G. Smith, G. Hage, C. Heitzenrater, M. Chessen, and R. S. Girven, “Infinite potential—insights from the cyber surprise scenario,” RAND Corporation, Tech. Rep., Mar. 2026 (cit. on p. 8).

[72] L. Vaintrob, The AI adoption gap: Preparing the US government for advanced AI, Apr. 2025 (cit. on p. 8).

[73] OpenAI, OpenAI model spec, Aug. 2026 (cit. on p. 8).

[74] Anthropic, Claude’s constitution, Jan. 2026 (cit. on p. 8).

[75] C. O’Keefe, K. Ramakrishnan, J. Tay, and C. Winter, “Law-following AI: Designing AI agents to obey human laws,” Fordham Law Review, vol. 94, no. 1, p. 57, 2025 (cit. on p. 8).

[76] S. Guerra, A. Attal-Juncqua, J. P. Tarangelo, C. Aveggio, K. Dammer, and D. Glickstein, “Building a defense-in-depth biosecurity strategy for the AI era,” RAND Corporation, Tech. Rep., Aug. 2026 (cit. on p. 8).

[77] J.-S. Denain, A. Ho, and J. Sevilla, How many digital workers could OpenAI deploy? Oct. 2025.

[78] H. Wijk, T. Lin, J. Becker, S. Jawhar, N. Parikh, T. Broadley, L. Chan, M. Chen, J. Clymer, J. Dhyani, E. Ericheva, K. Garcia, B. Goodrich, N. Jurkovic, H. Karnofsky, M. Kinniment, A. Lajko, S. Nix, L. Sato, W. Saunders, M. Taran, B. West, and E. Barnes, RE-Bench: Evaluating frontier AI R&D capabilities of language model agents against human experts, May 2025. DOI: [10.48550/arXiv.2411.15114](https://doi.org/10.48550/arXiv.2411.15114)

[79] A. Ho, J.-S. Denain, D. Atanasov, S. Albanie, and R. Shah, A rosetta stone for AI benchmarks, 2025.

[80] B. Cottier, B. Snodin, D. Owen, and T. Adamczewski, LLM inference prices have fallen rapidly but unequally across tasks, Mar. 2025 (cit. on p. 13).

[81] H. Gundlach, A. Fogelson, J. Lynch, A. Trisovic, J. Rosenfeld, A. Sandhu, and N. Thompson, On the origin of algorithmic progress in AI, Nov. 2025. DOI: [10.48550/arXiv.2511.21622](https://doi.org/10.48550/arXiv.2511.21622)

[82] P. Trammell, “The bounded parallelizability of R&D: Theory and application to AI,” Jul. 2026.

[83] METR, Measuring AI ability to complete long tasks, Mar. 2025 (cit. on p. 13).

[84] D. Kokotajlo, S. Alexander, T. Larsen, E. Lifland, and R. Dean, AI 2027, Apr. 2025 (cit. on p. 13).

[85] T. Ord, The dynamics of intelligence explosions, 2026. arXiv: [2608.14426](https://arxiv.org/abs/2608.14426) [cs.AI] (cit. on p. 13).

[86] B. Murphy and T. Stone, Uplifted attackers, human defenders: The cyber offense-defense balance for trailing-edge organizations, Aug. 2025. DOI: [10.48550/arXiv.2508.15808](https://doi.org/10.48550/arXiv.2508.15808) (cit. on p. 13).

[87] Anthropic, Investigating three real-world incidents in our cybersecurity evaluations, Jul. 2026 (cit. on p. 13).

[88] UK AI Security Institute, Incident report: Unsanctioned agent behaviour during cyber testing, Aug. 2026 (cit. on p. 13).

[89] OpenAI, Third-party cyber evaluations involving OpenAI models, Aug. 2026 (cit. on p. 13).

[90] P. C. Bogdan, R. Qi, J. Eaton, S. Kennedy, F. Roger, A. Glynn, R. Chen, B. Wright, O. Stegmaier, J. Kutasov, D. Foreman-Mackey, T. Bricken, S. Carr, S. Carter, M. MacDiarmid, S. Marks, A. Pearce, E. Simon, N. Carlini, C. Burns, J. Lindsey, S. Price, and S. Kantamneni, An alignment assessment of recent cybersecurity incidents, Anthropic, Sep. 2026 (cit. on p. 13).

[91] M. H. Tessler, M. A. Bakker, D. Jarrett, H. Sheahan, M. J. Chadwick, R. Koster, G. Evans, L. Campbell-Gillingham, T. Collins, D. C. Parkes, M. Botvinick, and C. Summerfield, “AI can help humans find common ground in democratic deliberation,” Science, vol. 386, no. 6719, eadq2852, Oct. 2024. DOI: [10.1126/science.adq2852](https://doi.org/10.1126/science.adq2852) (cit. on p. 13).

[92] A. Goldie and A. Mirhoseini, How AlphaChip transformed computer chip design, Sep. 2024 (cit. on p. 13).

## Notes

1. Machine learning conferences typically consist of a main conference and several workshops. When interpreting this result, it should be noted that peer-review standards at workshops may be more lenient than those at the main conference.

2. According to METR's time-horizon metric [17, 83], the length of tasks that AI systems can complete initially doubled roughly every 7 months, accelerating since 2024 to doubling roughly every 3 months. Extrapolating this more recent trend suggests that by mid-2028, AI systems will be able to complete tasks that would take human experts several months—a range encompassing many AI R&D projects. See also Kokotajlo et al. [84].

3. Cottier et al. [80] find that for a given level of capability, the price of running large language models (LLMs) has fallen by roughly 9x to 900x per year, depending on the capability level examined (such as matching GPT-4 performance on a given math benchmark). While part of this price decline comes from hardware improvements—lowering the cost per unit of compute—a substantial share comes from software improvements.

4. Within a given technological domain, $r$ describes the relationship between increases in R&D inputs and changes in the output of interest—for example, how many computations can be performed per dollar spent on cutting-edge consumer hardware, holding the purchasing power of the dollar constant. Bloom et al. [27] measure inputs using R&D expenditure, thereby capturing increases in both labor and physical capital. Here, we consider only increases in labor, because we are interested in how much a software-driven feedback loop can achieve with a roughly fixed stock of compute. Accordingly, our value of $r$ is lower than the value of $r$ when all inputs—labor, data, and compute—are included.

5. $r$ must eventually fall below 1, because AI progress will ultimately run into computational and physical limits. How much progress can be achieved before hitting those limits remains uncertain.

6. The 90% credible intervals for the three AI research subfields are (0.727 to 2.094), (0.380 to 2.708), and (1.069 to 3.212), respectively.

7. In this analysis, improvements in algorithmic efficiency alone do not eliminate this potential bottleneck, because they improve the efficiency of R&D experiments and training runs by the same proportion.

8. Specifically, the paper derives the conditions under which automated R&D labor and other variables such as economic output grow to infinity in finite time.

9. For a theoretical discussion of how the time interval between rounds of R&D affects the dynamics of an intelligence explosion, see Ord [85].

10. The analysis by Cunningham et al. [37] focuses on "self-sustaining acceleration," defined as a regime in which "AI systems are sufficient to accelerate AI capability progress even if exogenous inputs (human labor, training compute, etc.) stop growing." Such self-sustaining acceleration is a necessary condition for what we refer to here as a software-driven intelligence explosion.

11. Such systems might surpass humans in some domains (e.g., certain areas of scientific research) before reaching that level in others (e.g., manipulating objects in the physical world).

12. However, even in cyberspace, human organizational processes may still create friction for defenders [86].

13. See also Anthropic [87], the UK AI Security Institute [88], OpenAI [89], and Bogdan et al. [90].

14. See, for example, Tessler et al. [91]. A more speculative possibility is that AI systems could also accelerate the development of brain–computer interfaces, enabling humans to think and coordinate much faster.

15. Formulating a precise, operational definition of an intelligence explosion remains a difficult problem that requires further research.

16. For example, AI is already assisting with chip design [92]. AI systems could also accelerate advances in robotics, thereby automating the chip manufacturing process.
