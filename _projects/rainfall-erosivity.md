---
layout: project
title: Machine Learning for Rainfall Erosivity Modelling
description: A deep-learning framework that reconstructs annual rainfall erosivity for Germany back to 1930, a period for which high-resolution precipitation records do not exist.
img: /assets/img/projects/rainfall-erosivity.jpg
importance: 3
topics:
  - Deep learning
  - Rainfall erosivity
  - Climate data
  - Spatiotemporal modelling
facts:
  - label: Question
    value: Can rainfall erosivity be reconstructed for decades without high-resolution precipitation records?
  - label: Methods
    value: Convolutional neural network, radar-based precipitation data (RADOLAN), spatial and temporal cross-validation, independent station hold-outs
  - label: Study region
    value: Germany, annual maps at 1 km resolution for 1930 to 2000
  - label: Presented at
    value: <a href="https://doi.org/10.5194/egusphere-egu26-1408" target="_blank" rel="noopener noreferrer">EGU General Assembly 2026</a>
  - label: Context
    value: Doctoral research at the University of Tübingen, with colleagues from the University of Augsburg
related_publications: true
---

## Why reconstruct rainfall erosivity?

Rainfall erosivity, the R-factor of soil loss equations, describes the capacity of rain to detach and transport soil. It is a key input for soil loss modelling, and continuous records of it are needed to assess how climate change affects soil erosion. Calculating it requires precipitation records with a high temporal resolution. As gridded data for large areas, such records exist only for recent decades, so long-term changes in erosivity are difficult to quantify.

## Approach

The study covers Germany. For 2001 to 2025, rainfall erosivity is calculated from the radar-based precipitation product RADOLAN with standard intensity-based formulations. These maps are the training targets of a convolutional neural network. The network learns how erosivity relates to predictors that are available for much longer periods: monthly and annual precipitation statistics, temperature indices and large-scale climate indicators.

The model is evaluated with spatial and temporal cross-validation and with independent stations that are held out from training. It is then applied to historical climate records to produce annual erosivity maps at 1 km resolution for 1930 to 2000.

<div class="diagram">
<svg class="diagram-wide" viewBox="0 0 660 232" role="img" aria-label="Schematic of the reconstruction. Climate predictors are available from 1930 to 2025. Rainfall erosivity is calculated from radar data for 2001 to 2025 and reconstructed with a convolutional neural network for 1930 to 2000.">
<defs>
<pattern id="re-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line class="d-hatch" x1="0" y1="0" x2="0" y2="8"/></pattern>
<marker id="re-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-head-accent" d="M0 0 10 5 0 10z"/></marker>
</defs>
<text class="d-title" x="20" y="22">Climate predictors</text>
<rect class="d-box" x="20" y="32" width="620" height="40" rx="3"/>
<text class="d-text" x="330" y="56.5" text-anchor="middle">precipitation statistics · temperature indices · large-scale climate indicators</text>
<text class="d-title" x="20" y="112">Rainfall erosivity</text>
<rect class="d-box-accent" x="20" y="122" width="463" height="46" rx="3"/>
<rect x="20" y="122" width="463" height="46" rx="3" fill="url(#re-hatch)"/>
<text class="d-label" x="251" y="149.5" text-anchor="middle">reconstructed with a neural network</text>
<rect class="d-fill" x="483" y="122" width="157" height="46" rx="3"/>
<text class="d-on-fill" x="561" y="149.5" text-anchor="middle">from radar data</text>
<path class="d-line-accent" d="M561 117C561 88 415 86 380 115" marker-end="url(#re-arrow)"/>
<path class="d-line" d="M20 196H640M20 191V201M150.5 191V201M281 191V201M483 191V201M640 191V201"/>
<text class="d-text" x="20" y="220">1930</text>
<text class="d-text" x="150.5" y="220" text-anchor="middle">1950</text>
<text class="d-text" x="281" y="220" text-anchor="middle">1970</text>
<text class="d-text" x="483" y="220" text-anchor="middle">2001</text>
<text class="d-text" x="640" y="220" text-anchor="end">2025</text>
</svg>
<svg class="diagram-tall" viewBox="0 0 340 246" role="img" aria-label="Schematic of the reconstruction. Climate predictors are available from 1930 to 2025. Rainfall erosivity is calculated from radar data for 2001 to 2025 and reconstructed with a convolutional neural network for 1930 to 2000.">
<defs>
<pattern id="re-hatch-t" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line class="d-hatch" x1="0" y1="0" x2="0" y2="8"/></pattern>
<marker id="re-arrow-t" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-head-accent" d="M0 0 10 5 0 10z"/></marker>
</defs>
<text class="d-title" x="10" y="20">Climate predictors</text>
<rect class="d-box" x="10" y="30" width="320" height="56" rx="3"/>
<text class="d-text" x="170" y="54" text-anchor="middle">precipitation statistics · temperature indices</text>
<text class="d-text" x="170" y="72" text-anchor="middle">large-scale climate indicators</text>
<text class="d-title" x="10" y="126">Rainfall erosivity</text>
<rect class="d-box-accent" x="10" y="136" width="239" height="46" rx="3"/>
<rect x="10" y="136" width="239" height="46" rx="3" fill="url(#re-hatch-t)"/>
<text class="d-label" x="129.5" y="163.5" text-anchor="middle">reconstructed</text>
<rect class="d-fill" x="249" y="136" width="81" height="46" rx="3"/>
<text class="d-on-fill" x="289.5" y="163.5" text-anchor="middle">radar</text>
<path class="d-line-accent" d="M289 131C289 106 205 104 178 129" marker-end="url(#re-arrow-t)"/>
<path class="d-line" d="M10 210H330M10 205V215M249 205V215M330 205V215"/>
<text class="d-text" x="10" y="234">1930</text>
<text class="d-text" x="249" y="234" text-anchor="middle">2001</text>
<text class="d-text" x="330" y="234" text-anchor="end">2025</text>
</svg>
<p class="figure-caption">The idea of the reconstruction: a neural network learns from the radar period and is applied to the decades before it. This is a conceptual sketch, not a project result.</p>
</div>

## What it is for

A continuous, gridded record of rainfall erosivity makes it possible to analyse long-term trends and to run retrospective soil erosion and climate-impact assessments for periods that could not be covered before.

<p class="note">The article on this work is not yet published. This page describes only what is in the public <a href="https://doi.org/10.5194/egusphere-egu26-1408" target="_blank" rel="noopener noreferrer">EGU 2026 abstract</a>. Results will be added once the article is out.</p>

<div class="cite-keys">{% cite shokati2026egu %}</div>
