---
layout: about
title: about
permalink: /
subtitle: Postdoctoral Researcher &middot; Machine Learning &amp; Earth System Modelling &middot; <a href="https://uni-tuebingen.de/en/" target="_blank" rel="noopener noreferrer">University of Tübingen</a>

profile:
  align: right
  image: profile.jpg
  image_circular: false # crops the image to make it circular
  more_info: >
    <p>Distributed Intelligence / Autonomous Learning Group</p>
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

I am a **Postdoctoral Researcher** in the <a href="https://uni-tuebingen.de/en/fakultaeten/mathematisch-naturwissenschaftliche-fakultaet/fachbereiche/informatik/lehrstuehle/distributed-intelligence/" target="_blank" rel="noopener noreferrer">Distributed Intelligence / Autonomous Learning Group</a> of Prof. Georg Martius, **Department of Computer Science**, <a href="https://uni-tuebingen.de/en/" target="_blank" rel="noopener noreferrer">University of Tübingen</a>. My research sits at the intersection of **machine learning, Earth system modelling, environmental science and geospatial analysis**. I develop methods that combine process knowledge with learning from data, so that models of environmental systems are accurate, physically consistent and interpretable.

In my current work within the EU Horizon Europe project <a href="https://cordis.europa.eu/project/id/101137682" target="_blank" rel="noopener noreferrer">AI4PEX</a>, I integrate process-based Earth system models with machine learning through **differentiable hybrid modelling**, **neural networks**, **symbolic regression** and **equation learning (EQL)**. Using the <a href="https://github.com/LandEcosystems/Sindbad.jl" target="_blank" rel="noopener noreferrer">SINDBAD</a> modelling framework, I work on how models represent **terrestrial carbon and water dynamics**, **vegetation responses to environmental stress** and **ecosystem memory effects**.

I received my **PhD** from the University of Tübingen in July 2026. My thesis developed a framework for soil erosion and flood assessment that combines **deep learning with process-based modelling**. I adapted **vision foundation models** such as the Segment Anything Model to map soil erosion and floods from aerial imagery with little labelled data, coupled process-based erosion models with deep learning, and used deep learning to reconstruct historical **rainfall erosivity**. Before that, I trained in water engineering and worked extensively with **UAV photogrammetry, hyperspectral sensing and Google Earth Engine** for precision agriculture and watershed management.

<h2 class="section-heading">research themes</h2>

<div class="research-themes">
  <a class="theme-card" href="{{ '/projects/0_hybrid_modelling/' | relative_url }}">
    <div class="theme-icon"><i class="fa-solid fa-diagram-project"></i></div>
    <h3>Hybrid modelling &amp; scientific ML</h3>
    <p>Differentiable hybrid models that embed neural networks, symbolic regression and equation learning in process-based Earth system models of carbon and water dynamics.</p>
    <span class="theme-link">AI4PEX &middot; SINDBAD <i class="fa-solid fa-arrow-right"></i></span>
  </a>
  <a class="theme-card" href="{{ '/projects/1_project/' | relative_url }}">
    <div class="theme-icon"><i class="fa-solid fa-layer-group"></i></div>
    <h3>Foundation models for environmental vision</h3>
    <p>Fine-tuning large vision models such as SAM to detect soil erosion, deposition and flooding from aerial imagery with little labelled data.</p>
    <span class="theme-link">Erosion-SAM &middot; Flood mapping <i class="fa-solid fa-arrow-right"></i></span>
  </a>
  <a class="theme-card" href="{{ '/projects/2_project/' | relative_url }}">
    <div class="theme-icon"><i class="fa-solid fa-earth-europe"></i></div>
    <h3>Process-based &amp; data-driven erosion modelling</h3>
    <p>Testing erosion models such as WaTEM/SEDEM across scales, coupling them with deep learning, and reconstructing long-term rainfall erosivity.</p>
    <span class="theme-link">Soil erosion &middot; Rainfall erosivity <i class="fa-solid fa-arrow-right"></i></span>
  </a>
  <a class="theme-card" href="{{ '/projects/5_project/' | relative_url }}">
    <div class="theme-icon"><i class="fa-solid fa-satellite"></i></div>
    <h3>Remote sensing &amp; geospatial ML</h3>
    <p>UAV hyperspectral and RGB imagery, Sentinel-2 and Landsat data and machine learning for soil moisture, soil properties, land suitability and water resources.</p>
    <span class="theme-link">Soil moisture &middot; Land &amp; water <i class="fa-solid fa-arrow-right"></i></span>
  </a>
</div>

<div class="toolbox">
  <span class="toolbox-label">Toolbox</span>
  <span class="tool">Python</span>
  <span class="tool">PyTorch</span>
  <span class="tool">TensorFlow / Keras</span>
  <span class="tool">Hybrid modelling (SINDBAD)</span>
  <span class="tool">Symbolic regression / EQL</span>
  <span class="tool">Segment Anything</span>
  <span class="tool">U-Net / CNNs</span>
  <span class="tool">Google Earth Engine</span>
  <span class="tool">ArcGIS Pro / QGIS</span>
  <span class="tool">ENVI / SNAP</span>
  <span class="tool">UAV photogrammetry</span>
</div>
