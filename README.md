# WithSimon

Personal CV/Portfolio website for Simon Tadeu - Senior Product Manager

## About This Project

This is a professional portfolio and CV site showcasing:

- **Professional Profile**: Overview of my experience as a Senior Product Manager (home page)
- **Projects**: Case studies in **My Work** — each product has its own detail page built from markdown
- **About**: Personal background and story (timeline/career journey to come)
- **My Thoughts**: Articles and reflections (content coming soon)
- **Get In Touch**: Contact form and links (Netlify form, CV download, email)

## Purpose

This site serves as a central hub to:
- Showcase my product management expertise and accomplishments
- Share insights from projects I've been involved in
- Connect with potential employers, collaborators, and the product community
- Tell my professional story in a more dynamic and engaging way than a traditional CV

---

## Shared header & footer

Nav and footer are in **partials/header.html** and **partials/footer.html**. After editing either:

```bash
node build.js
```

This injects them into all main HTML pages. You can run it before commit/deploy or add it to your deploy step.

---

## Product Case Studies System

### Simple Structure

Just add markdown files to the `data/products/` folder.

### Adding a New Product

**1. Create a markdown file in \****`data/products/`**

Example: `data/products/my-awesome-product.md`

```markdown
---
title: My Awesome Product
slug: my-awesome-product
description: A brief one-line description of the product
thumbnail: assets/img/products/my-awesome-product.jpg
category: Product Management
date: 2024-12-15
tags: [Strategy, UX, Analytics]
---

# My Awesome Product

Write your full case study here. Use **## headings** for the main sections; they are rendered as styled cards on the product page. Common section names (which get matching icons) include **Context**, **Problem**, **Solution**, **Execution**, **Results**, **Takeaways**.

## Context

Background and setup.

## Problem

What problem were you solving?

## Solution

How did you approach it?

## Results

What impact did you make?
```

**2. Add the filename to \****`data/products-list.json`**

```json
[
  "bond-heart.md",
  "ecommerce-platform.md",
  "my-awesome-product.md"
]
```

**3. Add a thumbnail image (optional)**

Place at: `assets/img/products/my-awesome-product.jpg`

The system will automatically:
- Display your product on the My Work page
- Create a detail page at `product.html?slug=my-awesome-product`
- Parse and format your markdown content

### Frontmatter Fields

- `title`: Product name
- `slug`: URL-friendly ID (used in the URL)
- `description`: One-line summary shown on cards
- `thumbnail`: Path to image (optional, can use external URL)
- `category`: Category badge (e.g., "Product Management")
- `date`: Date in YYYY-MM-DD or ISO format (e.g. `2023-03-01` or `2023-03-01T00:00:00.000Z`)
- `tags`: Array of tags like `[Tag1, Tag2, Tag3]`

### Markdown Support

- Headers: `#`, `##`, `###`
- Bold: `**text**`
- Italic: `*text*`
- Links: `[text](url)`
- Lists: `- item` or `1. item`
- Blockquotes: `> quote`
- Code blocks: ` ```code``` `
- Horizontal rules: `---`

### File Structure

```
data/
  products/
    bond-heart.md
    ecommerce-platform.md
    my-awesome-product.md
  products-list.json
assets/
  img/
    products/
      bond-heart.jpeg
      my-awesome-product.jpg
  js/
    products.js
```

### Local Development

Products are loaded via `fetch`, so you need a local web server (opening HTML files directly won’t load them):

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/` (home) or `http://localhost:8000/my-work.html` (projects).

---

## Get In Touch

The **Get In Touch** page (`hire-me.html`) posts the contact form to [Formspree](https://formspree.io) without leaving the page. It also links to the CV (`assets/files/CV.pdf`).

The published address is still **hello@withsimon.com**. Leave that `mailto` link and the visible address as they are until a replacement inbox is confirmed and working.

## Deployment

The site is static HTML, CSS, and JavaScript. Vercel serves the repository root. There is no production build. `node build.js` only refreshes the shared header and footer after you edit `partials/`, and the pages already include that markup.

`vercel.json` sets the framework to Other, turns on clean URLs, and leaves trailing slashes off. `/my-work` is served from `my-work.html`, and a request for `/my-work.html` redirects to `/my-work`. Query strings on project pages, such as `product.html?slug=bond-heart`, are preserved. Asset, markdown, and PDF paths stay relative to the site root, which is what the project pages need when the address has no trailing slash.

Do not change the live DNS for `withsimon.me`, and do not disconnect the current Netlify site, until the Vercel deployment and the contact form have both been checked.

### Put it on Vercel

1. Import this repository into a Vercel project on the Hobby plan.
2. Confirm the project uses the settings from `vercel.json`: Framework Preset **Other**, no install command, and no build command. The output is the repository root.
3. Deploy and test the `*.vercel.app` URL. Check Home, Projects, a project page, My Thoughts, About, Get In Touch, the CV download, and the menu on a phone-width window.
4. Add the production domain `withsimon.me` in Vercel only when you are ready to switch. Point DNS after that test, not before.

### Contact form

The form posts to `https://formspree.io/f/xeakpjdz`. That address is the `action` on the form in `hire-me.html`. The page submits it with `fetch` and asks for JSON, so the visitor stays on Get In Touch.

1. In Formspree, set the notification inbox. Keep the form fields named `name`, `email`, `subject`, and `message`. Formspree uses `email` as the Reply-To address and `subject` as the email subject.
2. Submit the form once from the Vercel URL. Confirm the message arrives, that Reply in your mail client addresses the visitor, and that the page stays on Get In Touch with a confirmation. The first submission can also be the step Formspree uses to activate the form.
3. Optional: in Formspree, restrict submissions to the Vercel hostname while testing, then add `withsimon.me` when DNS moves.

There is no Netlify config left in this repository. The contact form no longer uses `data-netlify`, `netlify-honeypot`, or a `form-name` field.

### Address to replace later

`hello@withsimon.com` is still published on Get In Touch. Do not put a new address on the site until that inbox is confirmed.

---

## Post-MVP Scope

- **Design revamp**: Rework the visual identity for something more unique and distinctive
- **Carousel images on project pages**: Add image carousels to product detail pages for richer case studies
- **My Thoughts articles**: Build out the articles/blog section with actual content