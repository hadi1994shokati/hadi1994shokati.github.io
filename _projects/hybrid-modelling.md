---
layout: project
title: Differentiable Hybrid Modelling and Scientific Machine Learning for Earth System Processes
description: Integrating process-based Earth system models with machine learning, so that models of the terrestrial carbon and water cycles can learn from observations while staying physically consistent and interpretable.
img: /assets/img/projects/hybrid-modelling.jpg
importance: 1
period: 2026 – present
topics:
  - Differentiable hybrid modelling
  - Scientific machine learning
  - Equation learning
  - Carbon and water cycles
facts:
  - label: Role
    value: Postdoctoral research in the <a href="https://uni-tuebingen.de/en/fakultaeten/mathematisch-naturwissenschaftliche-fakultaet/fachbereiche/informatik/lehrstuehle/distributed-intelligence/" target="_blank" rel="noopener noreferrer">Distributed Intelligence / Autonomous Learning Group</a> of Prof. Georg Martius, University of Tübingen
  - label: Funding
    value: EU Horizon Europe project <a href="https://cordis.europa.eu/project/id/101137682" target="_blank" rel="noopener noreferrer">AI4PEX</a> (grant agreement 101137682)
  - label: Methods
    value: Differentiable hybrid modelling, neural networks, symbolic regression, equation learning (EQL)
  - label: Modelling framework
    value: <a href="https://github.com/LandEcosystems/Sindbad.jl" target="_blank" rel="noopener noreferrer">SINDBAD</a>
related_publications: false
---

## Why hybrid models?

Earth system models are central to climate projections. Yet many of the processes they describe, such as how vegetation responds to drought and heat, are still represented by simplified and partly empirical equations. Purely data-driven models can learn these relationships from the growing archive of Earth observations, but they do not guarantee physical consistency and they are hard to interpret.

Differentiable hybrid modelling combines the two. Known physics, such as mass balance, stays explicit. The parts of a model that are poorly understood are learned from data. Because the whole model is differentiable, its process-based and learned components can be trained together against observations.

