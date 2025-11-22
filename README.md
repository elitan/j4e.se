# j4e.se

Minimal personal website built with Next.js.

## Features

- **Home**: Simple intro and social links
- **Blog**: Markdown-based blog posts
- **Projects**: List of projects

## Tech Stack

- Next.js 15
- TypeScript
- Tailwind CSS
- Markdown (via gray-matter & next-mdx-remote)

## Development

```bash
npm install
npm run dev
```

Visit http://localhost:3000

## Build

```bash
npm run build
```

Static export in `/out` directory.

## Content

- Blog posts: Add `.md` files to `content/blog/`
- Projects: Edit array in `app/projects/page.tsx`
- Social links: Edit in `app/page.tsx`

## Frontmatter

```md
---
title: "Post Title"
date: "2025-01-15"
---

Your content here.
```
