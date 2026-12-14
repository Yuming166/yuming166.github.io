---
layout: page
title: JointPlan
field: Conversational recommendation
importance: 1
description: I study how a conversational system can reach a target recommendation success rate with fewer questions.
preview: /assets/img/jointplan.png
action: Explore the decision tree
---
## When to ask another question

Consider a shopper choosing a jacket. If they need a waterproof shell, the catalogue may already contain a clear match. Otherwise, knowing whether they want insulation could change the recommendation.

<div class="example">
  <p class="field">Illustrative shopping dialogue</p>
  <div id="dialogue" aria-live="polite">
    <p id="history"></p>
    <p id="prompt">Do you need a waterproof jacket?</p>
  </div>
  <div class="choices">
    <button type="button" id="yes">Yes</button>
    <button type="button" id="no">No</button>
    <button type="button" id="reset" hidden>Start over</button>
  </div>
</div>
<script src="{{ '/assets/js/dialogue.js' | relative_url }}" defer></script>

## The planning problem

The success target applies across shoppers. One answer may justify another question while a different answer makes an immediate recommendation worthwhile. Choosing a single continuation for each answer too early can eliminate the best overall plan.

I worked with my collaborators on a dynamic program that keeps the useful trade-offs between success and question cost. The solver reuses results for equivalent preference states and reconstructs a decision tree once it has selected a feasible outcome.

## Checking the implementation

We compared the solver with exhaustive search on a small instance, then replayed profiles through the reconstructed tree. The two checks test different things. The first checks which outcome the planner picks. The second checks whether the resulting dialogue actually achieves it.

[All projects]({{ '/projects/' | relative_url }})
