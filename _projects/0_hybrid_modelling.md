---
layout: page
title: Differentiable Hybrid Modelling and Scientific Machine Learning for Earth System Processes
description: Integrating process-based Earth system models with machine learning to better represent terrestrial carbon and water dynamics.
img: assets/img/hybrid-modelling.png
importance: 0
category: Hybrid modelling & scientific machine learning
related_publications: false
---

<div class="project-facts">
  <span class="label">Period</span><span>2026 &ndash; present &middot; <span class="status-badge">Ongoing</span></span>
  <span class="label">Context</span><span>Postdoctoral research in the <a href="https://uni-tuebingen.de/en/fakultaeten/mathematisch-naturwissenschaftliche-fakultaet/fachbereiche/informatik/lehrstuehle/distributed-intelligence/" target="_blank" rel="noopener noreferrer">Distributed Intelligence / Autonomous Learning Group</a> (Prof. Georg Martius), University of Tübingen, within the EU Horizon Europe project <a href="https://cordis.europa.eu/project/id/101137682" target="_blank" rel="noopener noreferrer">AI4PEX</a></span>
  <span class="label">Question</span><span>How can machine learning be built into process-based Earth system models so that they learn from observations while remaining physically consistent and interpretable?</span>
  <span class="label">Methods</span><span>Differentiable hybrid modelling, neural networks, symbolic regression, equation learning (EQL)</span>
  <span class="label">Framework</span><span><a href="https://github.com/LandEcosystems/Sindbad.jl" target="_blank" rel="noopener noreferrer">SINDBAD</a> (Strategies to INtegrate Data and BiogeochemicAl moDels)</span>
  <span class="label">Outputs</span><span>Work in progress; publications will be listed here as they appear</span>
</div>

Earth system models are central to climate projections, but many of the processes they describe, such as how vegetation responds to drought and heat or how ecosystems "remember" past conditions, are represented with simplified, partly empirical equations. Purely data-driven models can learn these relationships from the growing volume of Earth observations, but they do not guarantee physical consistency and are hard to interpret.

**Differentiable hybrid modelling** combines the two. Known physics, such as mass balance and model structure, stays explicit. The parts of a model that are poorly understood are learned from data. Because the whole model is differentiable, its process-based and learned components can be trained jointly against observations.

<div class="row justify-content-center">
    <div class="col-sm-8 mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/hybrid-modelling.png" title="Differentiable hybrid modelling" alt="Schematic: a process-based model and learned components are coupled, their predictions are compared with Earth observations, and gradients of the loss update the learned components" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    The general idea: a process-based model and learned components are coupled and trained together against observations. This is a conceptual schematic, not project results.
</div>

### Research focus

- **Terrestrial carbon and water dynamics:** improving how land-surface processes are represented in the process-based modelling framework SINDBAD.
- **Vegetation responses to environmental stress:** learning how ecosystems react to drought, heat and other stressors from observational data.
- **Ecosystem memory effects:** representing how past conditions influence the current state and functioning of ecosystems.
- **Interpretable learned components:** using symbolic regression and equation learning (EQL) to turn learned relationships into compact, human-readable equations that can be checked against process understanding.

### Context

This work is part of **AI4PEX** (_Artificial Intelligence and Machine Learning for Enhanced Representation of Processes and Extremes in Earth System Models_), a Horizon Europe research project (grant agreement 101137682, 2024&ndash;2028). AI4PEX is coordinated by the Max Planck Society, and the University of Tübingen is one of its partners. The project aims to reduce uncertainty in Earth system models by combining Earth observations with machine learning to improve the representation of key processes.

The project builds directly on my PhD research, where I combined [process-based erosion models with deep learning]({{ '/projects/2_project/' | relative_url }}) and adapted [vision foundation models]({{ '/projects/1_project/' | relative_url }}) to environmental data. It extends that approach from soil erosion to the carbon and water cycles of terrestrial ecosystems.
