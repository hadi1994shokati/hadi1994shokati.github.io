---
layout: page
title: Rapid Flood Mapping
description: Fine-tuned SAM versus ResNet-backboned U-Nets for segmenting flooded areas in aerial imagery.
img: assets/img/flood-mapping.png
importance: 2
category: Foundation models & computer vision
github: https://github.com/hadi1994shokati/Flood-segmentation
related_publications: true
---

<div class="project-facts">
  <span class="label">Period</span><span>2025 &ndash; 2026 &middot; <span class="status-badge">Published</span></span>
  <span class="label">Question</span><span>How do a prompted foundation model and a fully automatic CNN compare for rapid flood mapping after an event?</span>
  <span class="label">Methods</span><span>Segment Anything Model with point and box prompts; U-Net with ResNet-50 and ResNet-101 encoders</span>
  <span class="label">Data</span><span><a href="https://www.kaggle.com/datasets/faizalkarim/flood-area-segmentation" target="_blank" rel="noopener noreferrer">Flood Area dataset</a>: 290 UAV and helicopter images with masks</span>
  <span class="label">Outputs</span><span><a href="https://doi.org/10.5194/hess-30-743-2026" target="_blank" rel="noopener noreferrer">HESS paper</a> &middot; <a href="https://github.com/hadi1994shokati/Flood-segmentation" target="_blank" rel="noopener noreferrer">Code</a> &middot; DBG 2025 talk</span>
</div>

After a flood, emergency teams, authorities and insurers need to know quickly **which areas are under water**. Interpreting aerial images by hand is slow, so this project compares two deep-learning routes to automatic flood segmentation. The first is a fine-tuned foundation model that takes a simple user prompt. The second is a conventional fully automatic network.

### Approach 1: Fine-tuned Segment Anything Model

We fine-tuned SAM on flood imagery and tested two prompt types:

| Prompt           | Accuracy | IoU      |
| ---------------- | -------- | -------- |
| **Point prompt** | **0.96** | **0.90** |
| Bounding box     | 0.82     | 0.67     |

Point prompts worked much better. Flood water often runs from one edge of the image to the other, so a bounding box says little about where the boundary is.

### Approach 2: U-Net with ResNet encoders

| Encoder        | Accuracy | IoU  |
| -------------- | -------- | ---- |
| ResNet-50      | 0.87     | 0.72 |
| **ResNet-101** | **0.88** | **0.74** |

The deeper encoder extracted richer features and traced detailed flood boundaries better.

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/flood-mapping-results.png" title="Performance comparison" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    Fine-tuned SAM (point and box prompts) compared with U-Net (ResNet-50 and ResNet-101 encoders).
</div>

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/flood-segmentation-examples.png" title="Flood segmentation examples" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    Example segmentations of aerial flood images: input, reference mask and predictions.
</div>

### Take-away

- **Best accuracy:** fine-tuned SAM with a single point prompt (IoU 0.90). Only minimal user input is needed.
- **Best fully automatic option:** U-Net with ResNet-101 (IoU 0.74). It needs no prompts and suits batch processing of large image archives.

These tools support **emergency response**, **damage and insurance assessment**, **urban planning**, and the creation of **training data for flood models**. They are much faster and more consistent than manual mapping.

{% cite shokati2025floodmapping %}
