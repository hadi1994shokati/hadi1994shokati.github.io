---
layout: page
title: Projects
permalink: /projects/
description: Research at the interface of machine learning and Earth system science, with the current postdoctoral project first.
nav: true
nav_order: 1
---

<!-- Projects are the files in the _projects folder, ordered by their "importance" value. -->
{% assign sorted_projects = site.projects | sort: 'importance' %}
<div class="project-list">
  {% for project in sorted_projects %}
    <div class="project-row">
      <a class="project-thumb" href="{{ project.url | relative_url }}" tabindex="-1" aria-hidden="true">
        <img src="{{ project.img | relative_url }}" alt="" width="1200" height="800" {% unless forloop.first %}loading="lazy"{% endunless %}>
      </a>
      <div class="project-text">
        <h2 class="project-title"><a href="{{ project.url | relative_url }}">{{ project.title }}</a></h2>
        <p class="project-desc">{{ project.description }}</p>
        <p class="project-meta">{% if project.period %}{{ project.period }}{% if project.topics %} &middot; {% endif %}{% endif %}{{ project.topics | join: ' &middot; ' }}</p>
      </div>
    </div>
  {% endfor %}
</div>
