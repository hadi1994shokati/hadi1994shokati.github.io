---
layout: project
title: Geospatial Machine Learning for Land and Water Resources
description: Collaborative studies that turn field samples, satellite imagery and climate records into maps and decisions about soils, crops, wildfire and water supply.
img: /assets/img/projects/geospatial-ml.jpg
importance: 5
status: Published
period: 2017 – 2026
topics:
  - Geospatial analysis
  - Digital soil mapping
  - Hazard susceptibility
  - Water resources
facts:
  - label: Themes
    value: Digital soil mapping, land suitability, wildfire susceptibility, precipitation products, rainwater harvesting
  - label: Methods
    value: Random forest and ensemble learning, multi-criteria decision analysis, Google Earth Engine, genetic algorithms
  - label: Study regions
    value: Germany, Iran and the United States
  - label: Output
    value: Journal articles and conference contributions, listed below
related_publications: true
---

## Overview

Alongside my main projects I have worked with colleagues at several institutions on practical questions of land and water management. The studies share one approach. Sparse field data are combined with remote sensing, terrain and climate layers, and machine learning turns them into maps that support decisions.

<div class="work-grid">
  <div class="work-item">
    <h3>Where wheat grows best</h3>
    <p class="work-venue">Remote Sensing, 2024</p>
    <p>For a region in western Iran we described 70 soil profiles, ranked land suitability with three multi-criteria decision methods and mapped the result with random forest (R² of 0.80 to 0.88). Slope, organic carbon and cation exchange capacity mattered most.</p>
  </div>
  <div class="work-item">
    <h3>Scale in digital soil mapping</h3>
    <p class="work-venue">Land, 2024</p>
    <p>Using 379 soil samples from south-west Iran, we tested how the pixel size of environmental covariates, from 30 m to 2,100 m, affects predictions of soil properties. Choosing a suitable scale for each property improved the maps considerably.</p>
  </div>
  <div class="work-item">
    <h3>Soil stoichiometry in Germany</h3>
    <p class="work-venue">CATENA, 2026</p>
    <p>At the national scale, machine learning and statistical modelling identified soil pH and latitude as major predictors of the carbon, nitrogen and phosphorus ratios in German soils.</p>
  </div>
  <div class="work-item">
    <h3>Forest fire susceptibility</h3>
    <p class="work-venue">Remote Sensing, 2024</p>
    <p>BIPE is a two-layer ensemble framework for mapping forest fire susceptibility in Germany. It reached AUC values of 0.990 to 0.996 in cross-validation and outperformed a range of standard machine learning models.</p>
  </div>
  <div class="work-item">
    <h3>Satellite precipitation products</h3>
    <p class="work-venue">Desert, 2023</p>
    <p>We compared five satellite and reanalysis precipitation products with rain-gauge networks in Utah for 2009 to 2019, using Google Earth Engine. CHIRPS agreed best with the gauges (R² of 0.63).</p>
  </div>
  <div class="work-item">
    <h3>Rainwater harvesting</h3>
    <p class="work-venue">Modeling Earth Systems and Environment, 2020</p>
    <p>My MSc research simulated and optimised rooftop rainwater harvesting across Iran's climates. A 10 m³ tank on a 100 m² roof covers a household's non-potable demand on 67% of days in humid Rasht, but on only about 1% in arid Yazd.</p>
  </div>
</div>

<div class="cite-keys">{% cite nabiollahi2024landsuitability khosravani2024environmental khosravani2026soil hu2024bipe shokati2023precipitation shokati2020rainwater shokati2021drone shokati2022ardabil nabiollahi2024egu %}</div>
