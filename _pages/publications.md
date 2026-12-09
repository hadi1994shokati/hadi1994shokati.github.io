---
layout: page
permalink: /publications/
title: Publications
description: Peer-reviewed journal articles and conference contributions, newest first.
nav: true
nav_order: 2
---

<!-- The lists are generated from _bibliography/papers.bib -->

<p class="pub-intro">Citation metrics are on my <a href="https://scholar.google.com/citations?user=thqzx8QAAAAJ" target="_blank" rel="noopener noreferrer">Google Scholar profile</a>. Entries with a <em>Code</em> button have an open-source implementation on GitHub.</p>

<div class="publications">

<h2 class="pub-group">Journal articles</h2>
{% bibliography -q @article %}

<h2 class="pub-group">Conference contributions</h2>
{% bibliography -q @inproceedings %}

</div>
