---
title: "Scaling! Building an Academic Twin with Hermes Agent"
date: 2026-09-21T23:00:00+08:00
category: { name: "Tech", slug: tech }
tags: ["AAAR"]
summary: "Scaling laws aren't just for models—they apply to users, too."
---

## Introduction

Last February, I wrote an article titled [*AAAR: Methodologies and Experiences for Accelerating Academic Research with AI*](https://mp.weixin.qq.com/s/ge-KVWtyXxvKWH8rm-4tww), in which I tried to categorize AI applications in the social sciences into five levels: RA, Supervisor, Domain expert, Agent, and Governance. Back then, the focus was mainly on integrating AI into daily workflows as a **research assistant**, academic peer, and specialized tool; Agents appeared mostly as **passively** responding advisors or silicon-based survey respondents. With the rise of **Coding Agents** like Claude Code and Cursor, along with the leaps in Agent capabilities from **Opus 4.5**, our AI can finally access a user's local environment reliably, exercise planning and autonomous execution, and take over far more day-to-day tasks.

Moving from Chatbot to Agent was a huge leap for AI—it can finally do real productivity work and hit **knowledge workers** hard (reducing humans to mere **Accept**-clicking machines—just kidding).

OpenClaw's creator Peter Steinberger explored Opus 4.5's autonomous capabilities early on and hacked together **the Crayfish**, which went viral on X for a while before sweeping across China during the Spring Festival. The main problem the Crayfish solved was that tools like Claude Code and Cursor still had a barrier to entry for the general public: they mostly required working in a terminal or IDE, configuring environments, and understanding some basic workflows. In terms of interaction, OpenClaw could plug into all kinds of chat apps and instant messengers, making things much more convenient and letting users experience what it feels like to be the boss. Yet half a year later, everything has gone quiet, and the Crayfish already feels like a relic from the last century.

Even so, over the past six months I've still gotten a lot of work done with the Crayfish—chatting and bantering, fixing bugs remotely, sharing my bot with friends so they could try frontier models, and so on.

So here, I'd like to share my experience with everyone. My primary use case is building my own academic twin—**scaling myself**—while also having a mirror version of myself that can talk back from a different perspective. This post is purely personal experience; if you have any thoughts or suggestions, feel free to reach out.

## Why You Need an Academic Twin

Let me start by introducing a few concepts. When talking with teachers and friends, I've noticed that people's **biases** about AI capabilities often stem from not being clear about which layer of tool they are actually using.

#### **From LLM to Agent**

LLM, Chatbot, and Agent are three different layers of concepts. An **LLM** is essentially a set of trained weights that takes input, performs computation, and outputs text or other content. It can have strong knowledge and reasoning abilities, but the model itself has no files, terminal, browser, or workspace, and cannot independently execute tasks in a real environment. A **Chatbot** adds a conversational interface on top of the model, allowing ordinary users to interact continuously with it in natural language. ChatGPT's significance came not only from the GPT model itself, but also from turning a large model into a product the public could directly use.

As for **Agent**—some translate it as "proxy" (*daili*), others as "intelligent agent" (*zhinengti*), and I prefer the latter—it further equips the model with autonomous planning, tool calling, and environment interaction. Upon receiving a task, it can read instructions and the local environment, plan the next steps, invoke tools like files, terminals, and browsers, and then inspect and revise based on execution results until it delivers the output or asks for human intervention. Thus, the basic structure of an Agent can be understood as a loop: plan, execute, observe, adjust. If an LLM or Chatbot is like a knowledge worker who can only talk to people inside an empty room, then an Agent is equivalent to giving them a **computer, reference materials, internet access, and a workspace**, enabling them to actually get work done.

![](https://cdn.jsdelivr.net/gh/yuzhangnju/image2025/image-20260921182440395.png)

#### **Harness: Connecting Models, Tools, and Environments**

"Harness" originally refers to the straps and fittings used to hitch a horse; in the current Agent context, it can be understood as the **scaffolding** connecting models, tools, and environments. Model capability determines the baseline level of intelligence, while the Harness determines what context the model receives, which tools it can use, how it executes actions, how it checks results, and how it recovers when things go off track. The same model placed in different Harnesses can perform noticeably differently. For instance, how Claude understands a project and calls tools inside Claude Code is not quite the same as in other Agent frameworks.

People used to focus on **prompt engineering**; now we're also talking about **context engineering** and **harness engineering**. The common question behind all these concepts is how to provide models with better task information, tools, and feedback mechanisms. Working with an Agent is somewhat similar to **advising students**: only after understanding their strengths and weaknesses can you judge which tasks can be delegated briefly, which requirements must be spelled out explicitly, and which actions need strict guardrails. The model isn't the only factor determining the outcome—environment organization, permission design, and acceptance criteria matter just as much.

![](https://cdn.jsdelivr.net/gh/yuzhangnju/image2025/image-20260921182909724.png)

#### **From Session Tools to a Long-Term Twin**

The web version of ChatGPT can already handle plenty of tasks, but we can't keep copying, pasting, and switching back and forth between chat windows forever. Claude Code and Codex are better suited to working around specific code repositories or projects, with strong coding and project execution capabilities. However, if you want AI to reside long-term in a stable environment, **remember** the user and projects across sessions, and accept tasks anytime via **instant messaging**, you need a different product form.

![](https://cdn.jsdelivr.net/gh/yuzhangnju/image2025/01-tool-vs-avatar.jpg)

The key to an academic twin isn't just stronger capability—it's a shift in the **collaborative relationship**. Session tools are usually opened proactively by the user to help with the task at hand, and the relationship ends when the task is over; a **twin** has a relatively stable identity, materials, working environment, and long-term memory, allowing it to continuously push tasks forward and accumulate experience. At the same time, greater agency means higher permissions and higher risks. Users need to move from "how to prompt a model" to "how to define tasks, set boundaries, track execution, and verify results."

#### **Scaling Yourself**

The industry has long talked about **Scaling Laws**—improving capability by increasing model parameters, training data, or test-time compute. In my view, though, the target of scaling doesn't have to be just the model; it can also be **the researcher themselves**. Traditionally, one way researchers expanded their personal capacity was by training students, gradually passing down topic selection, data, methods, writing, and judgment standards to the next generation. Students absorb part of their advisor's knowledge and methodology, which can be seen as a slow, long-term form of human knowledge distillation.

Building an academic twin offers another path: turning your CV, research materials, working habits, academic taste, and methodology into digital assets that an Agent can understand and execute. Ideally, while a researcher is attending a conference or handling other matters, multiple twins can simultaneously read literature, run analyses, manage experiments, and revise drafts, horizontally scaling parts of the research workflow.

![Scaling Yourself](https://cdn.jsdelivr.net/gh/yuzhangnju/image2025/02-scaling-yourself.jpg)

The value of this process isn't just higher output—it also pushes researchers to re-examine how they work. Much of research experience originally exists as tacit knowledge: how to judge research taste, which data sources are more reliable, what kinds of results warrant extra skepticism, how a paper should be framed. Only by making these judgments explicit can they be transformed into compounding workflows.

#### **Why Now**

Building a long-term twin was quite difficult two years ago—mainly because model capabilities were too weak and harnesses were immature—but things have recently come together. First, frontier models have seen major gains in coding ability, allowing them to call tools, access environments, and execute multi-step tasks much more reliably. Second, context management, persistent memory, and **Skills** mechanisms have matured, letting Agents accumulate understanding of users and projects across sessions. Third, messaging channels like Feishu and scheduled tasks make asynchronous collaboration possible. Finally, API prices keep dropping, so cheaper models can handle a large share of routine tasks. Together, these shifts in models, memory, tools, communication, and cost have made running a personal long-term Agent far more practical.

## Why Choose Hermes Agent

#### **Positioning of Hermes Agent**

[Hermes Agent](https://hermes-agent.nousresearch.com/docs/) is an open-source general-purpose Agent from Nous Research under the MIT license, supporting multiple models, CLI, a messaging Gateway, persistent memory, Skills, scheduled tasks, and various execution backends. One of its standout features is being **self-improving**: when a user corrects its behavior or supplements its methods during work, the Agent can update its memory and organize successful workflows into reusable Skills. Compared to one-off chats, this mechanism is much better suited to long-term collaboration. Judging from [OpenRouter's Agent usage data](https://openrouter.ai/apps/hermes-agent), Hermes has consistently maintained high usage.

#### **Hermes, OpenClaw, and Codex**

Different Agents serve different niches. Claude Code and Codex are geared toward code repositories and concrete projects, making them ideal for code-intensive research. OpenClaw leans more toward a multi-channel personal assistant with a rich ecosystem, though its overall system and configuration are relatively complex. Hermes Agent likewise supports long-running execution and messaging interaction, while placing stronger emphasis on multi-model support, persistent memory, and the Skills learning loop.

I currently run multiple **twin** instances. My main driver is Hermes + Astra, paired with OpenClaw + DS 4.1flash. I use Hermes as my primary setup mainly because OpenClaw breaks too easily—it often dies mysteriously right after an upgrade. Still, just to be safe, I keep OpenClaw installed as a backup: whenever there are network hiccups, OpenClaw can step in temporarily, and DeepSeek 4.1 flash is both fast and cheap.

![](https://cdn.jsdelivr.net/gh/yuzhangnju/image2025/image-20260921183923979.png)

## How to Build an Academic Twin

#### **Distilling Yourself**

The first step in building a twin is distilling yourself.

My approach is to put together a fairly complete **CV**—including education and work history, published papers, research directions, and ongoing projects—and hand it to the Agent. After that, through real tasks, I gradually supplement project statuses, frequently used tools, and stable preferences. Compared to copy-pasting a huge generic persona prompt, an identity and memory built from real materials and ongoing collaboration is usually far more targeted.

Hermes stores identity, user information, memory, sessions, and Skills in its working directory. The internal layout may evolve across versions, but from the user's perspective, you can think of it as the following **long-term assets**:

```python
~/.hermes/
├── SOUL.md        # Agent identity, tone, and stable behavioral principles
├── memories/
│   ├── USER.md    # User information and preferences
│   └── MEMORY.md  # Environment facts, project progress, and lessons learned
├── sessions/      # Historical sessions
└── skills/        # Reusable working methods
```

#### Give It a Room of Its Own

Graduate students need a desk, and a twin likewise needs a stable runtime environment. I use a dedicated **MacBook Air**, which cost around 6,500 RMB with the education discount and national subsidy (I bought it in the first half of this year; prices have gone up quite a bit since). It stays powered on all the time, dedicated to running Agents; even during brief power outages, it can keep going on battery. The primary value of a dedicated machine is isolation: if an Agent messes up files or environment configs, it won't directly affect my main computer.

Hermes itself doesn't demand much local compute. If you're using cloud models underneath, an old spare laptop or a low-spec cloud server can usually handle it. Cloud servers are convenient for remote deployment, but configuring, upgrading, and accessing local files can be a bit more cumbersome; a dedicated computer makes it much easier to replicate a researcher's existing software and directory layout. Personally, I prefer **Mac**, because Windows environments, paths, and PowerShell can add extra setup overhead—no need to force Astra into a boss fight with PowerShell.

Once the hardware is ready, you'll also need to set up research tools like Python, Stata, R, LaTeX, and Zotero, keeping the directory structure as close to your main workspace as possible. Here, some people might ask whether you need to install **Stata MCP**—actually, you don't. Just tell the Agent that Stata is installed on the machine, and the model can invoke it directly through Stata's Python interface.

#### **Interaction Channels**

I interact with my Agent mainly through **Feishu**. Feishu adapted to the Crayfish very early on, and connecting it to Hermes is straightforward. As a flagship workplace app, Feishu's support for documents, group messages, hyperlinks, and Markdown formatting is far better than WeChat's, and the Feishu CLI is getting more and more powerful. I recommend using Feishu—and in fact, I believe **every modern bureaucratic organization should run on Feishu**.

## Deploying and Configuring Hermes Agent

The official release currently offers both a desktop app and a CLI version. On macOS, Linux, or WSL2, you can install it with the following commands, then run initialization, model selection, and an environment check:

```bash
# macOS / Linux / WSL2
curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash

# If you are using zsh, reload your shell
source ~/.zshrc

# Initialize, select a model, and check the environment
hermes setup
hermes model
hermes doctor --fix
```

On native Windows, you can run the official install script in PowerShell:

```powershell
iex (irm https://hermes-agent.nousresearch.com/install.ps1)
```

If cloning the repository or downloading dependencies fails during installation, first check your network and rerun the install command—in mainland China, unstable connections often cause **errors**, so just try a few more times. After installation, you'll enter the setup wizard, where you can configure models, connected instant messaging tools, and more.

```bash
# Quick setup via Nous Portal
hermes setup --portal

# View help, switch models, check component status
hermes --help
hermes model
hermes status --all

# Launch interactive mode directly without subcommands
hermes
```

**P.S.**: If you run into trouble installing it, you can just have your AI install it for you, or check out some tutorials on Bilibili.

#### **Connecting to Feishu**

Feishu integration can be completed via the Gateway wizard. The wizard supports scanning a QR code to create an app, or manually entering the App ID and Secret from the Feishu Open Platform:

```bash
# Configure messaging channels
hermes gateway setup

# Start the Gateway in the foreground
hermes gateway
```

If the QR code flow isn't available, you can also manually write the credentials into `~/.hermes/.env`. The snippet below is only a structural example—real App Secrets should never be placed in public articles, code repositories, or group chats:

```dotenv
FEISHU_APP_ID=cli_xxx
FEISHU_APP_SECRET=secret_xxx
FEISHU_DOMAIN=feishu
FEISHU_CONNECTION_MODE=websocket

# Recommended: restrict which users are allowed to access the bot
FEISHU_ALLOWED_USERS=ou_xxx,ou_yyy
```

A persistent WebSocket connection doesn't require a public IP, making it ideal for local computers and private servers. For specific permissions, event subscriptions, and environment variables, refer to the [Feishu integration documentation](https://hermes-agent.nousresearch.com/docs/user-guide/messaging/feishu). The first private chat may require pairing, which you can approve or revoke from the command line:

```bash
hermes pairing list
hermes pairing approve <platform> <code>
hermes pairing revoke <platform> <user-id>
```

## Case Demonstrations

#### **Feishu Integration in Action**

Going into the Feishu **Developer Console** (open.feishu.cn), you can see your bots, as shown below:

![](https://cdn.jsdelivr.net/gh/yuzhangnju/image2025/image-20260921213318470.png)

The bots I actually use are **Xu Changqing** and **Lin Yeping**, where Lin Yeping is powered by Astra on Hermes, and Xu Changqing runs OpenClaw + DeepSeek V4.1 Flash.

Let's have Lin Yeping introduce himself:

![](https://cdn.jsdelivr.net/gh/yuzhangnju/image2025/image-20260921213527871.png)

![](https://cdn.jsdelivr.net/gh/yuzhangnju/image2025/image-20260921214325623.png)

![](https://cdn.jsdelivr.net/gh/yuzhangnju/image2025/image-20260921214417490.png)

#### **Government Open Data DID**

To test whether the twin could complete a relatively full social science workflow, I prepared a **practice** DID question: does government open data affect residents' Political Trust? I had previously provided my working directory, which contained prefecture-level public data opening pilots, individual-level micro-survey data, and some incomplete Stata code. I noted that the code was for reference only and asked the Agent to inspect the data on its own and complete the analysis.

The Agent then read the data, merged the panel, ran the regressions, and used my local LaTeX installation to compile a fairly complete PDF report of the results.

![](https://cdn.jsdelivr.net/gh/yuzhangnju/image2025/image-20260921214723603.png)

Reading through it, the results are actually quite decent. You can try it out on a few projects of your own.

#### **Installing Economics Skills**

There are some great econ skills available online, such as **[AI Skills for Economists](https://github.com/meleantonio/awesome-econ-ai-stuff)**. I sent the GitHub URL to the Agent and asked it to inspect and install the applicable Skills. The Agent identified 17 standard `SKILL.md` files covering IV, DID, and RDD in R, panel data processing in Python, Stata regressions, writing economics models in LaTeX, as well as literature reviews and paper writing.

Compared to research websites that only offer fixed workflows, the advantage of a general-purpose Agent is that its capabilities keep expanding. Researchers can both install existing Skills and package their own working methods into new Skills.

## What Does Generating a Complete Paper Mean?

Another question worth discussing is: can an Agent directly generate a complete paper? The answer is **of course it can**. I tested a fairly complete task, asking AI to write an English paper titled *Gig Economy and Crime: The Causal Effect of Food Delivery Platform Expansion on Urban Crime Rates in China*. The research idea was: food delivery platform expansion absorbs a large number of riders, and employment may affect crime, so has the gig economy reduced urban crime rates? I handed the research question, basic setup, and materials to **Cursor**, using Opus 4.6 at the time, and had it complete the entire draft (using simulated data).

The whole process took about an hour and cost roughly 200 RMB in API fees (with domestic models, it might only cost a few yuan), yielding 41 pages covering the abstract, literature review, theoretical mechanisms, DID, placebo tests, robustness checks, and references.

![](https://cdn.jsdelivr.net/gh/yuzhangnju/image2025/image-20260921220702500.png)

The **dream figure** based on simulated data:

![](https://cdn.jsdelivr.net/gh/yuzhangnju/image2025/image-20260921220728210.png)

In software engineering, the saying used to be *Talk is cheap, show me the code*. As frontier models' coding abilities improve, the cost of producing code itself is dropping; everyone is coding with AI, and knowing how to properly make wishes to AI has become what matters—hence *Code is cheap, show me the talk*. In academia, people used to say *Idea is cheap, show me the paper*, because turning an idea into a finished paper required long-term execution; the next phase may shift toward *Paper is cheap, show me the idea*. Perhaps in the future, research will return to being driven by genuine curiosity. This year, submissions to ICLR, a major computer science conference, exceeded all previous years combined. The DDoS attack on CS conferences has already arrived; in the social sciences, due to paywalls and a few other factors, that day will come a bit later—but it's only a matter of time.

![](https://cdn.jsdelivr.net/gh/yuzhangnju/image2025/image-20260921220319293.png)

## Advantages and Limitations of an Academic Twin

#### **Immediacy, Continuity, and Traceability**

Assigning tasks through Feishu feels natural. Researchers don't have to stay glued to their computers: the Agent executes independently upon receiving a task, returns the results when done, and revises based on feedback if issues arise—giving you a real taste of **being the boss**. Execution logs are usually preserved, so researchers can trace which commands were run and which files were read. As memory and Skills accumulate, the Agent also grows more familiar with project context and personal preferences, evolving from a temporary tool into a steadier collaborator.

#### **Verification Challenges and Information Digestion**

A dedicated machine provides isolation, but it also raises **verification costs**. If an Agent is cleaning data and writing Stata code on another computer, the researcher won't necessarily see intermediate data and code changes in real time the way they would locally. The more autonomously a twin can execute, the more you need to design logging, syncing, spot-checking, and rollback mechanisms up front—otherwise the time saved during execution can end up being paid back during verification.

Another issue is **information digestion**. AI can generate long reports, screen massive batches of abstracts, and run multiple sets of regressions in a short time, yet researchers may not have enough time to actually absorb all of that output. What Terence Tao called "proof indigestion" is going to become a major problem—and not just in mathematics.

## Bonus Notes

- Part of this post was written by AI. I originally wanted to **write it by hand**, but it's just too hard—once you get lazy, there's no going back. Now I finally understand why losing weight is so hard, damn it!
- Running two Agents side by side is genuinely necessary for redundancy, so when one crashes, the other can fix it;
- On macOS, I recommend **Amphetamine**, a free and handy app that keeps the system awake and prevents it from going to sleep.
