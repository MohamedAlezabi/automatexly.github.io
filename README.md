# AutomateX website

Personal and freelance website of Mohamed Alezabi (AutomateX): websites, chatbots and AI training, from Zuwara, Libya. Arabic and English.

**Live site:** [mohamedalezabi.github.io/automatexly.github.io](https://mohamedalezabi.github.io/automatexly.github.io/)

## What's in it

- Home page with Mohamed's photo, real projects (Tussna, Solan Travel, Almustashar chatbot, AI courses), services, about and contact, in Arabic (right to left) and English
- All home page text lives in `src/content.ts`, so wording can be changed without touching the layout
- Light theme by default (soft white and calm purple), with a dark theme toggle
- Courses, lesson and resources pages (sample content, kept in the code but not reachable on the live site)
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

Mohamed Alezabi · [GitHub](https://github.com/MohamedAlezabi) · [LinkedIn](https://www.linkedin.com/in/malezabi/)
