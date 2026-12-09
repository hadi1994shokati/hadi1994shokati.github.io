---
layout: page
title: Land, Soil & Hazard Mapping
description: Machine learning and digital soil mapping for land suitability, soil properties and forest-fire susceptibility.
img: assets/img/wheat-suitability.png
importance: 6
category: Remote sensing & geospatial machine learning
related_publications: true
---

<div class="project-facts">
  <span class="label">Period</span><span>2022 &ndash; 2026 &middot; <span class="status-badge">Published</span></span>
  <span class="label">Question</span><span>How can machine learning turn sparse field samples and remote-sensing covariates into reliable maps for land-use decisions?</span>
  <span class="label">Methods</span><span>Random forest and ensemble learning, multi-criteria decision making (TOPSIS, GRA, SAW), feature selection, spatial autocorrelation, digital soil mapping</span>
  <span class="label">Data</span><span>Soil profiles and samples, wheat yields, Landsat imagery, terrain attributes, geomorphological maps; study areas in Iran and Germany</span>
  <span class="label">Outputs</span><span>Papers in <a href="https://doi.org/10.3390/rs16142566" target="_blank" rel="noopener noreferrer">Remote Sensing</a>, <a href="https://doi.org/10.3390/land13081309" target="_blank" rel="noopener noreferrer">Land</a>, <a href="https://doi.org/10.3390/rs17010007" target="_blank" rel="noopener noreferrer">Remote Sensing</a> and <a href="https://doi.org/10.1016/j.catena.2025.109785" target="_blank" rel="noopener noreferrer">CATENA</a> &middot; EGU 2024</span>
</div>

This line of collaborative work uses machine learning and geospatial data to answer practical land-management questions: **where to grow crops**, **how to map soil properties**, and **where natural hazards are most likely**.

### Land suitability for wheat

Iran aims to become self-sufficient in wheat, so knowing where wheat grows best matters. In the **Gavshan region** (5,341 ha, western Iran), we described **70 soil profiles**, measured ten soil properties and wheat yield, and compared three multi-criteria decision methods (**TOPSIS, GRA and SAW**), weighted with Shannon's entropy. A **random forest** model with Landsat, terrain and geomorphology covariates then mapped the suitability scores across the region.

- **Slope, organic carbon and cation exchange capacity** were the most important factors, as spatial autocorrelation with yield confirmed.
- TOPSIS and GRA tracked observed wheat yield best (r = 0.74 and 0.72, compared with 0.57 for SAW).
- Random forest mapped the suitability indices accurately (R² = 0.80&ndash;0.88).

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/wheat-methodology.jpg" title="Methodological framework" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    Workflow: field sampling and soil analysis, MCDM-based suitability indices, and random-forest mapping.
</div>

### Scale matters in digital soil mapping

Using 379 samples from three plains in south-west Iran, we tested how the **pixel size of environmental covariates** (30 m up to 2,100 m) affects predictions of soil organic matter, bulk density, shear strength and aggregate stability. Selecting 11 of 22 covariates with recursive feature elimination and choosing a **property-specific optimal scale** improved the maps considerably.

### Soil stoichiometry in Germany

At the national scale, machine learning and statistical modelling identified **soil pH and latitude** as major predictors of soil **C:N:P stoichiometry** across Germany.

### Forest-fire susceptibility in Germany

**BIPE** (Bi-layer Predictive Ensemble) combines model-centric and data-driven strategies with meta-learning. It reached AUC values of 0.990&ndash;0.996 in 10-fold cross-validation and outperformed SVM, MLP, XGBoost, DNN and CNN baselines. The resulting susceptibility maps support German forest-fire management authorities.

{% cite nabiollahi2024landsuitability khosravani2024environmental khosravani2026soil hu2024bipe nabiollahi2024egu %}
