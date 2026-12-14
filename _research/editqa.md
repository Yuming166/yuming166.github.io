---
title: EditQA
importance: 1
field: Numerical reasoning
paper: Diagnosing Numerical LLM Errors through Controlled Evidence Interventions and Arithmetic Alignment
authors: Yuming Gao, Zhanwen Wei
description: A financial answer can move in the right direction even when a model uses the wrong year. Zhanwen Wei and I built EditQA with 1,699 triplets of original and edited evidence. I proposed PECR to check which calculations fit all three answers. It improved error ranking across two models and two datasets.
question: Can we flag an unreliable answer to a financial question before we know the correct answer?
demo: Try an evidence edit
alt: The EditQA benchmark links FinQA reports to three evidence conditions, model-specific response sets, and evaluation folds grouped by report.
caption: Each EditQA example links a financial question to three versions of the evidence. We kept examples from the same report in the same evaluation fold.
width: 2000
height: 752
---
Working with Zhanwen Wei, a graduate student at the University of Illinois Urbana-Champaign, I proposed changing one number in a financial report and asking the same question again. Our first edits made models less accurate. When I checked the reports, I found that changing one line could leave a subtotal or a repeated figure inconsistent.

We traced those dependencies and updated the affected entries together. We built **EditQA** from FinQA with 1,699 triplets, each containing an original report and two edited versions.

<section id="demo" class="example">
  <h2>Try an evidence edit</h2>
  <p>What percentage of revenue goes to costs? Change costs in this example and watch how profit and the ratio change together.</p>
  <label for="cost">Costs in millions of dollars</label>
  <input id="cost" type="range" min="40" max="90" step="5" value="75">
  <table>
    <thead><tr><th>USD millions</th><th>Original</th><th>Edited</th></tr></thead>
    <tbody>
      <tr><th scope="row">Revenue</th><td>100</td><td>100</td></tr>
      <tr><th scope="row">Costs</th><td>60</td><td id="costs">75</td></tr>
      <tr><th scope="row">Profit</th><td>40</td><td id="profit">25</td></tr>
      <tr><th scope="row">Costs / revenue</th><td>60%</td><td id="share">75%</td></tr>
    </tbody>
  </table>
  <p id="implication" aria-live="polite"></p>
</section>
<script src="{{ '/assets/js/evidence.js' | relative_url }}" defer></script>

## Which calculation fits?

A model might divide this year’s costs by last year’s revenue. Its answer would still rise when costs rose. I proposed **Program-Executable Counterfactual Reliability (PECR)** to compare all three answers with calculations we could run on the tables. We used the matches to rank the original answers for review. A match alone cannot tell us how a model reached its answer.

With the same three responses per question, PECR improved error-ranking AUROC over the response-based baseline for both Qwen and DeepSeek on EditQA and TAT-QA. The largest improvement was on TAT-QA with Qwen3.5-4B, from **0.7665 to 0.8977**.
