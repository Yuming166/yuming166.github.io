---
title: JointPlan
importance: 3
field: Conversational recommendation
paper: "From Opening to Stopping: Joint Planning for Efficient Conversational Recommendation"
authors: Yuming Gao, Zihang Yin, Yuanhao Ding, Junhong Lian, Xiang Ao
description: I led the development of JointPlan, a dynamic program that chooses an opening question, plans follow-ups, and decides when to recommend an item. In controlled dialogues on Myntra, it raised recommendation success from 52.08% to 59.38% while reducing the average number of questions from 4.69 to 4.46.
question: Which opening question gets a shopper to a good recommendation with the least effort?
demo: Try a dialogue
alt: A railway illustration traces alternative shopping questions, stopping choices, and recommendations through a branching decision tree.
caption: JointPlan compares complete dialogue policies before the conversation starts. Each answer then determines which branch to follow.
width: 2000
height: 2000
---
Suppose a shopper needs a jacket. Learning that it must be waterproof might narrow the options to one. If waterproofing is optional, a question about insulation could be worth asking. The best first question depends on the choices that follow each possible answer.

<section class="example" id="demo">
  <h2>Try a short dialogue</h2>
  <p class="note">This example illustrates how two answers can lead to different stopping decisions.</p>
  <div id="dialogue" aria-live="polite">
    <p id="history"></p>
    <p id="prompt">Do you need a waterproof jacket?</p>
  </div>
  <div class="choices">
    <button type="button" id="yes">Yes</button>
    <button type="button" id="no">No</button>
    <button type="button" id="reset" hidden>Start over</button>
  </div>
</section>
<script src="{{ '/assets/js/dialogue.js' | relative_url }}" defer></script>

## Planning the whole conversation

I led the development of JointPlan. Our dynamic program works backward from the remaining question budget. For each answer, it keeps the trade-offs between recommendation success and the expected number of questions. This lets us choose a policy that meets a success target across shoppers while keeping average effort low.

I redirected our theoretical analysis toward a decision the planner actually makes. We derived lower bounds showing that some opening questions force extra work at a given success target, even with optimal follow-ups and stopping.

## Controlled dialogue results

In LLM dialogues with 96 shopper profiles from Myntra, JointPlan raised recommendation success from **52.08% to 59.38%** and reduced mean questions from **4.69 to 4.46** compared with our reference lookahead policy. On 64 weighted Amazon profiles, the same comparison went from 75.87% to 76.04% success and from 4.00 to 3.68 questions.
