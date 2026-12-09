// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "Peer-reviewed journal articles and conference contributions, newest first.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "Research at the intersection of machine learning, Earth system modelling, environmental science and geospatial analysis. Click a card for the question, methods, data and outputs.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "The PDF icon on the right downloads the full CV.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "Teaching and student supervision.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-repositories",
          title: "repositories",
          description: "Open-source code accompanying my research on deep learning for soil erosion and flood segmentation.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "news-presented-automated-high-resolution-detection-of-soil-erosion-and-deposition-features-with-a-fine-tuned-sam-at-egu-general-assembly-2025-in-vienna-abstract",
          title: 'Presented automated high-resolution detection of soil erosion and deposition features with a fine-tuned...',
          description: "",
          section: "News",},{id: "news-page-facing-up-erosion-sam-a-fine-tuned-segment-anything-model-for-semantic-segmentation-of-soil-erosion-by-water-is-published-in-catena-paper-code",
          title: ':page_facing_up: Erosion-SAM, a fine-tuned Segment Anything Model for semantic segmentation of soil erosion...',
          description: "",
          section: "News",},{id: "news-page-facing-up-our-comparison-of-uav-hyperspectral-and-satellite-multispectral-data-for-soil-moisture-estimation-is-published-in-water-paper",
          title: ':page_facing_up: Our comparison of UAV hyperspectral and satellite multispectral data for soil moisture...',
          description: "",
          section: "News",},{id: "news-attended-deeplearn-2025-the-12th-international-school-on-deep-learning-in-portugal",
          title: 'Attended DeepLearn 2025, the 12th International School on Deep Learning, in Portugal.',
          description: "",
          section: "News",},{id: "news-presented-our-work-on-fine-tuning-the-segment-anything-model-for-automated-flood-detection-at-the-annual-meeting-of-the-german-soil-science-society-dbg-2025-in-tübingen",
          title: 'Presented our work on fine-tuning the Segment Anything Model for automated flood detection...',
          description: "",
          section: "News",},{id: "news-attended-the-ellis-summer-school-ai-for-earth-and-climate-sciences-in-jena-germany",
          title: 'Attended the ELLIS Summer School: AI for Earth and Climate Sciences in Jena,...',
          description: "",
          section: "News",},{id: "news-ocean-rapid-flood-mapping-from-aerial-imagery-with-a-fine-tuned-segment-anything-model-and-a-resnet-backboned-u-net-is-published-in-hydrology-and-earth-system-sciences-paper-code",
          title: ':ocean: Rapid flood mapping from aerial imagery with a fine-tuned Segment Anything Model...',
          description: "",
          section: "News",},{id: "news-page-facing-up-new-co-authored-paper-in-catena-soil-ph-and-latitude-as-major-predictors-of-c-n-p-stoichiometry-in-germany-paper",
          title: ':page_facing_up: New co-authored paper in CATENA: soil pH and latitude as major predictors...',
          description: "",
          section: "News",},{id: "news-page-facing-up-our-glue-based-assessment-of-watem-sedem-for-simulating-soil-erosion-transport-and-deposition-is-published-in-soil-paper",
          title: ':page_facing_up: Our GLUE-based assessment of WaTEM/SEDEM for simulating soil erosion, transport and deposition...',
          description: "",
          section: "News",},{id: "news-presented-long-term-trends-in-rainfall-erosivity-derived-from-a-deep-learning-reconstruction-framework-at-egu-general-assembly-2026-in-vienna-abstract",
          title: 'Presented Long-term trends in rainfall erosivity derived from a deep learning reconstruction framework...',
          description: "",
          section: "News",},{id: "news-mortar-board-i-successfully-defended-my-phd-at-the-university-of-tübingen-my-thesis-is-titled-a-unified-framework-for-advancing-soil-erosion-and-flood-assessment-through-deep-learning-and-process-based-modeling",
          title: ':mortar_board: I successfully defended my PhD at the University of Tübingen. My thesis...',
          description: "",
          section: "News",},{id: "news-rocket-i-am-now-a-postdoctoral-researcher-in-the-distributed-intelligence-autonomous-learning-group-of-prof-georg-martius-at-the-university-of-tübingen-within-the-eu-project-ai4pex-i-work-on-differentiable-hybrid-modelling-of-terrestrial-carbon-and-water-dynamics",
          title: ':rocket: I am now a Postdoctoral Researcher in the Distributed Intelligence / Autonomous...',
          description: "",
          section: "News",},{id: "projects-differentiable-hybrid-modelling-and-scientific-machine-learning-for-earth-system-processes",
          title: 'Differentiable Hybrid Modelling and Scientific Machine Learning for Earth System Processes',
          description: "Integrating process-based Earth system models with machine learning to better represent terrestrial carbon and water dynamics.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/0_hybrid_modelling/";
            },},{id: "projects-erosion-sam",
          title: 'Erosion-SAM',
          description: "Fine-tuning the Segment Anything Model to map soil erosion and deposition from aerial imagery.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-soil-erosion-modelling",
          title: 'Soil Erosion Modelling',
          description: "Testing process-based erosion models across scales and coupling them with deep learning.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-rainfall-erosivity-reconstruction",
          title: 'Rainfall Erosivity Reconstruction',
          description: "Deep learning to reconstruct historical rainfall erosivity across Germany at 1 km resolution, back to 1930.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-rapid-flood-mapping",
          title: 'Rapid Flood Mapping',
          description: "Fine-tuned SAM versus ResNet-backboned U-Nets for segmenting flooded areas in aerial imagery.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-soil-moisture-from-uavs-amp-satellites",
          title: 'Soil Moisture from UAVs &amp;amp; Satellites',
          description: "UAV hyperspectral, UAV RGB and Sentinel-2/Landsat data with machine learning for high-resolution soil moisture.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-land-soil-amp-hazard-mapping",
          title: 'Land, Soil &amp;amp; Hazard Mapping',
          description: "Machine learning and digital soil mapping for land suitability, soil properties and forest-fire susceptibility.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-water-resources-amp-rainwater-harvesting",
          title: 'Water Resources &amp;amp; Rainwater Harvesting',
          description: "Drone surveys, simulation and optimisation for water supply in water-scarce regions, plus satellite precipitation evaluation.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%68%61%64%69.%73%68%6F%6B%61%74%69@%75%6E%69-%74%75%65%62%69%6E%67%65%6E.%64%65", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/hadi1994shokati", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=thqzx8QAAAAJ", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/hadi-shokati-7071821a7", "_blank");
        },
      },{
        id: 'social-researchgate',
        title: 'ResearchGate',
        section: 'Socials',
        handler: () => {
          window.open("https://www.researchgate.net/profile/Hadi-Shokati/", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0003-2833-032X", "_blank");
        },
      },{
        id: 'social-work',
        title: 'Work',
        section: 'Socials',
        handler: () => {
          window.open("https://uni-tuebingen.de/fakultaeten/mathematisch-naturwissenschaftliche-fakultaet/fachbereiche/informatik/lehrstuehle/distributed-intelligence/team/dr-hadi-shokati/", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
