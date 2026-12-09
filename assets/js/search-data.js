// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-projects",
          title: "Projects",
          description: "Research at the interface of machine learning and Earth system science, with the current postdoctoral project first.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "Journal articles and conference contributions, newest first.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Academic positions, education, skills and activities.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "news-presented-automated-high-resolution-detection-of-soil-erosion-and-deposition-features-with-a-fine-tuned-sam-at-egu-general-assembly-2025-in-vienna-abstract",
          title: 'Presented automated high-resolution detection of soil erosion and deposition features with a fine-tuned...',
          description: "",
          section: "News",},{id: "news-erosion-sam-a-fine-tuned-segment-anything-model-for-semantic-segmentation-of-soil-erosion-by-water-is-published-in-catena-paper-code",
          title: 'Erosion-SAM, a fine-tuned Segment Anything Model for semantic segmentation of soil erosion by...',
          description: "",
          section: "News",},{id: "news-our-comparison-of-uav-hyperspectral-and-satellite-multispectral-data-for-soil-moisture-estimation-is-published-in-water-paper",
          title: 'Our comparison of UAV hyperspectral and satellite multispectral data for soil moisture estimation...',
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
          section: "News",},{id: "news-rapid-flood-mapping-from-aerial-imagery-with-a-fine-tuned-segment-anything-model-and-a-resnet-backboned-u-net-is-published-in-hydrology-and-earth-system-sciences-paper-code",
          title: 'Rapid flood mapping from aerial imagery with a fine-tuned Segment Anything Model and...',
          description: "",
          section: "News",},{id: "news-new-co-authored-paper-in-catena-soil-ph-and-latitude-as-major-predictors-of-c-n-p-stoichiometry-in-germany-paper",
          title: 'New co-authored paper in CATENA: soil pH and latitude as major predictors of...',
          description: "",
          section: "News",},{id: "news-our-glue-based-assessment-of-watem-sedem-for-simulating-soil-erosion-transport-and-deposition-is-published-in-soil-paper",
          title: 'Our GLUE-based assessment of WaTEM/SEDEM for simulating soil erosion, transport and deposition is...',
          description: "",
          section: "News",},{id: "news-presented-long-term-trends-in-rainfall-erosivity-derived-from-a-deep-learning-reconstruction-framework-at-egu-general-assembly-2026-in-vienna-abstract",
          title: 'Presented Long-term trends in rainfall erosivity derived from a deep learning reconstruction framework...',
          description: "",
          section: "News",},{id: "news-i-successfully-defended-my-phd-at-the-university-of-tübingen-my-thesis-is-titled-a-unified-framework-for-advancing-soil-erosion-and-flood-assessment-through-deep-learning-and-process-based-modeling",
          title: 'I successfully defended my PhD at the University of Tübingen. My thesis is...',
          description: "",
          section: "News",},{id: "news-i-am-now-a-postdoctoral-researcher-in-the-distributed-intelligence-autonomous-learning-group-of-prof-georg-martius-at-the-university-of-tübingen-within-the-eu-project-ai4pex-i-work-on-differentiable-hybrid-modelling-of-terrestrial-carbon-and-water-dynamics",
          title: 'I am now a Postdoctoral Researcher in the Distributed Intelligence / Autonomous Learning...',
          description: "",
          section: "News",},{id: "projects-foundation-models-for-mapping-soil-erosion-and-floods",
          title: 'Foundation Models for Mapping Soil Erosion and Floods',
          description: "Adapting the Segment Anything Model, a general-purpose vision foundation model, so that it maps erosion features and flooded areas in aerial imagery from only a few hundred labelled examples.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/foundation-models/";
            },},{id: "projects-geospatial-machine-learning-for-land-and-water-resources",
          title: 'Geospatial Machine Learning for Land and Water Resources',
          description: "Collaborative studies that turn field samples, satellite imagery and climate records into maps and decisions about soils, crops, wildfire and water supply.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/geospatial-ml/";
            },},{id: "projects-differentiable-hybrid-modelling-and-scientific-machine-learning-for-earth-system-processes",
          title: 'Differentiable Hybrid Modelling and Scientific Machine Learning for Earth System Processes',
          description: "Integrating process-based Earth system models with machine learning, so that models of the terrestrial carbon and water cycles can learn from observations while staying physically consistent and interpretable.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/hybrid-modelling/";
            },},{id: "projects-machine-learning-for-rainfall-erosivity-modelling",
          title: 'Machine Learning for Rainfall Erosivity Modelling',
          description: "A deep-learning framework that reconstructs annual rainfall erosivity for Germany back to 1930, a period for which high-resolution precipitation records do not exist.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/rainfall-erosivity/";
            },},{id: "projects-process-based-soil-erosion-modelling-across-scales",
          title: 'Process-Based Soil Erosion Modelling Across Scales',
          description: "Testing how far a process-based erosion model can be trusted, from small monitored watersheds to whole catchments, and adding deep learning where the process model falls short.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/soil-erosion/";
            },},{id: "projects-soil-moisture-from-drone-to-satellite",
          title: 'Soil Moisture from Drone to Satellite',
          description: "Field campaigns with a drone-borne spectrometer, synchronised with satellite overpasses, to measure how much fine-scale sensing and machine learning improve soil moisture mapping.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/soil-moisture/";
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
