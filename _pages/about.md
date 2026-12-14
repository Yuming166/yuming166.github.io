---
layout: portfolio
title: About
permalink: /
---
<section id="about" class="home-section" aria-labelledby="name">
  <div class="intro">
    <h1 id="name">Yuming Gao <span lang="zh-Hans">高煜明</span></h1>
    <img class="portrait" src="{{ '/assets/img/yuming-berkeley.jpg' | relative_url }}" width="839" height="1080" alt="Yuming Gao beside the IEEE 754 Milestone plaque at UC Berkeley" fetchpriority="high">
    <div>
      <p>I am a senior undergraduate student majoring in Information and Communication Engineering at <a href="https://en.xjtu.edu.cn/">Xi’an Jiaotong University</a>, where I am working on my undergraduate thesis under the supervision of <a href="https://gr.xjtu.edu.cn/haixia.bi/zh_CN/index.htm">Haixia Bi</a>. I have also collaborated with <a href="https://gr.xjtu.edu.cn/pangsm/zh_CN/zhym/980225/list/index.htm">Shanmin Pang</a> at the School of Software Engineering.</p>
      <p>I am currently a visiting research intern at the <a href="https://www.ict.ac.cn/">Institute of Computing Technology, Chinese Academy of Sciences</a>, advised by <a href="https://aoxaustin.github.io/">Xiang Ao</a>. My research interests lie in <strong>trustworthy AI agents</strong>, <strong>sequential decision-making</strong>, and <strong>multi-agent systems</strong>. I am particularly interested in how autonomous agents reason under uncertainty, make safe decisions, and improve through feedback.</p>
      <p>From January to December 2025, I was a visiting student at <a href="https://eecs.berkeley.edu/">UC Berkeley EECS</a>. Previously, I also worked as a research intern at <a href="https://www.i-space.com.cn/">i-Space</a>, focusing on numerical optimization and learning-based control for reusable launch vehicles.</p>
      {% include contacts.html %}
    </div>
  </div>
  <aside class="availability" aria-label="Availability">
    <p>I’m actively seeking <strong>PhD or research-based MS positions for Fall 2027</strong> and <strong>research internships starting in January 2027</strong>. <a href="mailto:{{ site.email }}">Get in touch <span aria-hidden="true">↗</span></a></p>
  </aside>
</section>

<section id="education" class="home-section" aria-labelledby="education-heading">
  <h2 id="education-heading">Education</h2>
  {% include education.html %}
</section>

<section id="research" class="home-section" aria-labelledby="research-heading">
  <h2 id="research-heading">Research</h2>
  {% include research.html %}
</section>

<section id="experience" class="home-section" aria-labelledby="experience-heading">
  <h2 id="experience-heading">Experience</h2>
  {% include experience.html %}
</section>

<section id="projects" class="home-section" aria-labelledby="projects-heading">
  <h2 id="projects-heading">Projects</h2>
  <ul class="project-index" aria-label="Jump to a course project">
    <li><a href="#wireless">Wireless networks</a></li>
    {% for project in site.data.course_projects %}
      <li><a href="#{{ project.id }}">{{ project.short }}</a></li>
    {% endfor %}
  </ul>
  {% include wireless.html %}
  {% for project in site.data.course_projects %}
    {% include course-project.html project=project %}
  {% endfor %}
</section>
