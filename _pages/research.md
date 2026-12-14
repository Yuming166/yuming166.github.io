---
layout: portfolio
title: Research
nav: true
nav_order: 1
permalink: /research/
description: My work on numerical reasoning, agent safety, conversational recommendation, and multi-agent communication.
---
<header class="page-heading">
  <h1>Research</h1>
  <p>I study how agents use evidence to form goals, ask questions, and make decisions. These four projects look at what happens when the evidence changes.</p>
</header>

{% assign studies = site.research | sort: 'importance' %}
<div class="studies">
  {% for study in studies %}
    <article class="entry" id="{{ study.slug }}">
      {% include figure.html study=study size='thumbnail' %}
      <div>
        <div class="field">{{ study.field }}</div>
        <h2><a href="{{ study.url | relative_url }}">{{ study.title }}</a></h2>
        <p>{{ study.description }}</p>
        <div class="links">
          <a class="more" aria-label="Read about {{ study.title }}" href="{{ study.url | relative_url }}">Read more <span aria-hidden="true">→</span></a>
          {% if study.demo %}<a class="more" href="{{ study.url | relative_url }}#demo">{{ study.demo }} <span aria-hidden="true">→</span></a>{% endif %}
        </div>
      </div>
    </article>
  {% endfor %}
</div>
