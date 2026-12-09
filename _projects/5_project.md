---
layout: page
title: Soil Moisture from UAVs & Satellites
description: UAV hyperspectral, UAV RGB and Sentinel-2/Landsat data with machine learning for high-resolution soil moisture.
img: assets/img/soil-moisture-uav.png
importance: 5
category: Remote sensing & geospatial machine learning
related_publications: true
---

<div class="project-facts">
  <span class="label">Period</span><span>2021 &ndash; 2025 &middot; <span class="status-badge">Published</span></span>
  <span class="label">Question</span><span>How much do UAV spectroscopy and machine learning improve soil-moisture mapping compared with freely available satellite data?</span>
  <span class="label">Methods</span><span>Random forest, Gaussian process regression, extreme learning machines, SVR, PLSR, ANN; spectral indices (PI, RI, DI, NDI)</span>
  <span class="label">Data</span><span>14 UAV campaigns synchronised with Sentinel-2 and Landsat-8/9 overpasses, plus field soil samples, on a 100 ha research farm (University of Tehran)</span>
  <span class="label">Outputs</span><span>Papers in <a href="https://doi.org/10.3390/w17111715" target="_blank" rel="noopener noreferrer">Water</a>, <a href="https://doi.org/10.3390/rs16111962" target="_blank" rel="noopener noreferrer">Remote Sensing</a> and <a href="https://doi.org/10.1016/j.rsase.2023.101076" target="_blank" rel="noopener noreferrer">RSASE</a> &middot; EARSeL 2024 talk</span>
</div>

Surface soil moisture controls irrigation needs, crop stress, runoff and erosion, but it varies strongly over just a few metres. Satellite pixels of 10&ndash;30 m average this variability away, and point measurements cannot be extrapolated reliably. This project asks how far **UAV-borne sensors and machine learning** can close that gap, and how they compare with Sentinel-2 and Landsat.

### Field campaigns and sensors

Between September 2021 and January 2023 we ran **14 field campaigns** over bare soil, alfalfa, wheat and maize, each synchronised with a satellite overpass and accompanied by soil sampling. A **DJI Matrice 100** carried the **CoSpectroCam**, a coaxial RGB camera and spectrometer covering 339.6&ndash;1028.8 nm at 0.35 nm spectral resolution.

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/uav-equipment.jpg" title="UAV Equipment" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    (a) DJI Matrice 100 with the CoSpectroCam and RGB sensors, (b) the CoSpectroCam sensor, (c) the RGB camera.
</div>

### Key results

| Data source          | Best model    | R²       |
| -------------------- | ------------- | -------- |
| **UAV hyperspectral** | GPR           | **0.89** |
| Landsat-8/9          | GPR           | 0.64     |
| Sentinel-2           | ELM           | 0.46     |

<div class="caption">
    Water (2025): five machine-learning models compared across data sources. A random-forest model gave the same ranking (R² = 0.87, 0.66 and 0.49; Remote Sensing, 2024).
</div>

- **UAV hyperspectral data clearly outperformed both satellites**, thanks to their finer spatial and spectral resolution. Landsat-8/9 beat Sentinel-2.
- Among simple spectral indices, the **perpendicular index (PI)** was the most sensitive to soil moisture.
- Accuracy was highest on **bare soil**, followed by cropland and grassland.
- A low-cost alternative, **visible (RGB) UAV imagery**, reached R² = 0.67 with random forest on bare soil, but its indices saturate above about 25% soil moisture.

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/taylor-diagram-soil-moisture.jpg" title="Taylor Diagram Performance Comparison" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    Taylor diagram of soil-moisture models based on Sentinel-2, Landsat-8/9 and UAV hyperspectral data.
</div>

### Why it matters

UAV spectroscopy provides an effective **link between ground measurements and satellite observations**. It produces field-scale soil-moisture maps for precision irrigation and crop management, and training and validation data for coarser satellite products. Natural next steps are multi-sensor fusion and comparison with hyperspectral satellite missions such as EnMAP, PRISMA and the upcoming CHIME.

{% cite shokati2025soilmoisture shokati2024randomforest shokati2023uavimagery shokati2024earsel %}
