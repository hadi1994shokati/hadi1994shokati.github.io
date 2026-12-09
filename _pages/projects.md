---
layout: page
title: projects
permalink: /projects/
description: Research projects in machine learning, remote sensing and Earth system modelling. Click a card for methods, data and results.
nav: true
nav_order: 2
display_categories:
  - name: Foundation models & computer vision
    intro: Adapting large pre-trained vision models to map environmental hazards from aerial imagery with little labelled data.
  - name: Earth system & soil erosion modelling
    intro: Process-based, data-driven and hybrid models of soil erosion and its climatic drivers across space and time.
  - name: Remote sensing & geospatial machine learning
    intro: UAV, satellite and field data combined with machine learning for soil, land and water resources.
horizontal: false
---

<!-- pages/projects.md -->
<div class="projects">
{% if site.enable_project_categories and page.display_categories %}
  {% for category in page.display_categories %}
  {% assign category_id = category.name | slugify %}
  <a id="{{ category_id }}" href=".#{{ category_id }}">
    <h2 class="category">{{ category.name }}</h2>
  </a>
  {% if category.intro %}
  <p class="category-intro">{{ category.intro }}</p>
  {% endif %}
  {% assign categorized_projects = site.projects | where: "category", category.name %}
  {% assign sorted_projects = categorized_projects | sort: "importance" %}
  <!-- Generate cards for each project -->
  {% if page.horizontal %}
  <div class="container">
    <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
  {% endfor %}

{% else %}

<!-- Display projects without categories -->

{% assign sorted_projects = site.projects | sort: "importance" %}

  <!-- Generate cards for each project -->

{% if page.horizontal %}

  <div class="container">
    <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
{% endif %}
</div>
