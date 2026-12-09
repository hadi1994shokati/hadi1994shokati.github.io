---
layout: page
title: Erosion-SAM
description: Fine-tuning the Segment Anything Model to map soil erosion and deposition from aerial imagery.
img: assets/img/Erosion-SAM.png
importance: 1
category: Foundation models & computer vision
github: https://github.com/hadi1994shokati/Soil-erosion-segmentation
related_publications: true
---

<div class="project-facts">
  <span class="label">Period</span><span>2023 &ndash; 2025 &middot; <span class="status-badge">Published</span></span>
  <span class="label">Question</span><span>Can a general-purpose vision foundation model learn to find erosion rills, gullies and sediment fans from only a few hundred labelled images?</span>
  <span class="label">Methods</span><span>Segment Anything Model (ViT-B), transfer learning, mask-decoder fine-tuning, Dice + focal loss</span>
  <span class="label">Data</span><span>405 manually segmented aerial orthophotos taken after erosive rainfall events in south-eastern Bavaria</span>
  <span class="label">Outputs</span><span><a href="https://doi.org/10.1016/j.catena.2025.108954" target="_blank" rel="noopener noreferrer">CATENA paper</a> &middot; <a href="https://github.com/hadi1994shokati/Soil-erosion-segmentation" target="_blank" rel="noopener noreferrer">Code</a> &middot; EGU 2025 talk</span>
</div>

Soil erosion by water is usually mapped by field surveys or by visual interpretation of aerial photos, which is slow and subjective. **Erosion-SAM** fine-tunes Meta's <a href="https://segment-anything.com/" target="_blank" rel="noopener noreferrer">Segment Anything Model</a>, a foundation model pre-trained on more than one billion masks, so that it segments erosion and deposition features automatically and consistently across land-cover types.

### Data

Orthophotos were flown with a small aircraft between May and September 2011 and 2012, within 30 days of erosive rainfall events. Events were found in **RADOLAN** radar rainfall data (1 × 1 km), using a threshold of at least 10 mm total rainfall or a 30-minute intensity above 10 mm/h. From these flights, **405 images** with ephemeral gullies, rills and sediment fans were manually segmented:

- Grassland: 128 images
- Cropland: 277 images (131 vegetated, 146 bare)

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/Erosion-SAM1.png" title="Study area and dataset examples" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    (a) Soil erosion map of Germany with the flight locations; (b) examples of manual segmentation of erosion and deposition features on different land covers.
</div>

### Method

The large orthophotos were tiled into 256 × 256 pixel patches, empty masks were removed, and the data were split 70/15/15 into training, validation and test sets. We **fine-tuned SAM's mask decoder** (ViT-B variant, AdamW optimizer, combined Dice and focal loss). We compared three input strategies: cropping, resizing without a prompt, and resizing with a prompt.

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/Erosion-SAM2.png" title="SAM architecture" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    The Segment Anything Model. Fine-tuning adapts the mask decoder to erosion features.
</div>

### Results

Every fine-tuning strategy beat the original SAM. **Resizing with a prompt** worked best across all land covers, and it improved most on grassland (IoU 0.75, a gain of 0.38 over the original SAM). In the table, blue numbers are gains and orange numbers are losses relative to the original model.

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/Erosion-SAM-table.png" title="Performance metrics comparison" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    Performance of the fine-tuning strategies compared with the original SAM, by land cover.
</div>

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/Erosion-SAM-results1.png" title="Segmentation results" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    Example segmentations: aerial image, reference mask and Erosion-SAM prediction.
</div>

### Why it matters

Erosion-SAM produces consistent erosion maps at high temporal resolution over large areas. These maps can **train and validate data-driven erosion models**, which has long been a bottleneck in erosion research (see [soil erosion modelling]({{ '/projects/2_project/' | relative_url }})). They are also useful for conservation planning and for insurance and reinsurance risk assessment.

{% cite shokati2025erosionsam %}
