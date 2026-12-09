# Hadi Shokati: personal academic website

Source code for **[hadi1994shokati.github.io](https://hadi1994shokati.github.io/)**, the website of Hadi Shokati, Postdoctoral Researcher in the Department of Computer Science at the University of Tübingen, working on machine learning for Earth system modelling.

## Where things live

| What                        | File                                            |
| --------------------------- | ----------------------------------------------- |
| Homepage bio and profile    | `_pages/about.md`                               |
| News items on the homepage  | `_news/*.md` (one file per item)                |
| Publications                | `_bibliography/papers.bib`                      |
| Publication thumbnails      | `assets/img/publication_preview/`               |
| Projects                    | `_projects/*.md`                                |
| CV page                     | `assets/json/resume.json`                       |
| CV PDF                      | `assets/pdf/CV_Hadi_Shokati.pdf`                |
| Social links                | `_data/socials.yml`                             |
| GitHub repositories shown   | `_data/repositories.yml`                        |
| Site settings               | `_config.yml`                                   |
| Custom styles and colours   | `_sass/_custom.scss`, `_sass/_variables.scss`   |

### Adding a news item

Create a file in `_news/`, for example `_news/2027-01-paper.md`:

```markdown
---
layout: post
date: 2027-01-15 09:00:00+0100
inline: true
related_posts: false
---

:page_facing_up: New paper in **Journal Name**. [[Paper]](https://doi.org/...)
```

The homepage shows the most recent items. Name files `YYYY-MM-...` so they sort chronologically.

### Featuring a paper on the homepage

Set `selected={true}` on the entry in `_bibliography/papers.bib`. Optional fields: `preview={image.png}`, `code={https://github.com/...}`, `pdf={file.pdf}`, `html={https://...}`.

## Local preview

```bash
docker compose pull
docker compose up
# then open http://localhost:8080
```

The site is deployed automatically to GitHub Pages by the `deploy-site` GitHub Action on every push to `main`.

## Credits

Built with the [al-folio](https://github.com/alshedivat/al-folio) Jekyll theme (MIT License).
