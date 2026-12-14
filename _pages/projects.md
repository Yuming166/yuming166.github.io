---
layout: portfolio
title: Projects
permalink: /projects/
nav: true
nav_order: 2
description: A MATLAB study of cellular connectivity under mobility for UC Berkeley’s EE290 Wireless Networks course.
code: https://github.com/Yuming166/Berkeley_EE290
---
<header class="page-heading"><h1>Projects</h1></header>

<article class="course">
  <div class="field">UC Berkeley · EE290 Wireless Networks · Fall 2025</div>
  <h2>Cellular connectivity under mobility</h2>
  <p>What happens to a wireless connection when a user moves quickly between cells? For my EE290 final project, I built a MATLAB simulator to study how speed, cell density, and antenna configurations affect throughput and handovers.</p>
  <div class="links">
    <a href="{{ page.code }}">GitHub repository ↗</a>
    <a href="{{ page.code }}/tree/main/results/data">Simulation data ↗</a>
  </div>
  <section class="example" id="demo">
    <h3>Compare simulation traces</h3>
    <p>Choose a speed and a network layout to explore nine recorded 20-second runs.</p>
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
    <p id="reading" aria-live="polite"></p>
    <canvas id="throughput" role="img" aria-label="Throughput over the 20-second simulation"></canvas>
    <noscript>Enable JavaScript to compare runs, or use the simulation data link above.</noscript>
    <p class="note">The curve shows 200 ms averages. The mean and the number of serving cell changes use all 2,001 samples in the selected trace.</p>
  </section>
  <script type="application/json" id="traces">{{ site.data.wireless | jsonify }}</script>
  <script src="{{ '/assets/js/wireless.js' | relative_url | bust_file_cache }}" defer></script>
  <h3>What the traces show</h3>
  <p>At 90 mph, the mixed deployment averaged 103.69 Mbps and recorded 45 serving cell changes. With macro cells alone, the user averaged 79.40 Mbps and changed cells 105 times. At 150 mph, the macro-only run had higher mean throughput. That reversal illustrates why I repeated the simulations across different channel realizations.</p>
  <p>I extended the simulator to account for Doppler effects and compared single- and multiple-antenna configurations. I also used MATLAB’s 5G Toolbox to model multipath propagation and delay spread.</p>
</article>
