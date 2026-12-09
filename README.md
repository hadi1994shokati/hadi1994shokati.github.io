# Hadi Shokati: personal academic website

Source code for **[hadi1994shokati.github.io](https://hadi1994shokati.github.io/)**, the website of Hadi Shokati, Postdoctoral Researcher in the Department of Computer Science at the University of Tübingen, working on machine learning for Earth system modelling.

## Where things live

| What                              | File                                                      |
| --------------------------------- | --------------------------------------------------------- |
| Homepage text, interests, history | `_pages/about.md` (layout in `_layouts/about.liquid`)     |
| News items                        | `_news/*.md` (one file per item)                          |
| Publications                      | `_bibliography/papers.bib`                                |
| Projects                          | `_projects/*.md` (layout in `_layouts/project.liquid`)    |
| Project cover images              | `assets/img/projects/`                                    |
| CV page                           | `assets/json/resume.json` (layout in `_layouts/cv.liquid`) |
| CV PDF                            | `assets/pdf/CV_Hadi_Shokati.pdf`                          |
| Social links                      | `_data/socials.yml`                                       |
| Redirects from old addresses      | `_pages/redirects/`                                       |
| Site settings                     | `_config.yml`                                             |
| Design (colours, type, layout)    | `_sass/_custom.scss`, `_sass/_themes.scss`, `_sass/_variables.scss` |

### Adding a news item

Create a file in `_news/`, for example `_news/2027-01-paper.md`:

```markdown
---
layout: post
date: 2027-01-15 09:00:00+0100
inline: true
related_posts: false
---

New paper in **Journal Name**. [[Paper]](https://doi.org/...)
```

The homepage shows the three most recent items; the full list is at `/news/`. Name files `YYYY-MM-...` so they sort chronologically.

### Adding or editing a project

Each project is one Markdown file in `_projects/`. The front matter controls the card on the Projects page and the header of the project page:

```yaml
---
layout: project
title: Project title
description: One or two sentences shown on the card and under the title.
img: /assets/img/projects/cover.jpg # 16:10 cover image
importance: 2 # position on the Projects page (1 comes first)
featured: false # true gives the project the large card at the top
status: Published
period: 2023 – 2026
topics: [Topic one, Topic two]
facts:
  - label: Methods
    value: Short text, HTML links allowed
related_publications: true # lists the papers cited at the end of the file
---
```

To list papers under a project, end the file with `<div class="cite-keys">{% cite key1 key2 %}</div>`, using the keys from `papers.bib`.

### Keeping the CV consistent

The CV page is generated from `assets/json/resume.json`, and the download button serves `assets/pdf/CV_Hadi_Shokati.pdf`. When one changes, update the other.

## Local preview

```bash
docker compose pull
docker compose up
# then open http://localhost:8080
```

The site is deployed automatically to GitHub Pages by the `deploy-site` GitHub Action on every push to `main`.

## Credits

Built with the [al-folio](https://github.com/alshedivat/al-folio) Jekyll theme (MIT License).
