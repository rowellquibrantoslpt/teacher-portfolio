# Rowell Mendoza Quibrantos — Teacher Portfolio

A Thailand-inspired teacher portfolio (HTML, CSS, JavaScript). No build step needed.

## Ano ang kailangan mong palitan (What to edit)

| File / Text | Palitan ng |
|---|---|
| `assets/img/portrait.svg` | Professional photo mo (e.g. `portrait.jpg`, then update `src` sa `index.html`) |
| `assets/img/gallery/photo-1.svg` … `photo-8.svg` | Actual classroom photos mo (update the `src` + captions) |
| `assets/img/line-qr.svg` | LINE QR code mo |
| `assets/docs/Rowell-Quibrantos-CV.pdf` | CV mo (PDF) |
| `assets/docs/lesson-plan-pe.pdf`, `lesson-plan-esl.pdf` | Sample lesson plans mo |
| Lahat ng `[nasa brackets]` sa `index.html` | Totoong details (university, years, schools, scores, testimonials) |
| `youremail@example.com`, `+63 900 000 0000`, `wa.me/639000000000`, `[your.line.id]` | Contact details mo |

Tip: Search `[` in `index.html` para makita lahat ng placeholders.

## Deploy sa GitHub Pages

1. Create a new public repo sa GitHub (e.g. `teacher-portfolio` or `yourusername.github.io`).
2. Upload lahat ng files sa folder na ito (keep the folder structure).
3. Repo **Settings → Pages → Source: Deploy from a branch → `main` / `(root)`** → Save.
4. After 1–2 minutes, live na sa `https://yourusername.github.io/teacher-portfolio/`.

Via command line:
```bash
git init
git add .
git commit -m "Teacher portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/teacher-portfolio.git
git push -u origin main
```
