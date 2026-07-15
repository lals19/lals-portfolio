# Lals — Personal Portfolio

A premium, animated portfolio for **Bisrat Tibebu**, built with Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Editing content

All personal content (name, bio, skills, projects, experience, etc.) lives in one place:

```
lib/data.ts
```

Edit that file to update copy without touching any component.

## GitHub projects

`lib/github.ts` fetches public repos for the `lals19` GitHub account at build/request time and merges star counts into the project cards in `components/Projects.tsx`. No token is required for public repos, but if you hit GitHub's rate limit, add a personal access token:

1. Create `.env.local`
2. Add `GITHUB_TOKEN=your_token_here`
3. Update the `fetch` call in `lib/github.ts` to include `Authorization: Bearer ${process.env.GITHUB_TOKEN}` in headers.

## Contact form

The form in `components/Contact.tsx` posts to `app/api/contact/route.ts`, which currently validates the submission but does not send an email — no email provider is wired up yet. To make it fully functional, pick one:

- **Resend** (recommended, simplest): `npm install resend`, then send from the API route using your API key.
- **EmailJS**: send directly from the client, no server code needed.
- **Nodemailer + SMTP**: send via your own mail server or a provider like Gmail/SendGrid.

The `TODO` comment in `app/api/contact/route.ts` marks exactly where to add this.

## Resume

Replace `public/resume.pdf` with your actual CV — the "Download CV" button in the hero links there.

## Deployment

Deploy for free on [Vercel](https://vercel.com/new) — connect the GitHub repo and it builds automatically. No environment variables are required unless you add the GitHub token or an email provider.

## Tech stack

- Next.js 15 (App Router, Server Components)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
