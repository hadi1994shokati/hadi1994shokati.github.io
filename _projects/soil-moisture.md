---
layout: project
title: Soil Moisture from Drone to Satellite
description: Field campaigns with a drone-borne spectrometer, synchronised with satellite overpasses, to measure how much fine-scale sensing and machine learning improve soil moisture mapping.
img: /assets/img/projects/soil-moisture.jpg
importance: 4
status: Published
period: 2021 – 2025
topics:
  - Remote sensing
  - UAV spectroscopy
  - Machine learning
  - Hydrology
facts:
  - label: Question
    value: How much do UAV spectroscopy and machine learning improve soil moisture mapping compared with freely available satellite data?
  - label: Methods
    value: Gaussian process regression, random forest, extreme learning machines, spectral indices
  - label: Data
    value: 14 UAV campaigns with soil sampling, synchronised with Sentinel-2 and Landsat-8/9 overpasses
  - label: Papers
    value: <a href="https://doi.org/10.3390/w17111715" target="_blank" rel="noopener noreferrer">Water (2025)</a>, <a href="https://doi.org/10.3390/rs16111962" target="_blank" rel="noopener noreferrer">Remote Sensing (2024)</a> and <a href="https://doi.org/10.1016/j.rsase.2023.101076" target="_blank" rel="noopener noreferrer">RSASE (2023)</a>
related_publications: true
---

## The idea

Surface soil moisture controls irrigation needs, crop stress, runoff and erosion, yet it varies strongly over a few metres. Satellite pixels of 10 to 30 m average this variability away, and point measurements cannot be extrapolated reliably. This project asks how far sensors on a drone, combined with machine learning, can close the gap between the two.

## Field campaigns

Between September 2021 and January 2023 we flew 14 campaigns over bare soil, alfalfa, wheat and maize on a research farm of the University of Tehran. Each flight was timed to a satellite overpass and accompanied by soil sampling. A DJI Matrice 100 carried the CoSpectroCam, a coaxial RGB camera and spectrometer that covers wavelengths from 340 to 1029 nm.

<div class="stat-row">
  <div class="stat"><span class="stat-value">14</span><span class="stat-label">field campaigns synchronised with satellite overpasses</span></div>
  <div class="stat"><span class="stat-value">100 ha</span><span class="stat-label">research farm with bare soil, alfalfa, wheat and maize</span></div>
  <div class="stat"><span class="stat-value">0.89</span><span class="stat-label">R² of the best model with UAV hyperspectral data</span></div>
</div>

<div class="figure-wide figure-narrow">
{% include figure.liquid loading="eager" path="assets/img/uav-equipment.jpg" alt="Drone with spectrometer and camera above a field" class="img-fluid" zoomable=true %}
<p class="figure-caption">(a) DJI Matrice 100 with the CoSpectroCam and RGB sensors, (b) the CoSpectroCam, (c) the RGB camera.</p>
</div>

## What the data show

<div class="bar-chart">
  <p class="bar-chart-title">R² of the best model for each data source</p>
  <div class="bar is-best"><span class="bar-label">UAV hyperspectral</span><span class="bar-track"><span class="bar-fill" style="width: 89%"></span></span><span class="bar-value">0.89</span></div>
  <div class="bar"><span class="bar-label">Landsat-8/9</span><span class="bar-track"><span class="bar-fill" style="width: 64%"></span></span><span class="bar-value">0.64</span></div>
  <div class="bar"><span class="bar-label">Sentinel-2</span><span class="bar-track"><span class="bar-fill" style="width: 46%"></span></span><span class="bar-value">0.46</span></div>
</div>

The UAV data clearly outperformed both satellites, thanks to their finer spatial and spectral resolution. A random forest model in an earlier study gave the same ranking, with R² values of 0.87, 0.66 and 0.49. Ordinary RGB images from a drone are a low-cost alternative. With random forest they reached an R² of 0.67 on bare soil, although their spectral indices saturate above about 25% soil moisture.

<div class="figure-wide">
{% include figure.liquid path="assets/img/taylor-diagram-soil-moisture.jpg" alt="Taylor diagrams comparing five machine learning models for three data sources" class="img-fluid" zoomable=true %}
<p class="figure-caption">Taylor diagrams of five machine learning models based on Sentinel-2, Landsat-8/9 and UAV hyperspectral data. From Shokati et al. (2025), Water.</p>
</div>

## Why it matters

UAV spectroscopy links ground measurements with satellite observations. It delivers field-scale soil moisture maps for precision irrigation, and it provides training and validation data for coarser satellite products.

<div class="cite-keys">{% cite shokati2025soilmoisture shokati2024randomforest shokati2023uavimagery shokati2024earsel %}</div>
