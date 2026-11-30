# Hazimi Muhammad · Portfolio and Résumé

Personal portfolio website and résumé, built with [Astro](https://astro.build). All content lives in typed data files, so the website, project case studies and printable résumé always stay in sync.

## Structure

```text
src/data/
  profile.ts       Name, headline, summary, contact, skills, education, certifications, awards
  experience.ts    Employment history
  projects.ts      Projects and case studies (onResume controls the résumé "Selected projects")
src/pages/
  index.astro              Home page: projects, skills, experience, certifications
  projects/[slug].astro    One case-study page per project
  resume.astro             Printable, ATS-friendly résumé
resume/
  cover-letter-template.md
scripts/
  resume-pdf.sh    Builds a private PDF résumé
```

## Commands

| Command              | What it does                                                             |
| -------------------- | ------------------------------------------------------------------------ |
| `npm install`        | Install dependencies                                                     |
| `npm run dev`        | Local preview at http://localhost:4321                                   |
| `npm run build`      | Type-check and build the static site into `dist/`                        |
| `npm run resume:pdf` | Create `private/Hazimi-Muhammad-Resume.pdf`, including your phone number |

The public website hides your phone number (`showPhone: false` in `profile.ts`). The PDF script adds it only to the private PDF. The `private/` folder is git-ignored, so the PDF is never committed.

## Publishing on GitHub Pages

1. Create a GitHub repository. Name it `<username>.github.io` to get `https://<username>.github.io`, or use any name for `https://<username>.github.io/<repo-name>`.
2. Push this repository to the `main` branch.
3. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.

The workflow in `.github/workflows/deploy.yml` builds and deploys automatically on every push to `main`.

## Before publishing: remaining TODOs

Search the code for `TODO` to find each one.

- [ ] Add your LinkedIn and GitHub URLs in `src/data/profile.ts`.
- [ ] Confirm the Hong Leong Bank and BCA Indonesia work belongs to Silverlake. Your previous résumé listed it under Pos Malaysia (`src/data/experience.ts`).
- [ ] Confirm the Gelombang Digital end date (`src/data/experience.ts`).
- [ ] Add the employer and year for the Admin and Agent Web Portals (`src/data/projects.ts`).
- [ ] Publish a sanitised copy of the Parcel SLA project in its own public repository and link it. Remove the AWS account ID, API URL, API key ID and resource names first.
- [ ] Update the AWS certification status, date and verification link after you pass the exam.

## Confidentiality rules

Employer and client projects are described at a high level only. Do not add their source code, internal URLs, screenshots, customer data, environment files, signing keys or infrastructure configuration to this repository.
