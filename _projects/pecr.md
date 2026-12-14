---
layout: page
title: EditQA and PECR
field: Language model reliability
importance: 2
description: A controlled change to a financial table can reveal whether a model’s numerical answers follow a consistent calculation.
preview: /assets/img/pecr.png
action: Try an evidence edit
---
## Testing an answer by changing the evidence

Suppose a company reports revenue of $100 million and costs of $60 million. A model says that costs account for 60% of revenue. We can check how its answer behaves when costs change and profit is updated to match.

<div class="example">
  <p class="field">Illustrative financial statement · USD millions</p>
  <label for="cost">Edited costs</label>
  <input id="cost" type="range" min="40" max="90" step="5" value="75">
  <table>
    <thead><tr><th>Item</th><th>Original</th><th>Edited</th></tr></thead>
    <tbody>
      <tr><td>Revenue</td><td>100</td><td>100</td></tr>
      <tr><td>Costs</td><td>60</td><td id="costs">75</td></tr>
      <tr><td>Profit</td><td>40</td><td id="profit">25</td></tr>
      <tr><td>Costs / revenue</td><td>60%</td><td id="share">75%</td></tr>
    </tbody>
  </table>
  <p id="implication" aria-live="polite"></p>
</div>
<script src="{{ '/assets/js/evidence.js' | relative_url }}" defer></script>

## From a single edit to a benchmark

I developed EditQA by adapting financial questions into groups of related inputs. Each group contains the original evidence and two controlled variants. Updating all affected entries keeps the table internally consistent and makes the expected response to each edit computable.

I proposed PECR to compare the model’s answers with candidate calculations across the three inputs. These correspondences help rank original answers by their risk of error. A consistent calculation can still be the wrong one, which is why the task is to prioritize answers for review.

[All projects]({{ '/projects/' | relative_url }})
