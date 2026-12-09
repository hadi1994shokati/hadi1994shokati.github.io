---
layout: project
title: Soil Erosion Modelling Across Scales
description: Testing how far a process-based erosion model can be trusted, from small monitored watersheds to whole catchments, and adding deep learning where the process model falls short.
img: /assets/img/projects/soil-erosion.jpg
importance: 3
status: Partly published
period: 2023 – 2026
topics:
  - Process-based modelling
  - Uncertainty analysis
  - Deep learning
  - Soil science
facts:
  - label: Question
    value: How far can process-based erosion models be trusted at the landscape scale, and can machine learning close the gaps?
  - label: Methods
    value: WaTEM/SEDEM, GLUE uncertainty analysis, validation at several scales, convolutional neural networks
  - label: Paper
    value: <a href="https://doi.org/10.5194/soil-12-301-2026" target="_blank" rel="noopener noreferrer">SOIL (2026)</a>, with further work presented at the EGU General Assembly
  - label: Context
    value: PhD research at the University of Tübingen, in collaboration with the University of Augsburg
related_publications: true
---

## The question

Soil erosion models guide conservation planning. They are usually tested against plot measurements or against a single sediment yield at the catchment outlet. Neither says much about where soil is lost and deposited inside the landscape, and different parameter sets can fit the outlet equally well. In collaborative work during my PhD, we tested the widely used model WaTEM/SEDEM at several scales and examined where deep learning can add what the process model lacks.

## Testing the model under soil conservation

The test site consists of six intensively monitored watersheds in southern Germany. All fields were managed for soil conservation, and some watersheds have grassed waterways that interrupt the sediment pathways. A GLUE framework (Generalised Likelihood Uncertainty Estimation) accounted for the uncertainty of both the measurements and the model.

<div class="stat-row">
  <div class="stat"><span class="stat-value">6</span><span class="stat-label">monitored watersheds of 0.8 to 7.8 ha</span></div>
  <div class="stat"><span class="stat-value">8 years</span><span class="stat-label">of continuous measurements, 1994 to 2001</span></div>
  <div class="stat"><span class="stat-value">0.14</span><span class="stat-label">t ha⁻¹ yr⁻¹ mean absolute error over the eight years in field-dominated watersheds</span></div>
</div>

At annual time steps the model did not meet the predefined limits of acceptability. Averaged over the eight years it performed much better, with mean absolute errors of 0.14 t ha⁻¹ yr⁻¹ in field-dominated watersheds and 0.29 t ha⁻¹ yr⁻¹ in watersheds dominated by landscape structures. The model therefore represents the effect of conservation practices well enough for long-term planning, but not for precise annual predictions in individual small watersheds.

<div class="figure-wide figure-narrow">
{% include figure.liquid loading="eager" path="assets/img/erosion-watersheds.png" alt="Map of median soil redistribution rates in six small watersheds" class="img-fluid" zoomable=true %}
<p class="figure-caption">Median soil redistribution in the six monitored watersheds (W01 to W06). From Seufferheld et al. (2026), SOIL.</p>
</div>

## From the watershed to the catchment

A follow-up study, presented at the EGU General Assembly 2026, evaluates the model inside a 405 km² catchment rather than only at its outlet. Simulations are compared with erosion classes mapped on aerial orthophotos at the field scale, with deposition mapped in grassland below eroding fields, and with sediment loads at the outlet. Comparing these steps shows where the uncertainty of the model comes from.

## Combining process models with deep learning

The last part of the PhD brought the two approaches together. Process-based simulations and environmental data serve as inputs to a deep-learning model, and erosion maps produced by [Erosion-SAM]({{ '/projects/foundation-models/' | relative_url }}) provide independent validation data. This addresses one of the main bottlenecks in erosion research, the lack of spatially explicit observations.

## Rainfall erosivity over the past century

Rainfall erosivity describes how strongly rain can detach and move soil, and it is a key input to every erosion model. Calculating it requires high-resolution rainfall data, which exist as gridded products only for recent decades. In work that I presented at the EGU General Assembly 2026, a convolutional neural network learns how erosivity derived from the RADOLAN radar product (2001 to 2025) relates to predictors that reach much further back, such as precipitation statistics, temperature indices and large-scale climate indicators. The model is tested with spatial and temporal cross-validation and with independent rain-gauge stations. It is then used to reconstruct annual erosivity maps of Germany at 1 km resolution for 1930 to 2000.

<p class="note">The erosivity study is not yet published. This page only describes what is in the public <a href="https://doi.org/10.5194/egusphere-egu26-1408" target="_blank" rel="noopener noreferrer">EGU 2026 abstract</a>. Results will be added once the article is out.</p>

<div class="cite-keys">{% cite shokati2025glue seufferheld2026egu seufferheld2025egu shokati2026egu %}</div>
