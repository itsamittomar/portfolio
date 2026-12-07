# Portfolio

Personal portfolio site. React, Vite and Tailwind CSS.

Live at **https://itsamittomar.github.io/portfolio/**. Every push to `main` rebuilds and
redeploys it through GitHub Pages (`.github/workflows/deploy.yml`).

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
npm run preview  # serve the production build
```

All content (bio, jobs, skills, projects, links) lives in `src/data.ts`.
The resume served by the site is `public/Amit_Singh_Tomar_Resume.pdf`.

The button in the nav switches between the light and dark designs and remembers the
visitor's choice. `?theme=dark` in the URL opens the dark design directly. To add
another design, add it to `themes` in `src/theme.ts` and give it an
`html[data-theme='…']` colour block in `src/index.css`.

`dist/` is a plain static site with relative asset paths, so it can be deployed
to Vercel, Netlify, Cloudflare Pages or GitHub Pages as is.
