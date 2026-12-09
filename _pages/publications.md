---
layout: page
permalink: /publications/
title: publications
description: Peer-reviewed journal articles and conference contributions, newest first.
nav: true
nav_order: 1
---

<style>
  p {
    text-align: justify;
    text-justify: inter-word;
  }
</style>

<!-- _pages/publications.md -->

<p>For citation metrics, see my <a href="https://scholar.google.com/citations?user=thqzx8QAAAAJ" target="_blank" rel="noopener noreferrer">Google Scholar profile</a>. Papers marked with a code button have open-source implementations on GitHub.</p>

<!-- Bibsearch Feature -->

{% include bib_search.liquid %}

<div class="publications">

<h2>Journal Articles</h2>
{% bibliography -q @article %}

<h2>Conference Contributions</h2>
{% bibliography -q @inproceedings %}

</div>
