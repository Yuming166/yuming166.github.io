---
layout: portfolio
title: About
permalink: /
nav: true
nav_order: 0
---
<div class="intro">
  <div>
    <h1>Yuming Gao <span lang="zh-Hans">高煜明</span></h1>
    <p>I’m a senior studying Information and Communication Engineering at <strong>Xi’an Jiaotong University</strong>. I spent 2025 as a visiting student in EECS at <strong>UC Berkeley</strong>.</p>
    <p>I’m currently a visiting research intern in Prof. Xiang Ao’s group at the <strong>Institute of Computing Technology, Chinese Academy of Sciences</strong>, where I study how AI agents make decisions under uncertainty.</p>
    {% include contacts.html %}
  </div>
  <img class="surface" src="{{ '/assets/img/surface.svg' | relative_url }}" alt="" width="520" height="380">
</div>

<aside class="availability" aria-label="Availability">
  <p>I’m actively seeking <strong>PhD or research-based MS positions for Fall 2027</strong> and <strong>research internships starting in January 2027</strong>. <a href="mailto:{{ site.email }}">Get in touch <span aria-hidden="true">↗</span></a></p>
</aside>

<section class="bio">
  <div>
    <h2>Research interests</h2>
    <a class="more" href="{{ '/research/' | relative_url }}">View research <span aria-hidden="true">→</span></a>
  </div>
  <div>
    <p>When should new evidence change what an agent does? In Berkeley’s CS 188, I built an agent that tracked hidden ghosts from noisy distance readings. A new reading could change where the agent thought a ghost was without changing its next move. I’ve been thinking about that gap ever since.</p>
    <p>Today I study whether language models use the <a href="{{ '/research/editqa/' | relative_url }}">right numbers</a> in a financial report and whether the tasks an agent proposes <a href="{{ '/research/proatk/' | relative_url }}">match a user’s intent</a>. I’m also interested in how agents decide <a href="{{ '/research/jointplan/' | relative_url }}">when to ask another question</a> and how <a href="{{ '/research/cag/' | relative_url }}">public feedback</a> changes what teammates can communicate.</p>
  </div>
</section>

<section class="bio">
  <h2>Background</h2>
  <div>
    <p>My interest in noisy observations started in signal processing. At Berkeley, I modeled how <a href="{{ '/projects/' | relative_url }}">cellular connections</a> change as a user moves. I later worked with Prof. Haixia Bi at Xi’an Jiaotong University on estimating human poses from Wi-Fi signals. At i-Space, I worked on numerical optimization and learning-based control.</p>
    <p>In Fall 2026, I taught <a href="{{ '/teaching/' | relative_url }}">machine learning labs</a> for 90 students at Xi’an Jiaotong University. Outside research, I enjoy alpine skiing, baseball, and playing the piano.</p>
  </div>
</section>
