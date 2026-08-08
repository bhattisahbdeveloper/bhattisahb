# Portfolio Personalization Guide

Almost all personal content is stored at the top of `app/page.tsx`.

## 1. Basic information

Open `app/page.tsx` and edit the `portfolio` object near the top:

- `name`: your full name
- `initials`: letters shown in the logo and hero card
- `title`: your role, such as Flutter Developer
- `shortIntro`: two-line introduction
- `aboutHeading`, `aboutLead`, `aboutDetails`: About section
- `email`, `github`, `linkedin`: contact and social links
- `location`, `focus`, `strength`: quick facts

## 2. Skills

In the same file, find `const skills = [` and replace each skill object.
The `level` value must be between 0 and 100.

## 3. Projects

Find `const projects = [` and edit:

- `title`
- `description`
- `tags`
- `link` — a GitHub or live-demo URL

Copy an existing project object to add another project. Delete an entire object
to remove one.

## 4. Education and experience

Find `const journey = [` and add your degree, experience, certificates, or goals.

## 5. Browser title and Google description

Open `app/layout.tsx` and edit `metadata.title` and `metadata.description`.

## 6. Profile photo

The current design uses initials and needs no image. To use a real photo later,
place it in `public/profile.jpg` and replace the initials block inside
`app/page.tsx` with a Next.js Image component.

## 7. Contact form

The form is visual only. Connect Supabase or another form service before expecting
messages to be delivered.

## 8. Vercel

Push the project to GitHub, import the repository in Vercel, keep the detected
Next.js settings, and select Deploy.
