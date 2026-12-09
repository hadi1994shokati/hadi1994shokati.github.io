---
layout: page
title: Soil Erosion Modelling
description: Testing process-based erosion models across scales and coupling them with deep learning.
img: assets/img/erosion-modeling.png
importance: 3
category: Process-based & data-driven erosion modelling
related_publications: true
---

<div class="project-facts">
  <span class="label">Period</span><span>2023 &ndash; 2026 &middot; <span class="status-badge">PhD research</span></span>
  <span class="label">Question</span><span>How far can we trust process-based erosion models at the landscape scale, and can machine learning close the gaps?</span>
  <span class="label">Methods</span><span>WaTEM/SEDEM, GLUE uncertainty analysis, multi-scale validation, hybrid process-based and deep-learning modelling</span>
  <span class="label">Data</span><span>Long-term monitored micro-watersheds, event-based erosion maps from orthophotos, catchment sediment-delivery records (southern Germany)</span>
  <span class="label">Outputs</span><span><a href="https://doi.org/10.5194/soil-12-301-2026" target="_blank" rel="noopener noreferrer">SOIL paper</a> &middot; EGU 2025 and EGU 2026 contributions</span>
</div>

Soil erosion models drive soil-conservation planning. They are usually tested against plot data or a single sediment-yield value at the catchment outlet. That says little about **where** soil is eroded and deposited inside the landscape, and it leaves room for equifinality, where different parameter sets fit the outlet data equally well. This project tests the widely used spatially distributed model **WaTEM/SEDEM** at several scales and develops **hybrid models** that combine process understanding with deep learning. It was part of my PhD work on soil erosion under changing land-use patterns and structures (DYLAMUST), together with collaborators at the University of Augsburg.

### How well does WaTEM/SEDEM work under soil conservation?

We applied WaTEM/SEDEM to **six intensively monitored micro-scale watersheds** (0.8&ndash;7.8 ha) in southern Germany, observed from 1994 to 2001. All fields were managed for soil conservation (no-till, optimised crop rotations). Some watersheds also had grassed waterways that disconnect sediment pathways. A **Generalised Likelihood Uncertainty Estimation (GLUE)** framework accounted for both measurement and model uncertainty.

- At **annual** time steps the model did not meet the predefined limits of acceptability.
- Averaged over the **eight-year** period, performance improved substantially: mean absolute errors were 0.14 t ha⁻¹ yr⁻¹ for field-dominated and 0.29 t ha⁻¹ yr⁻¹ for structure-dominated watersheds.
- **Conclusion:** the model represents the effect of conservation practices and is fit for long-term planning at larger scales, but not for precise annual predictions in individual small watersheds.

### Looking inside the catchment

Building on this, we evaluate the model against **internal soil redistribution** rather than only outlet loads. The evaluation runs in a 405 km² catchment in southern Germany. It compares simulations with erosion classes mapped from 2011&ndash;2012 orthophotos at the field scale, and with deposition mapped in grassland below eroding fields. A conventional comparison of sediment loads at the outlet completes it. This multi-step validation shows where the model's uncertainty comes from.

### Hybrid physics&ndash;ML modelling

The final step of this work couples the two worlds. Process-based simulations and environmental datasets are used as inputs to a **deep-learning model**. Erosion maps produced automatically by [Erosion-SAM]({{ '/projects/1_project/' | relative_url }}) serve as independent validation data. This addresses one of the main bottlenecks in erosion research, the scarcity of spatially explicit validation data. The aim is more accurate and transferable predictions of where erosion and deposition occur, including **future erosion susceptibility** under changing climate (see [rainfall erosivity]({{ '/projects/3_project/' | relative_url }})).

{% cite shokati2025glue seufferheld2026egu seufferheld2025egu %}
