---
layout: page
title: Rainfall Erosivity Reconstruction
description: Deep learning to reconstruct a century of rainfall erosivity across Germany at 1 km resolution.
img: assets/img/rainfall-erosivity.png
importance: 4
category: Earth system & soil erosion modelling
related_publications: true
---

<div class="project-facts">
  <span class="label">Period</span><span>2025 &ndash; present &middot; <span class="status-badge">Manuscript in preparation</span></span>
  <span class="label">Question</span><span>How has the erosive power of rainfall in Germany changed over the past century, before high-resolution rainfall records existed?</span>
  <span class="label">Methods</span><span>Convolutional neural networks, spatiotemporal cross-validation, independent station hold-out tests</span>
  <span class="label">Data</span><span>RADOLAN radar precipitation (2001&ndash;2025), long-term climate records and large-scale climate indicators</span>
  <span class="label">Outputs</span><span><a href="https://doi.org/10.5194/egusphere-egu26-1408" target="_blank" rel="noopener noreferrer">EGU 2026 abstract</a> &middot; journal article in preparation</span>
</div>

**Rainfall erosivity**, the R-factor of the (R)USLE family of models, describes how strongly rainfall can detach and move soil. It is a key input to every soil erosion model. Computing it properly requires **high-resolution rainfall intensities**, which are only available in gridded form for recent decades. This makes it hard to study how erosivity has changed over longer time spans, and to run erosion models consistently through the past.

### Approach

1. **Targets:** annual erosivity maps for **2001&ndash;2025** are computed from the RADOLAN radar precipitation product using standard intensity-based formulations.
2. **Learning:** a **convolutional neural network** learns how these erosivity maps relate to predictors that are available much further back in time, such as monthly and annual precipitation statistics, temperature indices and large-scale climate indicators.
3. **Testing:** the model is evaluated with **spatiotemporal cross-validation** and with **independent rain-gauge stations** held out of training.
4. **Reconstruction:** the trained model is applied to historical climate records to estimate **annual R-factor maps at 1 km resolution for 1930&ndash;2000**.

### First insights

The reconstruction yields spatially coherent erosivity patterns and **multi-decadal trends** that coarse, aggregated proxies do not capture. This long, consistent record supports soil-erosion risk assessment, conservation planning and climate-change adaptation. It also provides the basis for **forecasting future erosivity** and erosion susceptibility.

<div class="caption">
    Detailed results will be shared here once the journal article is published.
</div>

{% cite shokati2026egu %}
