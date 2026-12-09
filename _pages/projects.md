---
layout: page
title: Projects
permalink: /projects/
description: Research that connects machine learning with Earth system science, from hybrid models of the carbon and water cycles to foundation models for mapping environmental hazards.
nav: true
nav_order: 1
---

<!-- Projects are the files in the _projects folder, ordered by their "importance" value. -->
{% assign sorted_projects = site.projects | sort: 'importance' %}
<div class="project-list">
  {% for project in sorted_projects %}
    <a class="project-card{% if project.featured %} project-card-featured{% endif %}" href="{{ project.url | relative_url }}">
      <div class="project-cover">
        <img src="{{ project.img | relative_url }}" alt="" width="1600" height="1000" {% unless project.featured %}loading="lazy"{% endunless %}>
      </div>
      <div class="project-info">
        <p class="project-kicker">
          {% if project.status %}<span class="status">{{ project.status }}</span>{% endif %}
          {% if project.period %}<span>{{ project.period }}</span>{% endif %}
        </p>
        <h2 class="project-title">{{ project.title }}</h2>
        <p class="project-desc">{{ project.description }}</p>
        {% if project.topics %}
          <ul class="tag-list">
            {% for topic in project.topics %}
              <li>{{ topic }}</li>
            {% endfor %}
          </ul>
        {% endif %}
        <span class="project-more">Read more <i class="fa-solid fa-arrow-right"></i></span>
      </div>
    </a>
  {% endfor %}
</div>
