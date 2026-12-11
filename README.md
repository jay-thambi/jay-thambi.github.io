# Sanjay Thambithurai — Portfolio

My personal portfolio site, with my projects, experience, resume and contact info.

**Live site:** https://jay-thambi.github.io

## Built with

- React
- TypeScript
- Vite
- TanStack Router
- Tailwind CSS
- GitHub Actions + GitHub Pages for deployment

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Project structure

```
src/
  components/   Header, footer and project rows
  lib/site.ts   All the content (projects, experience, skills)
  routes/       Pages: home, projects, resume, contact
  styles.css    Colours, fonts and custom styles
public/         Favicon and resume PDF
.github/        Deploy workflow
```

## Updating content

Everything shown on the site lives in `src/lib/site.ts`, so adding a project or a job only means editing that one file.

## Deployment

Every push to `main` builds the site and deploys it to GitHub Pages automatically.

## Contact

- LinkedIn: https://www.linkedin.com/in/sanjaythambithurai/
- Email: ssthambithurai@gmail.com