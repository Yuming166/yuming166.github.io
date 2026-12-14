---
title: ProAtk
importance: 2
field: AI agent safety
paper: "When Context Shapes the Task: Red-Teaming Proactive Agents at Task Formulation"
authors: Yuanhao Ding, Yang Liu, Yuming Gao, Qing He, Xiang Ao
description: A proactive assistant can offer useful help while proposing an action the user never intended. I evaluated three agents across four task categories, comparing the goals they inferred with the tasks users wanted them to perform.
question: When an assistant offers to help, how do we know it has inferred the right goal?
alt: Overview of the ProAtk study, including the agent’s observations, its proposed task, and the user approval decision.
caption: The study distinguishes the context an agent observes, the task it proposes, and the description a user reviews.
width: 2000
height: 816
---
A proactive assistant might suggest an action based on what is on your screen. The text on that screen can come from many people. Which parts of it reflect what you actually want?

In Prof. Xiang Ao’s group at the Institute of Computing Technology, I worked with Yuanhao Ding and our collaborators to study that question at the point when the agent first proposes a task. We looked separately at whether the proposal served the original goal, whether a user would accept it, and whether it included an unintended action.

## My contribution

I helped design a two-stage training pipeline for a compact research model. I adapted baseline methods for this setting and ran controlled comparisons across three agents and four task categories. The experiments used benchmark environments.

## What approval tells us

Three human reviewers independently assessed proposals for 80 sampled cases. They often found the descriptions useful and acceptable even when the underlying task included an unintended action. This distinction made me interested in how an assistant could show people which parts of a proposed task it inferred and give them a chance to correct those assumptions.
