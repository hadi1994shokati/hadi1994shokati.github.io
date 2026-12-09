---
layout: project
title: Foundation Models for Mapping Soil Erosion and Floods
description: Adapting the Segment Anything Model, a general-purpose vision foundation model, so that it maps erosion features and flooded areas in aerial imagery from only a few hundred labelled examples.
img: /assets/img/projects/foundation-models.jpg
importance: 2
status: Published
period: 2023 – 2026
topics:
  - Foundation models
  - Computer vision
  - Natural hazards
  - Aerial imagery
facts:
  - label: Question
    value: Can a vision foundation model learn to recognise environmental hazards from a small labelled dataset?
  - label: Methods
    value: Segment Anything Model (SAM), transfer learning, prompt strategies, U-Net baselines
  - label: Papers
    value: <a href="https://doi.org/10.1016/j.catena.2025.108954" target="_blank" rel="noopener noreferrer">CATENA (2025)</a> and <a href="https://doi.org/10.5194/hess-30-743-2026" target="_blank" rel="noopener noreferrer">Hydrology and Earth System Sciences (2026)</a>
  - label: Code
    value: <a href="https://github.com/hadi1994shokati/Soil-erosion-segmentation" target="_blank" rel="noopener noreferrer">Erosion-SAM</a> and <a href="https://github.com/hadi1994shokati/Flood-segmentation" target="_blank" rel="noopener noreferrer">Flood segmentation</a> on GitHub
related_publications: true
---

## The idea

Mapping erosion damage or flooded areas by hand from aerial photos is slow and subjective. Foundation models such as Meta's <a href="https://segment-anything.com/" target="_blank" rel="noopener noreferrer">Segment Anything Model</a> have learned general visual features from more than a billion masks, but they do not know what an erosion rill or a flooded field looks like. In this project I fine-tuned SAM for two environmental tasks and tested how much labelled data and user input it really needs.

## Erosion-SAM: soil erosion and deposition

The training data are 405 aerial orthophotos from south-eastern Bavaria, taken within 30 days of erosive rainfall events. Rills, ephemeral gullies and sediment fans were segmented by hand on grassland, vegetated cropland and bare cropland. I fine-tuned the mask decoder of SAM and compared three ways of feeding the images to the model.

<div class="stat-row">
  <div class="stat"><span class="stat-value">405</span><span class="stat-label">hand-labelled aerial images of erosion and deposition</span></div>
  <div class="stat"><span class="stat-value">0.75</span><span class="stat-label">IoU on grassland with the best fine-tuning strategy</span></div>
  <div class="stat"><span class="stat-value">+0.38</span><span class="stat-label">IoU gained on grassland over the original SAM</span></div>
</div>

Every fine-tuning strategy improved on the original model. Resizing the images and adding a prompt worked best on all three land covers.

<div class="figure-wide">
{% include figure.liquid loading="eager" path="assets/img/Erosion-SAM1.png" alt="Map of Germany with flight locations and examples of manually segmented erosion features" class="img-fluid" zoomable=true %}
<p class="figure-caption">Left: soil erosion map of Germany with the flight locations. Right: manual segmentation of erosion and deposition features on different land covers. From Shokati et al. (2025), CATENA.</p>
</div>

## Rapid flood mapping

After a flood, emergency teams and authorities need to know quickly which areas are under water. Using 290 aerial images of flood events, I compared the fine-tuned SAM with a fully automatic U-Net.

<div class="bar-chart">
  <p class="bar-chart-title">Intersection over union on the test images</p>
  <div class="bar is-best"><span class="bar-label">SAM, point prompt</span><span class="bar-track"><span class="bar-fill" style="width: 90%"></span></span><span class="bar-value">0.90</span></div>
  <div class="bar"><span class="bar-label">U-Net, ResNet-101</span><span class="bar-track"><span class="bar-fill" style="width: 74%"></span></span><span class="bar-value">0.74</span></div>
  <div class="bar"><span class="bar-label">U-Net, ResNet-50</span><span class="bar-track"><span class="bar-fill" style="width: 72%"></span></span><span class="bar-value">0.72</span></div>
  <div class="bar"><span class="bar-label">SAM, box prompt</span><span class="bar-track"><span class="bar-fill" style="width: 67%"></span></span><span class="bar-value">0.67</span></div>
</div>

A single click was enough for the fine-tuned SAM to outline the flooded area accurately. Bounding boxes worked poorly, because flood water often runs from one edge of an image to the other and a box then says little about where the boundary is. The U-Net needs no prompt at all, which makes it the better choice for processing large image archives automatically.

<div class="figure-wide figure-narrow">
{% include figure.liquid path="assets/img/flood-segmentation-examples.png" alt="Aerial flood images with reference masks and model predictions" class="img-fluid" zoomable=true %}
<p class="figure-caption">Aerial flood images (top row), reference masks and the predictions of the four models. From Shokati et al. (2026), Hydrology and Earth System Sciences.</p>
</div>

## Why it matters

Both models turn aerial images into consistent maps in a fraction of the time that manual mapping takes. Such maps support emergency response and damage assessment. They also provide the spatially explicit data that are needed to train and validate [erosion models]({{ '/projects/soil-erosion/' | relative_url }}), which has long been a bottleneck in erosion research.

<div class="cite-keys">{% cite shokati2025erosionsam shokati2025floodmapping shokati2025egu shokati2025dbg %}</div>
