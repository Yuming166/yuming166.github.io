---
layout: page
title: Cellular connectivity under mobility
field: Wireless networks · UC Berkeley EE 290
importance: 3
description: I built a MATLAB simulator to study how user motion and base station deployment affect throughput and handovers.
preview: /assets/img/wireless.png
action: Compare simulation traces
code: https://github.com/Yuming166/Berkeley_EE290
---

## Following a moving user

I modeled a user traveling through a cellular network at three speeds. The simulation records the serving cell and estimates throughput every 10 milliseconds. Choose a speed and deployment to inspect one of nine recorded runs.

<div class="example">
  <div class="controls">
    <label>Speed
      <select id="speed">
        <option value="30">30 mph</option>
        <option value="90" selected>90 mph</option>
        <option value="150">150 mph</option>
      </select>
    </label>
    <label>Deployment
      <select id="deployment">
        <option value="Macro-only">Macro cells</option>
        <option value="Macro+Small" selected>Macro and small cells</option>
        <option value="Dense-Small">Dense small cells</option>
      </select>
    </label>
  </div>
  <p id="reading" aria-live="polite">Loading simulation data…</p>
  <canvas id="throughput" role="img" aria-label="Throughput over the 20-second simulation"></canvas>
  <p class="note">The curve shows 200 ms averages. The mean and serving cell changes use all 2,001 samples in the selected trace.</p>
</div>
<script src="{{ '/assets/js/wireless.js' | relative_url }}" defer></script>

## Interpreting the traces

At 90 mph, the mixed deployment averaged 103.69 Mbps and recorded 45 serving cell changes. The macro-only trace averaged 79.40 Mbps and recorded 105 changes. At 150 mph, the ordering of the two mean throughputs reversed. These individual runs illustrate why I used repeated channel realizations for broader comparisons.

I extended the simulator with Doppler-dependent fading and multiple antenna configurations. I also used MATLAB’s 5G Toolbox to model multipath propagation and delay spread.

[Source code]({{ page.code }}) · [Original CSV files]({{ page.code }}/tree/main/results/data) · [All projects]({{ '/projects/' | relative_url }})