<div class="diagram">
<svg class="diagram-wide" viewBox="0 0 662 284" role="img" aria-label="Schematic of a differentiable hybrid model. Drivers enter a hybrid model made of a process-based model and learned components. Its predictions are compared with observations, and the gradients of the loss update the learned components.">
<defs>
<marker id="hm-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-head" d="M0 0 10 5 0 10z"/></marker>
<marker id="hm-arrow-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-head-accent" d="M0 0 10 5 0 10z"/></marker>
</defs>
<rect class="d-box" x="10" y="94" width="130" height="58" rx="3"/>
<text class="d-title" x="75" y="119" text-anchor="middle">Drivers</text>
<text class="d-text" x="75" y="138" text-anchor="middle">climate and land</text>
<path class="d-line" d="M140 123H172" marker-end="url(#hm-arrow)"/>
<rect class="d-box-accent" x="176" y="24" width="290" height="198" rx="3"/>
<text class="d-label" x="196" y="48">HYBRID MODEL</text>
<rect class="d-box" x="196" y="60" width="250" height="58" rx="3"/>
<text class="d-title" x="321" y="85" text-anchor="middle">Process-based model</text>
<text class="d-text" x="321" y="104" text-anchor="middle">known physics, mass balance</text>
<rect class="d-box" x="196" y="136" width="250" height="58" rx="3"/>
<text class="d-title" x="321" y="161" text-anchor="middle">Learned components</text>
<text class="d-text" x="321" y="180" text-anchor="middle">neural networks, learned equations</text>
<path class="d-line" d="M466 89H498" marker-end="url(#hm-arrow)"/>
<rect class="d-box" x="502" y="60" width="150" height="58" rx="3"/>
<text class="d-title" x="577" y="85" text-anchor="middle">Predictions</text>
<text class="d-text" x="577" y="104" text-anchor="middle">carbon and water fluxes</text>
<path class="d-line" d="M577 118V148" marker-end="url(#hm-arrow)"/>
<rect class="d-box" x="547" y="151" width="60" height="28" rx="3"/>
<text class="d-text" x="577" y="169.5" text-anchor="middle">loss</text>
<path class="d-line" d="M577 212V182" marker-end="url(#hm-arrow)"/>
<rect class="d-box" x="502" y="212" width="150" height="58" rx="3"/>
<text class="d-title" x="577" y="237" text-anchor="middle">Observations</text>
<text class="d-text" x="577" y="256" text-anchor="middle">Earth observation data</text>
<path class="d-line-accent" stroke-dasharray="5 4" d="M547 165H451" marker-end="url(#hm-arrow-accent)"/>
<text class="d-label" x="507" y="156" text-anchor="middle">gradients</text>
</svg>
<svg class="diagram-tall" viewBox="0 0 340 500" role="img" aria-label="Schematic of a differentiable hybrid model. Drivers enter a hybrid model made of a process-based model and learned components. Its predictions are compared with observations, and the gradients of the loss update the learned components.">
<defs>
<marker id="hm-arrow-t" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-head" d="M0 0 10 5 0 10z"/></marker>
<marker id="hm-arrow-accent-t" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-head-accent" d="M0 0 10 5 0 10z"/></marker>
</defs>
<rect class="d-box" x="77" y="8" width="170" height="54" rx="3"/>
<text class="d-title" x="162" y="31" text-anchor="middle">Drivers</text>
<text class="d-text" x="162" y="50" text-anchor="middle">climate and land</text>
<path class="d-line" d="M162 62V84" marker-end="url(#hm-arrow-t)"/>
<rect class="d-box-accent" x="30" y="88" width="264" height="190" rx="3"/>
<text class="d-label" x="48" y="112">HYBRID MODEL</text>
<rect class="d-box" x="48" y="124" width="228" height="58" rx="3"/>
<text class="d-title" x="162" y="149" text-anchor="middle">Process-based model</text>
<text class="d-text" x="162" y="168" text-anchor="middle">known physics, mass balance</text>
<rect class="d-box" x="48" y="200" width="228" height="58" rx="3"/>
<text class="d-title" x="162" y="225" text-anchor="middle">Learned components</text>
<text class="d-text" x="162" y="244" text-anchor="middle">neural networks, learned equations</text>
<path class="d-line" d="M162 278V300" marker-end="url(#hm-arrow-t)"/>
<rect class="d-box" x="77" y="304" width="170" height="54" rx="3"/>
<text class="d-title" x="162" y="327" text-anchor="middle">Predictions</text>
<text class="d-text" x="162" y="346" text-anchor="middle">carbon and water fluxes</text>
<path class="d-line" d="M162 358V378" marker-end="url(#hm-arrow-t)"/>
<rect class="d-box" x="132" y="381" width="60" height="28" rx="3"/>
<text class="d-text" x="162" y="399.5" text-anchor="middle">loss</text>
<path class="d-line" d="M162 436V412" marker-end="url(#hm-arrow-t)"/>
<rect class="d-box" x="77" y="436" width="170" height="54" rx="3"/>
<text class="d-title" x="162" y="459" text-anchor="middle">Observations</text>
<text class="d-text" x="162" y="478" text-anchor="middle">Earth observation data</text>
<path class="d-line-accent" stroke-dasharray="5 4" d="M192 395H318V229H281" marker-end="url(#hm-arrow-accent-t)"/>
<text class="d-label" x="255" y="387" text-anchor="middle">gradients</text>
</svg>
<p class="figure-caption">The general idea of a differentiable hybrid model. This is a conceptual sketch, not a project result.</p>
</div>

## Research focus

- **Terrestrial carbon and water dynamics.** Improving how land-surface processes are represented in the process-based modelling framework SINDBAD.
- **Vegetation under environmental stress.** Learning from observations how ecosystems react to drought, heat and other stressors.
- **Ecosystem memory.** Representing how past conditions shape the current state and functioning of ecosystems.
- **Interpretable learned components.** Using symbolic regression and equation learning to express learned relationships as compact equations that can be checked against process understanding.

## Context

The work is part of AI4PEX (_Artificial Intelligence and Machine Learning for Enhanced Representation of Processes and Extremes in Earth System Models_), a Horizon Europe project that runs from 2024 to 2028. It is coordinated by the Max Planck Society, and the University of Tübingen is one of the partners. AI4PEX aims to reduce the uncertainty of Earth system models by combining Earth observations with machine learning.

The project builds on my PhD research, in which I combined [process-based erosion models with deep learning]({{ '/projects/soil-erosion/' | relative_url }}) and adapted [vision foundation models]({{ '/projects/foundation-models/' | relative_url }}) to environmental data. It carries that approach from soil erosion to the carbon and water cycles of terrestrial ecosystems.

<p class="note">This project is in progress. Results and publications will be added here once they are published.</p>
