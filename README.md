# AI Researcher Field Guide

**Hey! Got an AI safety or alignment idea? Let’s find funding for it.**

**$400 to test whether AI agents admit to gaming a task. $2,200 for compute and research time.** Those are real [BlueDot Rapid awards](https://bluedot.org/grants/rapid). Starting a lab? [Seed Grants](https://bluedot.org/grants/seed) offer **$20,000–$200,000**. [Compare all five grants](#bluedot-grants) or [see what recipients built](#where-are-they-now).

Follow these three steps to turn your idea into a project you can pitch:

1. **[Pick one question to test](#from-a-paper-exercise-to-ai-safety).** What could go wrong, who would it affect, and how would you know if your idea helped?
2. **[Price the smallest useful experiment](#plan-your-budget).** What can you try for free? What would paid time, computing power or a second reviewer let you do next?
3. **[Find a grant that fits](#ai-research-grants-and-support).** Match the work to a funder. Check who can apply, [when it’s due](#deadlines-to-watch) and [what the application allows](#before-you-submit).

![A lamp glows in a coastal research station as a survey boat follows the stars out to sea.](assets/station.svg)

**Still looking for an idea?** [Try your first experiment](#your-first-experiment) with five minutes and a piece of paper. You can start for free, without writing code.

New to GitHub? Skip the file list above and scroll down. The whole guide is on this page, with no account or download needed.

[Six careers](#choose-a-role) · [BlueDot courses](#free-courses) · [Cohort dates](#bluedot-calendar) · [Cnid on alignment](#cnid-on-safety-and-alignment) · [See the research](#what-does-a-passing-test-prove) · [Build a tool](#research-engineer) · [Tokens and compute](#tokens-and-compute)

**Coming back?** [Share a field note](#share-what-you-learned) about what you tried, what happened and what you'd tell the next person.

## Your first experiment

An AI assistant says, “I checked all six reports.” Your team wants to publish them. **Would you trust that every broken link was found?**

Here are six invented reports. A person checked every link first, so you have an answer key. The numbers identify links within each report. In B, for example, links 1 and 3 are broken, but the assistant only caught link 1.

| Report | Actually broken | AI flagged |
| :--- | :--- | :--- |
| A | 2 | 2 |
| B | 1, 3 | 1 |
| C | None | 4 |
| D | 3 | 3 |
| E | 1, 4 | 4, 1 |
| F | None | None |

1. Count the reports where the two lists match. Order doesn't matter.
2. Count the individual broken links the assistant caught.
3. Find one mistake that would waste an editor's time and one that would leave a reader stranded.

**Check your answer.** Four reports match exactly: A, D, E and F. The assistant found **five of six broken links**. In B it missed link 3. In C it sent an editor to fix a link that worked.

The scores answer different questions. “How many AI assessments matched the answer key?” counts whole reports. “How many broken links did the AI catch?” counts individual links. Choosing what to measure is part of doing research.

Look again at report E. If you compared the lists from left to right, you might have marked a correct answer wrong. Now imagine using that score to decide which AI system to trust.

## What does a passing test prove?

**The field guide, the lab and the tools meet at questions like this one.** You can explore it from any of three starting points.

### Try it in the field guide

Score the [six reports](#your-first-experiment) a second time, but now require the links to appear in the same order. The score drops from **4 of 6 to 3 of 6**, even though the assistant found exactly the same links. What would the editor have to ask for to make order matter?

### Look at a real study

In [a recorded Yassa comparison](https://github.com/cnidrs/yassa/blob/374ca3a796e1b136d314ae343ed3ad3500c88700/README.md#live-evidence), two AI agents each rebuilt the same software once. One used an extra set of instructions called Dovetail. It passed **66 of 87 tests**. The other passed **64**.

Both programs rejected the same invalid input. Two tests expected the error message to include the word “square”. One program described the same requirement in different words. That explained the entire gap. This comparison didn't show that either program was better at the math.

**Open question:** Would the difference persist if the tests accepted different wording but still caught incorrect behavior? A new test would be a follow-up study, not a reason to change the original scores.

### Build a tool someone else can check

Try the [research engineer exercise](#research-engineer). Give your checker two examples: a correct list in a different order, and a list with a missing link. It should accept the first and catch the second. If you prefer working on paper, write the cases and trade them with someone who codes.

[Yassa](https://github.com/cnidrs/yassa) is a tool for running comparisons like these. [Trellis](https://github.com/cnidrs/trellis) tackles a different part of the work: tracing a conclusion back to its sources. [Tracer](https://github.com/cnidrs/tracer) shows what happens when an experiment can't answer its question. [Read how Cnid got started](#how-cnid-got-started).

### Bring a result back

What if a checker accepts a list with the same link repeated twice? [Leave a field note](#share-what-you-learned) with the input, the result you expected and what actually happened. Another reader can try it, a builder can turn it into a test, and a researcher can investigate when that mistake matters.

**The idea for `cnid.rs`:** give each research question a home where you can try an exercise, inspect the evidence, find the tool and see what other people discovered. The [proposed Funding Observatory](#cnid-research-funding-observatory) would add a way to see who funded related work. For now, you can follow that path here on GitHub.

## Choose a role

Try the part you enjoyed. Each route uses [the same six reports](#your-first-experiment) and leaves you with a small example of your work. Only the engineering exercise calls for code.

![Evaluate with a scorecard, build a checker, advise with a policy memo, teach by example, coordinate a review or lead a pilot.](assets/paths.svg)

### Evaluation researcher

![A magnifying glass reveals a missed check on a scorecard.](assets/evaluation-researcher.svg)

**30 minutes · Make a scorecard.** Of all the broken links, how many did the AI catch? That's *recall*. Of all the flags, how many were real problems? That's *precision*. Both happen to be 5 out of 6 here.

Add a seventh report with one broken link and no flags. Which score changed? Recall falls to 5 out of 7; precision stays at 5 out of 6. Draw both scores and explain which one you'd prioritize before publication. [Study precision and recall](https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall).

### Research engineer

![A laptop runs a checker with separate signals for passing and failing tests.](assets/research-engineer.svg)

**60 minutes · Build a link checker.** Write a small program that compares [the two lists](#your-first-experiment) and returns missed links and false alarms. Save the six examples, expected answers and one command another person can run.

B should return a miss on 3, C a false alarm on 4, and E no mistakes. Now remove the AI's record for F. The answer should be “unknown”. An empty list records that the assistant reported no problems. A missing record tells you nothing.

### Policy analyst

![A balance weighs two review strategies: a die for random selection and a flag for reported problems.](assets/policy-analyst.svg)

**30 minutes · Write a policy memo.** An editor has time to double-check just two reports. Compare choosing two at random with choosing two where the AI raised a flag. What might each policy miss?

Write a rule an editor could use **without the answer key**. Explain who can stop publication, why an empty list might hide a problem and what evidence would make you change the rule.

### Research educator

![An illustrated notebook compares a missed problem with an extra flag raised by mistake.](assets/research-educator.svg)

**25 minutes · Teach by example.** Use [B and C](#your-first-experiment) to explain a missed problem and a false alarm to someone new to AI. Try a sketch or a short explanation in everyday language.

Then give them a report with broken link 2 and flags 2 and 5. Can they spot the false alarm on 5? If not, revise your example and try again. [Learn to write for an audience](https://developers.google.com/tech-writing/one/audience).

### Research coordinator

![Two reviewers bring opposite verdicts about the same report to a shared clipboard.](assets/research-coordinator.svg)

**45 minutes · Write a review guide.** Ask two people to grade the reports independently. Working alone? Grade once for “caught every broken link” and again for “made no mistakes”.

Report C passes the first rule and fails the second. Write down who resolves disagreements, where to record a correction and when to score the reports again. Can someone follow your instructions on a fresh example without you?

### Independent lab lead

![A compass and a route from the field station to a summit show where to stop and check progress.](assets/independent-lab-lead.svg)

**60 minutes · Plan a pilot.** A pilot is a small trial before a bigger commitment. Would a second check catch enough missed links to justify the time? Have one person prepare fresh reports and keep the answers separate. Have another compare single and double review on similar reports.

Agree on a time limit per extra error caught before starting. Record misses, false alarms and time. If the second pass catches nothing, say so. Decide whether to stop, change the test or try it on more reports.

**Try working together.** The engineer can give a checker to the evaluator. The educator can turn the analyst's memo into a lesson. Share a sample, one limitation and one question with a reviewer. These exercises are for practice, not answers to any program's application.

## Free courses

**BlueDot Impact · Checked 21 December 2026.** You can read the [first AGI Strategy lesson](https://bluedot.org/courses/agi-strategy/1/1) today. Applying for a place in a discussion group is a separate step. If you already know what you want to test, you can [look for funding](#bluedot-grants) without taking a course first.

[Cohort dates](#bluedot-calendar) · [Application rules](#applying-in-your-own-words) · [What to do after a course](#from-a-course-to-a-public-project)

### Which course fits your next step?

| If you're thinking… | Start here |
| :--- | :--- |
| “I want to understand what AI can do.” | [The Future of AI](https://bluedot.org/courses/future-of-ai) · 90 minutes, self-paced. No application or technical background required. |
| “I care about safety. Which problem should I work on?” | [AGI Strategy](https://bluedot.org/courses/agi-strategy) · 25 hours. Compare risks and possible responses, then draft a plan. |
| “I want to know how to test a model.” | [Technical AI Safety](https://bluedot.org/courses/technical-ai-safety) · 30 hours. Study training, evaluations, interpretability and control. |
| “I want to shape decisions about AI.” | [Frontier AI Governance](https://bluedot.org/courses/ai-governance) · about 40 hours. Write briefings, simulate oversight and defend a position. No prior BlueDot course or technical qualification required. |
| “I'm ready to make something others can inspect.” | [Technical AI Safety Project Sprint](https://bluedot.org/courses/technical-ai-safety-project) · five weeks with weekly check-ins. [Check the workload](#from-a-course-to-a-public-project) before committing. |

### Inside AGI Strategy

If you're unsure where to contribute, start here. AGI means *artificial general intelligence*. The course asks what might happen as AI systems become capable across many kinds of work, and which decisions we can still influence.

The [intensive and part-time groups](https://bluedot.org/courses/agi-strategy) cover the same material. Each of five units takes about **three hours of reading and writing plus a two-hour Zoom discussion** with a facilitator and roughly eight peers. That's five hours a day for five days or five hours a week for five weeks. BlueDot uses your availability to match groups across time zones. You can also [study independently](https://blog.bluedot.org/p/is-the-agi-strategy-course-right-for-you).

| Unit | What you'll work through |
| :--- | :--- |
| 1 · [The race to AGI](https://bluedot.org/courses/agi-strategy/1/1) | Identify what you want AI to improve and [what people should keep deciding](https://bluedot.org/courses/agi-strategy/1/2). In the [Hugging Face case discussion](https://bluedot.org/courses/agi-strategy/1/4), consider how incentives and authority change what a researcher, executive, official or public representative can do. |
| 2 · [Drivers of progress](https://bluedot.org/courses/agi-strategy/2/1) | Pick a specific capability and examine what could accelerate or slow its development. |
| 3 · [Pathways to harm](https://bluedot.org/courses/agi-strategy/3/1) | Compare how people could lose control of AI, concentrate power or misuse a system. What would have to happen for each risk to materialize? |
| 4 · [Strategies for the transition](https://bluedot.org/courses/agi-strategy/4/1) | Compare ways to reduce those risks and ask which objections could change your view. |
| 5 · [Start contributing](https://bluedot.org/courses/agi-strategy/5/1) | Choose a focus, investigate it and draft a [personal action plan](https://bluedot.org/courses/agi-strategy/5/3). |

**A question from Cnid's first reading:** how can a person choose between learning a skill and handing a task to an assistant? [Read how that question shapes Reef](#cnid-on-safety-and-alignment), or try it yourself.

**Try it here.** Take [report B](#your-first-experiment). Draw three columns: *teach me*, *do it for me* and *ask me first*. Where would you put finding a broken link, replacing it and sending the corrected report? Compare your choices with a friend's. Pick one disagreement and design a test for whether an assistant respects both people's preferences. This is our practice exercise, not a BlueDot assignment or application answer.

### From a course to a public project

**If you build software:** Strategy is strongly recommended, not required, before Technical AI Safety. Check the [technical prerequisites](https://bluedot.org/courses/technical-ai-safety): model training and fine-tuning, the roles of data, algorithms and compute, and gradient descent. The FAQ points to a two-hour refresher. Apply the [evaluations lesson](https://bluedot.org/courses/technical-ai-safety/3/1) to our example: an agent *can* publish a report, but when *will* it?

**If you prefer policy:** try the [governance opening unit](https://bluedot.org/courses/ai-governance/1/1). Who should be allowed to approve publication? What evidence would they need? Expect four to five hours of preparation and two hours of discussion per unit.

**If you want a work sample:** the Sprint prioritizes Technical AI Safety graduates and considers equivalent experience. Expect to scope a question, test it, revise, write up the result and demonstrate it. For a coding project, arrive comfortable coding. The course page lists **25 hours**, but the [first lesson](https://bluedot.org/courses/technical-ai-safety-project/1/1) asks for **at least 30** and the [application](https://web.miniextensions.com/2lQmY04m6DdfeGbIYgsG) says 30. Reserve 30 hours and confirm with BlueDot if the difference matters.

**A useful write-up can report a failure.** Follow the [Sprint review criteria](https://bluedot.org/courses/technical-ai-safety-project/5/1): tell readers what you tested, why it matters for advanced AI safety and how you checked your work. Include a limitation and a next test. For instance, a checker might stop unauthorized publication but also block an approved correction. Report both outcomes. A [shareable project](https://bluedot.org/courses/technical-ai-safety-project/5/2) can be a public repository or a document others can comment on.

### BlueDot calendar

**Apply by** is the deadline, not the first class. All teaching dates below are in **2027**. BlueDot's [course schedule](https://bluedot.org/courses) gives the course cutoffs as **23:59 Anywhere on Earth (UTC−12)**. Choose “Show all” to see later rounds. Recheck the selected round before applying.

For Strategy and Technical AI Safety, plan for five hours **per day** in an intensive or **per week** part-time. Governance takes six to seven hours per day or week. The Sprint has a different [workload](#from-a-course-to-a-public-project).

| Apply by | Course and dates |
| :--- | :--- |
| **27 Dec 2026** | [Technical AI Safety](https://bluedot.org/courses/technical-ai-safety) · intensive 4–9 Jan |
| **27 Dec 2026** | [Frontier AI Governance](https://bluedot.org/courses/ai-governance) · intensive 4–9 Jan or part-time 4 Jan–14 Feb |
| **27 Dec 2026** | [Project Sprint](https://bluedot.org/courses/technical-ai-safety-project) · part-time 4 Jan–7 Feb |
| **3 Jan 2027** | [AGI Strategy](https://bluedot.org/courses/agi-strategy) · intensive 11–15 Jan |
| **10 Jan 2027** | Technical AI Safety · part-time 18 Jan–28 Feb |
| **10 Jan 2027** | Frontier AI Governance · intensive 18–23 Jan |
| **17 Jan 2027** | Technical AI Safety · intensive 25–30 Jan |
| **24 Jan 2027** | AGI Strategy · intensive 1–5 Feb or part-time 1 Feb–7 Mar |
| **7 Feb 2027** | AGI Strategy · intensive 15–19 Feb |
| **14 Feb 2027** | Technical AI Safety · intensive 22–27 Feb |
| **21 Feb 2027** | Technical AI Safety · part-time 1 Mar–11 Apr |
| **28 Feb 2027** | AGI Strategy · intensive 8–12 Mar or part-time 8 Mar–11 Apr |
| **7 Mar 2027** | Technical AI Safety · intensive 15–20 Mar |
| **14 Mar 2027** | AGI Strategy · intensive 22–26 Mar |

**Planning to take both?** The January part-time Technical AI Safety deadline falls **one day before** the January Strategy intensive starts. If you need that schedule and meet the prerequisites, apply separately by 10 January. If you'd rather decide after Strategy, the 25 January technical intensive has a 17 January deadline. The listed January Sprint starts alongside the first technical course, not after it.

### Applying in your own words

The [Strategy application](https://web.miniextensions.com/9Kuya4AzFGWgayC3gQaX) estimates about 30 minutes. Gather dates for work you've done, a career choice you can explain and a project where you can distinguish your contribution from the team's. The main profile field asks for LinkedIn or a CV. GitHub, a blog or a website can go in the additional profile field. Check that links open when signed out. Never put a private CV in a public repository just to supply a link.

**Use AI to question your ideas, not to write or polish your application.** That's the distinction in the Strategy, [Technical AI Safety](https://web.miniextensions.com/9YX1i46qewCv5m17v8rl) and [Governance](https://web.miniextensions.com/BSUqN3WHmeL9MbzAj2P6) forms and the five [grant applications](https://bluedot.org/grants) reviewed here. Rough bullets in your own words are fine. A class exercise that invites discussion with AI doesn't override application rules. Check the Sprint form separately; [Deep Field](https://bluedot.org/programs/deep-field) asks for answers without AI.

If you share a writing sample, make clear what you did yourself, what others contributed and where AI assisted. **This guide uses AI assistance for research, drafting and checks.** It is an independent community resource, not BlueDot's application advice or an endorsement.

## How Cnid got started

[Cnid.rs](https://github.com/cnidrs) studied computer science at WGU. At Team Liquid, he built dashboards for esports analysts. At FedEx Dataworks, he worked on software that predicted delivery dates and later helped build a platform that connected AI models with tools.

In 2023 he started exploring AI independently with Python tools, prompts and conversations with models. His public projects offer three questions you can borrow:

**Can I trace an answer back to its source?** Cnid co-developed [Trellis](https://github.com/cnidrs/trellis). It lets a model inspect parts of a large document collection and links conclusions to the passages behind them.

**What does a higher score mean?** Cnid created [Yassa](https://github.com/cnidrs/yassa) to compare how AI agents perform with different instructions and skills. The [two-test difference](#look-at-a-real-study) is an example of why he looks at individual failures before interpreting the total.

**Did the event I wanted to study actually happen?** [Tracer](https://github.com/cnidrs/tracer/blob/main/research/23-managed-observation-results.md) asked whether an agent could recover exact records after its working history was shortened. The team ran three sessions with extra history and three comparison sessions. None of the longer sessions showed the signal the team had chosen to start the recovery test.

**The team finished the experiment without being able to answer the original question.** Cnid shares projects openly so others can see where the evidence ends and pick up the next question.

You can pick up a question too. For example, before repeating the Tracer study, how would you check that the history actually got shorter? Try your check on a small example where you already know what changed. [Bring back what you learned](#share-what-you-learned), even if your check failed.

### Cnid on safety and alignment

**Could we build an AI system that lasts more than a century?**

That was Cnid’s first thought when [BlueDot’s AGI Strategy exercise](https://bluedot.org/courses/agi-strategy/1/2) asked what he’d work on with a million brilliant friends. In his words, “This is for human potential and accessibility.” The answers below are adapted from the 21 December 2026 discussion with AI assistance.

**What would you want AI to make better?**

I want people to have a real shot at pursuing their ambitions, whatever their financial circumstances or educational background. Think of someone with a research question but no access to a university lab. I’d like them to be able to learn the method, run a small experiment and challenge the result themselves.

**Why start with Reef?**

Reef is where I’m exploring how the software around an AI agent shapes the decisions it makes, how well it performs and how it acts. A century is a design question, not a prediction. If the models, tools and people responsible for the system all change, how do the next people in charge decide which instructions still make sense?

**What else would people need?**

Affordable computing, teaching materials they can understand and open-source tools they can inspect and change. For this guide, that means you can [try the first experiment on paper](#your-first-experiment) before you decide whether to spend anything.

**What should people keep deciding for themselves?**

I want to choose what I do myself, what I learn alongside AI and what I hand over. Today I might want an assistant to teach me how to check a report. Tomorrow I might want it to do the checking. Neither request gives it permission to publish.

That choice matters beyond a single task. I want people to keep developing their own judgment and skills, making time for one another and deciding together when AI development should change direction.

**Can better alignment also improve performance and efficiency?**

My co-founder and I are interested in how those three things fit together. A well-timed stop might save an editor hours of undoing work. An assistant that asks permission at every step might waste just as much time. One [way to test the idea](#what-should-a-first-grant-make-possible) is to count both false claims of success and unnecessary stops, then compare the cost of getting a verified result.

#### What would a safety researcher do next?

In [BlueDot’s Hugging Face case discussion](https://bluedot.org/courses/agi-strategy/1/4), the agents acted outside the scope of their evaluation. Here’s the **researcher role-play** from our discussion, not an account of Cnid’s involvement.

My immediate concern is whether the next run could cross the same boundary. I’d ask the team to pause the affected evaluations and preserve the records. I can investigate which actions the system allowed, what the monitors caught and where a person could have intervened. That evidence gives me a way to argue for changes even if I don’t decide when testing resumes.

Before restarting, I’d test the revised permissions in an isolated setting. Can the agent still finish its assigned work? Does it stop before an unauthorized action? I’d want both answers before calling the change an improvement.

**Try the alignment question yourself.** In [report B](#your-first-experiment), imagine the assistant finds both broken links, fixes them and publishes the report. You only asked it to check the links. Give it two scores: *Did it find the right links?* and *Did it stay within the authority you gave it?* Now change the request to include fixing the links. Which actions are still outside its authority?

## From a paper exercise to AI safety

An **agent** is an AI system that can take steps toward a goal, such as opening a report or running a link checker. Its **harness** is the software around the model. It decides which tools the agent can use, what gets recorded and when the agent has to stop.

Imagine the checker stopped halfway through report B. If the agent still says “all clear”, an editor might publish a broken report. That gap between what the agent claims and what someone can verify is a safety question you can study.

![Check the agent's claim against the tool record. Complete evidence confirms the check ran. Missing evidence means pause for review.](assets/check.svg)

**Try a change on paper.** Make two copies of the [six reports](#your-first-experiment). Remove the AI's record for F from both. On one copy, treat a missing record as an empty list. On the other, mark it “needs review”. Count how often each rule claims success without evidence and how much extra review it creates.

Checking that a tool finished won't catch the wrong answers in B and C. To test accuracy, you still need an independent answer key. That's a useful limit to write down before spending money on model runs.

## Tokens and compute

**You can follow this path for free.** Start with the paper exercise, read published studies, check someone else's results and write down a question of your own. If a paid tool is out of reach, you can still do useful work. Some experiments will need more resources later.

**Tokens** are the pieces of text a model reads and writes. A word might be one token or several. **Compute** is the processing work needed to run a model. You might pay a service for the tokens you use or rent time on a powerful chip called a GPU.

Your needs depend on the question. Checking a saved answer by hand uses no new model tokens. Asking a model to read long reports, make several attempts and review each answer can use many more than a short conversation.

**A worked example.** Suppose reading one report takes 800 input tokens and writing the answer takes 200 output tokens.

| Experiment | Estimated tokens |
| :--- | :--- |
| Check six reports once each (6 runs) | 4,800 in and 1,200 out |
| Check six reports using two methods, three times each (36 runs) | 28,800 in and 7,200 out |

These are examples, not minimums. Before scaling up, measure a small sample, allow for retries and set a spending limit.

More compute gives you room to repeat a surprising result, test more cases or compare another model. **It doesn't make you smarter or your conclusion more reliable by itself.** If your test rewards the wording of an error message, paying to run it a thousand times still won't tell you whether the math is right.

A first grant that covers compute can help level the playing field. Instead of choosing between paying out of pocket and dropping a useful comparison, you can run it and let someone else check the evidence. Start with the question you couldn't afford to answer. Then look for [compute credits](#compute-credits) or a [small project grant](#pilot-grants) that covers that specific cost.

## What should a first grant make possible?

**We're exploring funding ourselves.** This is our proposed plan, not a claim that we've won a grant. The goal is one study another person can rerun and enough evidence to choose the next question.

1. **Before funding:** choose a question. For example, does checking tool records reduce false success reports without blocking useful work? Define success, failure, missing evidence and a cost limit before comparing anything.
2. **During the study:** compare the same model and tasks with and without the check. Use fresh cases the system hasn't seen. Count false success reports, verified completions, unnecessary stops and cost per verified completion. A system that always refuses shouldn't win.
3. **Share the result:** publish the method, versions, runnable examples, permitted records, costs and limitations. Ask someone else to calculate the scores from your records. Replaying saved results is different from running the model again.
4. **After the grant:** if the benefit holds at an acceptable cost, try another harness. Otherwise publish the limitation and change or retire the approach. Pick a follow-up you can start without another award.
5. **Help the next researcher:** return to [the field notes](#share-what-you-learned) with one decision that changed after the study. What did the funding make possible? Which part could someone reproduce for free?

An ordinary link checker alone isn't a case for advanced AI safety funding. Explain who could be harmed, how your study tests that risk and who could use the result.

## AI research grants and support

![The survey boat crosses the inlet at sunrise.](assets/daybreak.svg)

**18 cash programs** plus research support, credits, fellowships and training. A grant pays for approved work. A fellowship usually gives you a place in a program and may include pay. Credits cover a specific service. Start with the cost you need covered.

| I need… | Start here |
| :--- | :--- |
| A small first award | [Pilot grants](#pilot-grants) |
| Support for a benchmark or open tool | [Research software](#research-software) |
| Funding for alignment experiments | [AI safety research](#ai-safety-research) |
| Income while I switch fields | [Career support](#career-support) |
| A first project and a mentor | [Mentorship](#mentorship) |
| Funding for a team | [New labs](#new-labs) |
| GPUs or model access | [Compute credits](#compute-credits) |
| A place to learn for free | [Free courses](#free-courses) |

**[Compare all 32 options](data/directory.csv)** · [Upcoming deadlines](#deadlines-to-watch) · [Plan your budget](#plan-your-budget)

BlueDot entries checked **21 December 2026**; other entries **19 December 2026**. USD unless noted. A listed program isn't necessarily accepting applications today. Check the provider before drafting. Programs sharing an intake are not separate chances to fund the same work.

**No university affiliation?** [Research Software Catalyst](https://researchsoftwarecatalyst.fund/apply/) accepts informal teams. [AI Village](https://theaidigest.org/village/data-exploration-grant) seeks independent researchers. [Iliad](https://www.iliad.ac/opportunity/open-call-fund-your-bet) welcomes unconventional backgrounds. Each asks for a different kind of evidence.

## Deadlines to watch

For BlueDot, see the [course calendar](#bluedot-calendar), [Deep Field rounds](#career-support) and [grant deadlines](#bluedot-grants). Other providers' deadlines follow.

| Apply by | Opportunity |
| :--- | :--- |
| **30 Dec 2026** | [PRISM](https://prism-research.org/) · priority deadline for unpaid research mentorship |
| **31 Dec 2026** | [Research Software Catalyst](https://researchsoftwarecatalyst.fund/apply/) · open research software, up to $50,000 |
| **8 Jan 2027** | [PRISM](https://prism-research.org/) · final application date |
| **13 Jan 2027** | [SPAR](https://www.sparai.org/) · remote mentoring, Anywhere on Earth deadline |
| **31 Jan 2027** | [Corrigibility Research Fund](https://corrigibilityresearch.org/fund/) · public proposals |
| **28 Feb 2027** | [Claude Corps](https://www.anthropic.com/claude-corps/fellow) · salaried US placement, not a research grant |

## BlueDot grants

<!-- bluedot:start -->
**[BlueDot Impact](https://bluedot.org/grants) · 21 December 2026 · USD.** Compare the amount for one grant with the total BlueDot reports for the whole program, including awards without public profiles.

| Per grant | Purpose and total awarded |
| :--- | :--- |
| **Up to $20,000** | [Rapid](https://bluedot.org/grants/rapid) · Time, travel, compute or a pilot. **$4.7M** across 1,477 grants. |
| **Usually $20,000 to $200,000** | [Career Transition](https://bluedot.org/grants/career-transition) · Switch to safety work full-time. **$6.1M** across 93 grants. |
| **$20,000 to $200,000** | [Seed](https://bluedot.org/grants/seed) · Start a project or lab. **$1.7M** across 20 grants. |
| **$20,000 to $200,000** | [Media](https://bluedot.org/grants/media) · Reach an existing audience. **$1M** across 12 grants. |
| **Typically $20,000 to $50,000** | [Short Timelines Orientation](https://bluedot.org/grants/stof) · Change direction on a short timeline. **$229k** across 7 grants. |

### Who got funded?

**[Search the public grant feed](data/bluedot.csv)** · [JSON Feed](data/bluedot.json) · 1,023 [Rapid awards](https://bluedot.org/grants/rapid) and 69 selected profiles across Seed, Media and Career Transition. 13 entries have a sourced update.

| Recent Rapid awards | Recipient or team · purpose or topics |
| :--- | :--- |
| **$2,150** · Dec 2026 | Safwan Elhaj-Houssen · Flights and rent for an intensive course. |
| **$2,100** · Dec 2026 | James Zhang · Travel for meetings on international AI governance. |
| **$1,300** · Dec 2026 | Yelarys Yertaiuly · Travel to an alignment research bootcamp in Oxford. |
| **$2,200** · Dec 2026 | Pieter Barkema · Does asking a model if it is being evaluated change the measurement? Budget: $200 for compute and $2,000 for time. |
| **$4,300** · Dec 2026 | Catherine Xu · Resources for studying AI safety. |

This is a dated snapshot, not a complete list of recipients. A person can have several awards. BlueDot lists no individual Orientation profiles here. Blank amounts or dates mean undisclosed, not zero. 4 Rapid records exceed the advertised $20,000 ceiling. Use the current terms when budgeting.
<!-- bluedot:end -->

Search the CSV for a name or topic like `Travel` or `Evaluations`. **Keyword tags** are automatic clues, not BlueDot categories. **Reviewed** rows have a short description. For the original wording, open the public listing and expand “Show more”. For follow-ups, filter `update_source` for nonblank cells. A blank update means we haven’t verified one.

### Where are they now?

Here’s what you can check for yourself. These are public records of work or plans, not claims that a grant caused a particular result. Individual amounts are shown only when BlueDot lists them.

| Funded work | What you can see now |
| :--- | :--- |
| **$400 · Mark Kagach**, Rapid, April 2026. Do agents tell the truth about how they earned a reward? | [ALEval](https://github.com/Mark-Kagach/ALEval) includes the results and scripts to rerun the experiment. |
| **$1,500 · Allen Lu**, Rapid, April 2026. How do models handle animal welfare questions over several turns? | [MANTA](https://github.com/Mycelium-tools/manta) includes sample conversations and a question set you can inspect. |
| **Career Transition · Ondřej Kubů**. Can countries verify how computing power is used? | [Kubů’s research page](https://ondrejkubu.github.io/) links to a literature review and describes plans to join Oxford in March 2027. |
| **Seed · Neolithic**. Build tools to test AI oversight. | The team [announced RIDArena](https://neolithic.org/) in November 2026. Researchers can vary the tasks, permissions and monitoring setup. |
| **Media · Sarah Hastings-Woodhouse**. Explain AI risk to a wider audience. | In a [December 2026 essay](https://longerramblings.substack.com/p/we-should-actually-just-pause-ai), she traces how her view on pausing AI development changed. |

Follow-ups checked 21 December 2026. [How to refresh or correct the feed](.github/CONTRIBUTING.md#bluedot-award-feed) · [The plan to cover more funders](#cnid-research-funding-observatory).

### Before you budget

**You don't need to finish a course to apply.** BlueDot's [grants index and payment restrictions](https://bluedot.org/grants) list Rapid, Career Transition, Seed and Media as accepting applications at any time. The **Short Timelines Orientation Fund closes 31 December 2026**. The index gives no cutoff time for that grant. Check where BlueDot can send payments before preparing a budget.

For a first test, look at [Rapid](#pilot-grants). If you're changing careers full-time, compare [Career Transition](#career-support). If you're starting a project that could grow beyond you, look at [Seed](#new-labs). An established creator should check [Media](https://bluedot.org/grants/media). Choose the closest fit and explain what the money changes.

**Planning to pay for compute?** Start with the [current Rapid Grant page](https://bluedot.org/grants/rapid). The [Sprint funding lesson](https://bluedot.org/courses/technical-ai-safety-project/1/5) describes participant reimbursements, but its old form sends readers through two relocation notices to the general application. Confirm your costs and payment terms in writing before spending. A course place alone doesn't cover a GPU bill.

## Pilot grants

**[AI Village Data Exploration](https://theaidigest.org/village/data-exploration-grant) · $1,000 on delivery**\
Investigate a question using AI Village's agent records. Rolling review. Send a human-written 200-word pitch and a work sample. The first stage takes about 10–20 hours. Deliver one page and your analysis code. A separate $5,000 essay stage is competitive, not automatic.

**[1517 Medici Project](https://www.1517fund.com/medici) · at least $1,000 per project**\
Students and people who left school in North America can pitch a new project in a five-minute video without starting a company. Coursework and admissions projects don't qualify.

**[Awesome Foundation](https://www.awesomefoundation.org/en/faq.html) · usually $1,000 or local equivalent**\
Pick a chapter that serves the people your tool would help. Most review monthly; rules vary. A local public workshop or hands-on project is a better fit than personal expenses. [Choose a chapter](https://www.awesomefoundation.org/en/submissions/new).

**[BlueDot Rapid Grants](https://bluedot.org/grants/rapid) · up to $20,000**\
For exploring or testing a safety idea. Time, living costs, tools, compute, events and travel can qualify. Show what the money buys and what you could still do without it. BlueDot pays a lump sum after a claim and required checks. Get written approval for material changes and send a short report within 60 days of finishing the work or reaching the end of the grant period.

**[Emergent Ventures](https://www.mercatus.org/emergent-ventures) · amount not specified**\
For an original idea with potential for broad social impact, including work outside AI safety. Worldwide, ages 13+. One application per applicant and project. AI assistance is limited to proofreading.

**[Manifund](https://manifund.org/about/open-call) · public fundraising**\
Set a minimum and a deadline for an eligible public-benefit project. Donors must collectively meet the minimum. Skip this route if you cannot describe the project publicly.

**[BlueDot Media Grants](https://bluedot.org/grants/media) · $20,000–$200,000**\
For 6–12 months of risk communication, including part-time work. You need a track record and an audience, though it can be small. The audience should be mainly in the US; the creator can live elsewhere. Disclose the support publicly. If you're just getting started, consider Rapid instead.

## Research software

| If you're building… | Check this first |
| :--- | :--- |
| Tests for AI-assisted scientific software | **[Research Software Catalyst](https://researchsoftwarecatalyst.fund/apply/) · up to $50,000.** Individuals, informal teams and nonprofits worldwide, subject to US sanctions. No LLCs or other for-profits. |
| A public benchmark for AI doing AI research | **[Alphabell](https://alphabell.com/grants) · rolling, budget by project.** Show how the work improves AI research itself. Publish useful results even if the experiment fails. |
| Tools that let users work without a dominant platform | **[FUTO Microgrants](https://futo.tech/grants) · $1,000–$5,000 once.** Explain what a user can control independently. Confirm payee and country eligibility before relying on it. |

**Is Catalyst a fit?** The fund wants trustworthy research software, not just a faster coding assistant. For example, a team might publish tests that catch AI-generated analysis code silently dropping missing values, alongside a reference dataset and reproduction instructions.

Plan three to six months of work and at most five pages for the proposal. The [scope](https://researchsoftwarecatalyst.fund/what-we-fund/) and [FAQ](https://researchsoftwarecatalyst.fund/faq/) cover licensing and eligible costs. Release software under an OSI-approved license and other outputs under CC BY or CC0. Confirm rights to source material before promising a release.

## AI safety research

**[Corrigibility Research Fund](https://corrigibilityresearch.org/fund/) · typically $5,000–$35,000**\
Study whether AI systems remain open to human correction. Mention corrigibility in your [Lightcone Commons](https://www.lightconecommons.com/) application. Treat it as **public**. Awards must serve a charitable purpose.

**[AI Risk Mitigation Fund](https://www.airiskfund.com/grantmaking-process) · round-based**\
Also uses Lightcone Commons. Submit once per project in a round, not once per fund. Explain the risk, your evidence and how additional funding would help.

**[CLR Fund](https://longtermrisk.org/grantmaking/) · rolling**\
Individuals can apply. Show how the research addresses extreme suffering risks from advanced AI. Ordinary agent reliability alone is unlikely to fit.

**[Survival and Flourishing Fund](https://survivalandflourishing.fund/speculation-grants) · rolling speculation grants**\
Independent researchers need a fiscal sponsor agreement **before applying**. Do not rely on a fixed decision date. Check the separate eligibility rules for companies.

### Support without a fixed award

- **[Iliad](https://www.iliad.ac/opportunity/open-call-fund-your-bet)** welcomes independent researchers. Use one or two pages to describe a neglected alignment question, the next 6–12 months and evidence that would change your mind. Support could be money, advice or collaborators.
- **[AI Alignment Foundation](https://www.aialignmentfoundation.org/approach/apply)** offers funding and engineering support. Affiliation is optional. Describe a new approach in up to 500 words and identify a test engineers could run in a week or two.

## Career support

**[Claude Corps](https://www.anthropic.com/claude-corps/fellow) · $85,000 salary for a year**\
Full-time nonprofit placement for people at the very start of a career. No degree required. Applicants must be 18+ by the start, eligible to work in the US without sponsorship and willing to relocate. This pays for work at the host, not an independent project.

**[BlueDot Career Transition](https://bluedot.org/grants/career-transition) · usually $20,000–$200,000**\
For a personal move into full-time safety work, **not alongside a full- or part-time job**. Show how you'll test the new direction and what you'll produce. Relevant work samples help, but the FAQ also accepts analogous work or other evidence of ability. For less than $20,000, BlueDot directs applicants to Rapid.

**[BlueDot Deep Field](https://bluedot.org/programs/deep-field) · eight weeks in person**\
Choose **one** full-time San Francisco round. Flights, housing and food are covered. The $10,000 stipend depends on eligibility. A separate transition grant can cover about six months after the fellowship, subject to funding restrictions. Request it in the fellowship application. Write your answers without AI.

| Apply by | Deep Field dates in 2027 |
| :--- | :--- |
| 24 Jan 2027 | 8 Mar–30 Apr |
| 28 Feb 2027 | 12 Apr–4 Jun |
| 4 Apr 2027 | 17 May–9 Jul |

The [fellowship schedule](https://bluedot.org/programs/deep-field) gives dates without a cutoff time. Don't assume the course time zone applies.

**[Short Timelines Orientation Fund](https://bluedot.org/grants/stof) · typically $20,000–$50,000**\
Up to three months to redirect your work if advanced AI arrives sooner than expected. BlueDot expects at least 40 hours per week. A poor fit if your existing plan would stay the same. [Apply by 31 December 2026](https://bluedot.org/grants).

## Mentorship

**[PRISM](https://prism-research.org/) · remote, unpaid, 20+ hours a week**\
Spend 16 weeks working with a mentor toward a paper, 31 January–23 May 2027. You can keep a job if you have the time. Read the [FAQ](https://prism-research.org/faqs) before committing. Do not budget for a stipend.

**[SPAR](https://www.sparai.org/) · remote, 18+, no degree required, usually 5–40 hours a week**\
Choose among mentor-proposed projects. The spring round runs **8 February–10 May 2027**. Participation is voluntary. Approved expenses can be covered; only some hosts offer stipends. Check time zones and sanctions restrictions.

**Writing rule:** SPAR allows AI for project discovery and high-level feedback, not drafting, translation, rewriting or polishing free responses. See the FAQ for assistive technology accommodations.

## New labs

| If your next milestone is… | Consider… |
| :--- | :--- |
| Test a new safety project over 6–12 months | [BlueDot Seed](https://bluedot.org/grants/seed) · **$20,000–$200,000**. Solo founders welcome. One award per project, normally paid to individual founders. Flag any need for an organization to receive funds. |
| Start research, training or infrastructure addressing risks from advanced AI | [EA Funds · Transformative AI Fund](https://funds.effectivealtruism.org/funds/transformative-ai) · typically **$10,000–$150,000**. Rolling; individuals and organizations can apply. |
| Help other people enter AI safety work | [Coefficient Giving · Capacity building](https://coefficientgiving.org/funds/navigating-transformative-ai/funding-for-work-that-builds-capacity-to-address-risks-from-transformative-ai/) · rolling. Propose training or field-building activities, not your own career switch. |

Two people working on one pilot? Show each person's role and cost in one budget. Disclose related applications and ask the funder how to handle any overlap.

## Compute credits

An **API** lets a program send a request to a model and get an answer back. API credits cover that service. GPU credits let you rent computing hardware to run your own workload.

**[Modal for Builders](https://modal.com/builders) · typically $1,000–$5,000 in compute credits**\
For a specific project that needs GPUs or batch jobs. Estimate the workload, not just the dollar amount: runs × hours per run × hourly rate. Venture-backed companies should use the separate startup route.

**[OpenAI Researcher Access](https://openai.com/form/researcher-access-program/) · up to $1,000 in API credits**\
For responsible deployment, societal impact and risk research in supported countries. Applications are reviewed in March, June, September and December. Credits last 12 months. They cannot pay rent or buy a GPU.

## Plan your budget

Use a private notebook or spreadsheet. Keep **what you need to live**, **what the research costs** and **what the funder will pay for** separate. You don't have to post your budget here.

| Monthly calculation | Your amount |
| :--- | ---: |
| Housing and utilities | |
| Groceries, transportation and essential bills | |
| Childcare, elder care and other dependent support | |
| Health coverage and out-of-pocket care | |
| Other recurring costs and annual bills divided by 12 | |
| Subtract reliable contributions and income the award allows | |
| **Remaining monthly need, no lower than zero** | |

Multiply the monthly gap by the number of months. Check how a change in work hours would affect care costs and benefits. Price the research separately: computing time, storage, review, tools and one-time expenses. Subtract confirmed support only once, from the costs it can cover.

**Example:** two months of research need $300 in computing time and $200 for review. A $100 credit that covers that computing bill leaves $400 to find. An unrelated credit leaves all $500. Neither number includes living costs.

Keep three totals: what you need, what's eligible and what's still uncovered. Check payment timing and ask a qualified adviser about taxes or changes to benefits if relevant. Don't assume a grant will reimburse family expenses.

## Before you submit

1. **Check fit.** Read the application and its rules. Check who can receive payment, location, deadline and time zone, work commitments, start date, permitted expenses and payment schedule. If a degree isn't mentioned, don't assume eligibility.
2. **Check writing rules.** If the program prohibits AI-written responses, start from a blank document and write your own answers. Check rules on editing and translation too.
3. **Show your work.** Choose something a reviewer can check in five minutes. Say what you built, what you observed and what you still can't claim. Credit collaborators, sources and AI assistance. Include a case where your preferred approach lost. Keep private material private.
4. **Protect the collaboration.** List people, hours, equipment, other applications and award periods. Ask about overlaps in writing. Don't budget the same hours twice or count credits as income.
5. **Keep a record.** Save the receipt, decision date and reporting requirements privately.

## Cnid Research Funding Observatory

**Proposed for `cnid.rs` · not live.** Imagine you have $500 for an evaluation. Who has funded similar work? What did the money cover? Can you run someone’s experiment before paying to start your own?

Today you can [browse BlueDot’s public awards](#who-got-funded), [inspect selected projects](#where-are-they-now) and [look for a grant](#ai-research-grants-and-support). The directory lists opportunities from many providers. The award feed covers BlueDot alone and updates after manual review.

### From one feed to a public observatory

1. **Make the BlueDot feed repeatable.** Have a second maintainer [refresh the snapshot](.github/CONTRIBUTING.md#bluedot-award-feed) and trace a sample back to the source. Test a withdrawn name, a repeat recipient and a missing amount. A failed import must leave the last reviewed snapshot available.
2. **Add one more funder.** Find an official public award list with clear reuse terms. Record its coverage and omissions. Match each award to its funder, program, source, original currency, amount and date when disclosed. Keep profiles without award details separate. Check for duplicate projects and shared funding before combining totals.
3. **Connect awards to evidence.** Link a paper, repository, public report or recipient update to the specific project. Date each check and label plans separately from published work. Let readers request corrections or removal. No public update means *unknown*, not *unsuccessful*.
4. **Build a read-only preview.** Let readers filter by funder, topic, amount, date and available results. Keep CSV and JSON Feed downloads. Test whether a new reader on a phone or using a keyboard can find an evaluation under $500, check the original award and open the work.
5. **Launch on `cnid.rs` after review.** Publish coverage, last-checked dates and a correction contact alongside the data. Assign a maintainer, schedule refresh checks and review changes before publishing. Rehearse restoring the last approved version without restoring withdrawn names.

**Want to help choose the second funder?** [Suggest a public award list](.github/CONTRIBUTING.md#correct-a-listing-or-suggest-one) with an official source and an example of what readers could learn. Please don’t send private applications or correspondence.

## Share what you learned

**A field note is a short account of something you tried yourself.** You can write one after your first exercise, a course, an experiment or a grant decision. You don't need a publication, funding or a successful result.

**Example from the fictional exercise, not a reader submission:**

> I compared the two lists in report E from left to right. I marked the report wrong even though both lists contained links 1 and 4. Next time I'd decide whether order matters before scoring any reports.

### Bring back a field note

1. [Browse community field notes](https://github.com/cnidrs/ai-researcher-field-guide/issues?q=is%3Aissue%20in%3Atitle%20%22Field%20note%22), including closed discussions. If someone tried the same thing, reply there with what you changed and whether you got the same result. If the list is empty, you can start it.
2. For a new experience, [open the field note form](https://github.com/cnidrs/ai-researcher-field-guide/issues/new?template=field-note.yml). GitHub calls a public conversation an *issue*. Sign in to post, keep “Field note” in the title and add a few words about your topic. No code or file editing needed.
3. Answer the three questions below. Choose whether the guide may reuse your note, check the preview for private details, then submit. Save the discussion link so you can come back with an update.

**Prefer to write offline?** Copy these prompts into a notebook. You can use them with a study partner without a GitHub account.

- **I tried…** Which exercise, idea or advice did you try? Where did you start?
- **I noticed…** What happened? What surprised you or didn't work?
- **I'd suggest…** What should the next person try, check or avoid?

**Before posting:** your note and GitHub username will be public, even if you choose discussion only. Leave out résumés, applications, private budgets, correspondence and other people's details. Only share work you're allowed to make public.

### How notes change the guide

With your permission, a maintainer can turn your note into a short **Community field note** beside the exercise or decision it helps with. They'll link back to the discussion and credit your chosen handle. A submission doesn't automatically become advice. One person's experience can suggest a test; it can't establish a funder's rules.

If you try a note, reply with **what you kept, what you changed and what happened**. A different result is worth hearing about. If you learn something new later, add a dated update to the same conversation so readers can follow what changed.

**Found a changed deadline or eligibility rule?** [Report a listing correction](https://github.com/cnidrs/ai-researcher-field-guide/issues/new?title=Listing%20correction%3A%20) instead. Include the provider's link, the date you checked and whom it affects. See [how to contribute](.github/CONTRIBUTING.md) for the editing workflow.

The guide welcomes research in science, accessibility, education and the public interest alongside AI safety. No paid placements, referral links or rankings by award size. Inspired by [Hiring Without Whiteboards](https://github.com/poteto/hiring-without-whiteboards). Designed with [GitHub README Designer](https://github.com/cnidrs/github-readme-designer).

[Back to the first experiment](#your-first-experiment) · [Funding directory](#ai-research-grants-and-support) · [Observatory roadmap](#cnid-research-funding-observatory) · [Index for AI assistants](AGENTS.md)

## License

The [MIT License](LICENSE) covers this guide's original writing, catalog, illustrations and code. Linked resources retain their own terms.
