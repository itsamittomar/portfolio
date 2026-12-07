# Portfolio

Personal portfolio site. React, Vite and Tailwind CSS.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
npm run preview  # serve the production build
```

All content (bio, jobs, skills, projects, links) lives in `src/data.ts`.
The resume served by the site is `public/Amit_Singh_Tomar_Resume.pdf`.

`dist/` is a plain static site with relative asset paths, so it can be deployed
to Vercel, Netlify, Cloudflare Pages or GitHub Pages as is.
