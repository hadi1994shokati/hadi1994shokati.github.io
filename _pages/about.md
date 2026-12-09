---
layout: about
title: about
permalink: /
subtitle: Postdoctoral Researcher &middot; Machine Learning for Earth System Modelling &middot; <a href="https://uni-tuebingen.de/" target="_blank" rel="noopener noreferrer">University of Tübingen</a>

profile:
  align: right
  image: profile.jpg
  image_circular: false # crops the image to make it circular
  more_info: >
    <p>Department of Computer Science</p>
    <p>Office: 00-30/A24</p>
    <p>Maria-von-Linden-Straße 6</p>
    <p>72076 Tübingen, Germany</p>
    <p><a href="mailto:hadi.shokati@uni-tuebingen.de">hadi.shokati@uni-tuebingen.de</a></p>
    <p class="profile-cv"><a class="btn-cv" href="/assets/pdf/CV_Hadi_Shokati.pdf" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-file-arrow-down"></i> Download CV</a></p>

selected_papers: true # includes a list of papers marked as "selected={true}"
social: true # includes social icons at the bottom of the page

announcements:
  enabled: true # includes a list of news items
  scrollable: true # adds a vertical scroll bar if there are more than 3 news items
  limit: 6 # leave blank to include all the news in the `_news` folder

latest_posts:
  enabled: false
  scrollable: true # adds a vertical scroll bar if there are more than 3 new posts items
  limit: 3 # leave blank to include all the blog posts
---

I am a **Postdoctoral Researcher** in the <a href="https://uni-tuebingen.de/fakultaeten/mathematisch-naturwissenschaftliche-fakultaet/fachbereiche/informatik/lehrstuehle/distributed-intelligence/" target="_blank" rel="noopener noreferrer">Autonomous Learning group</a> of Prof. Georg Martius in the **Department of Computer Science** at the <a href="https://uni-tuebingen.de/" target="_blank" rel="noopener noreferrer">University of Tübingen</a>, working on **machine learning for Earth system modelling**. I develop **interpretable, physics-aware AI methods** that combine data-driven learning with scientific knowledge, so that models of environmental processes are not only accurate but also trustworthy and useful for decision-making.

My **PhD in Soil Science and Geomorphology** at Tübingen developed a unified framework for soil erosion and flood assessment that combines deep learning with process-based modelling. I adapted **vision foundation models** such as the Segment Anything Model to map soil erosion and floods from aerial imagery, cutting the amount of labelled data needed by around 80%. I also built **hybrid models** that couple process-based erosion models with deep learning, and used deep learning to **reconstruct and forecast rainfall erosivity** over several decades. Before that, I trained in water engineering and worked extensively with **UAV photogrammetry, hyperspectral sensing and Google Earth Engine** for precision agriculture and watershed management.

<h2 class="section-heading">research themes</h2>

<div class="research-themes">
  <a class="theme-card" href="{{ '/projects/1_project/' | relative_url }}">
    <div class="theme-icon"><i class="fa-solid fa-layer-group"></i></div>
    <h3>Foundation models for environmental vision</h3>
    <p>Fine-tuning large vision models such as SAM to detect soil erosion, deposition and flooding from aerial and satellite imagery, with very little labelled data.</p>
    <span class="theme-link">Erosion-SAM &middot; Flood mapping <i class="fa-solid fa-arrow-right"></i></span>
  </a>
  <a class="theme-card" href="{{ '/projects/2_project/' | relative_url }}">
    <div class="theme-icon"><i class="fa-solid fa-earth-europe"></i></div>
    <h3>Hybrid physics&ndash;ML Earth system modelling</h3>
    <p>Combining process-based models such as WaTEM/SEDEM with deep learning, and reconstructing and forecasting long-term rainfall erosivity with spatiotemporal networks.</p>
    <span class="theme-link">Soil erosion &middot; Rainfall erosivity <i class="fa-solid fa-arrow-right"></i></span>
  </a>
  <a class="theme-card" href="{{ '/projects/5_project/' | relative_url }}">
    <div class="theme-icon"><i class="fa-solid fa-satellite"></i></div>
    <h3>Remote &amp; proximal sensing</h3>
    <p>UAV hyperspectral and RGB imagery together with Sentinel-2 and Landsat data and machine learning, for soil moisture, soil properties and land suitability.</p>
    <span class="theme-link">Soil moisture &middot; Land suitability <i class="fa-solid fa-arrow-right"></i></span>
  </a>
</div>

<div class="toolbox">
  <span class="toolbox-label">Toolbox</span>
  <span class="tool">Python</span>
  <span class="tool">PyTorch</span>
  <span class="tool">TensorFlow / Keras</span>
  <span class="tool">Segment Anything</span>
  <span class="tool">U-Net / ConvLSTM</span>
  <span class="tool">Google Earth Engine</span>
  <span class="tool">ArcGIS Pro / QGIS</span>
  <span class="tool">ENVI / SNAP</span>
  <span class="tool">UAV photogrammetry</span>
</div>
