# AutomateX website

Bilingual (Arabic and English) website for AutomateX, an AI automation, website and training service based in Zuwara, Libya.

**Live site:** [mohamedalezabi.github.io/automatexly.github.io](https://mohamedalezabi.github.io/automatexly.github.io/)

## What's in it

- Portfolio of real projects, services, process and an about section, in Arabic (right to left) and English
- Dark and light themes
- Courses, lesson and resources pages (sample content, not linked from the site yet)
- Admin page with Supabase sign-in and a role check
- Automatic deployment to GitHub Pages

## Built with

React, TypeScript, Vite, Tailwind CSS, Framer Motion, Supabase

## Run it locally

```bash
npm ci
cp .env.example .env.local   # add your Supabase URL and anon key
npm run dev
```

`npm run build` type-checks the code and writes the site to `dist/`.

## Database

Run `supabase/schema.sql` in the Supabase SQL Editor for a new project. If you applied an older version, run `supabase/fix-profile-permissions.sql` once.

## Author

Mohamed Alezabi · [GitHub](https://github.com/MohamedAlezabi) · [LinkedIn](https://www.linkedin.com/in/mohamedalezabi/)
