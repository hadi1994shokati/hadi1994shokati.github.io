---
layout: page
permalink: /publications/
title: Publications
description: Journal articles and conference contributions, newest first.
nav: true
nav_order: 2
---

<!-- The lists are generated from _bibliography/papers.bib -->

<p class="pub-intro">Citation metrics are on my <a href="https://scholar.google.com/citations?user=thqzx8QAAAAJ" target="_blank" rel="noopener noreferrer">Google Scholar profile</a>.</p>

<div class="publications">

<h2 class="pub-group">Journal articles</h2>
{% bibliography -q @article %}

<h2 class="pub-group">Conference contributions</h2>
{% bibliography -q @inproceedings %}

</div>

<p class="pub-note">The preview images are details of figures from the respective open-access articles, which are published under a CC BY 4.0 licence.</p>
