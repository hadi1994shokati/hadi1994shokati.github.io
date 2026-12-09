---
layout: page
title: Water Resources & Rainwater Harvesting
description: Drone surveys, simulation and optimisation for water supply in water-scarce regions, plus satellite precipitation evaluation.
img: assets/img/water-resources.jpg
importance: 7
category: Remote sensing & geospatial machine learning
related_publications: true
---

<div class="project-facts">
  <span class="label">Period</span><span>2017 &ndash; 2023 &middot; <span class="status-badge">Published</span></span>
  <span class="label">Question</span><span>How can rainfall be used more effectively in water-scarce regions, and how reliable are satellite precipitation products where rain gauges are sparse?</span>
  <span class="label">Methods</span><span>Daily water-balance simulation (MATLAB), genetic-algorithm optimisation, economic analysis, UAV photogrammetry and GIS, Google Earth Engine</span>
  <span class="label">Data</span><span>Up to 42 years of daily precipitation, 761 UAV images, ERA5, GPM, CHIRPS, TRMM and PERSIANN-CDR products, rain-gauge networks</span>
  <span class="label">Outputs</span><span>Papers in <a href="https://doi.org/10.1007/s40808-019-00662-3" target="_blank" rel="noopener noreferrer">Modeling Earth Systems and Environment</a>, <a href="https://doi.org/10.22059/jdesert.2023.93548" target="_blank" rel="noopener noreferrer">Desert</a> and several national journals and conferences</span>
</div>

My work on water resources began during my MSc in Water Engineering at Tarbiat Modares University. It is the origin of my interest in UAVs, remote sensing and data-driven environmental modelling.

### Rainwater harvesting: from climate zones to drone-designed systems

- **Across Iran's climates:** simulating rooftop systems in Rasht, Sari, Tabriz and Yazd showed that a 10 m³ tank on a 100 m² roof can meet a four-person household's non-potable demand on 67% of days in humid Rasht, but on only about 1% in arid Yazd. Overflow behaviour also varies strongly with climate.
- **Designed with drone imagery:** from **761 UAV images** (DJI Phantom 3) we built a digital elevation model of a university campus, delineated runoff paths in GIS and sized **four storage tanks** for street runoff with a **genetic algorithm**.
- **Optimisation and economics:** tank volumes for real buildings and for households in Ardabil were optimised with genetic algorithms and evaluated with net present value and benefit&ndash;cost analysis. In Ardabil, optimally sized tanks could save 17&ndash;32% of annual household water use.
- **Urban runoff:** system simulations for Karaj and Ahvaz quantified how much urban runoff rooftop harvesting can capture.

### Evaluating satellite precipitation with Google Earth Engine

We evaluated five satellite and reanalysis precipitation products against eight rain-gauge networks over **Utah, USA** (2009&ndash;2019) in Google Earth Engine. **CHIRPS** performed best (R² = 0.63), followed by ERA5 (0.60), GPM (0.53), TRMM (0.52) and PERSIANN-CDR (0.32). Accuracy was closely linked to spatial resolution.

### Other water studies

- Estimating **landscape evapotranspiration** with the WUCOLS, PF and IPOS methods. WUCOLS came closest to actual irrigation records.
- Identifying **submarine freshwater springs** in the Persian Gulf by combining remote-sensing layers with field measurements (Soil Conservation and Watershed Management Research Institute, 2022).

{% cite shokati2020rainwater shokati2021drone shokati2021reliability shokati2022ardabil shokati2019urbanrunoff shokati2023precipitation sojoodi2022evapotranspiration %}
