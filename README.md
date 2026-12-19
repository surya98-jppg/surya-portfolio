# Surya Prakash Reddy — Portfolio

A React, TypeScript, and Vite portfolio foundation styled with Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

## Available scripts

- `npm run dev` starts the local Vite development server.
- `npm run build` type-checks the project and creates a production build.
- `npm run preview` serves the production build locally.
- `npm run lint` runs Oxlint.

## Project structure

```text
src/
  assets/          Local images and icons
  components/
    layout/        Shared page layout components
    projects/      Project-specific components
    sections/      Portfolio page sections
    ui/            Reusable interface components
  data/            Typed portfolio content
  pages/           Page-level composition
  types/           Shared TypeScript interfaces
```

Tailwind CSS v4 is integrated through the Vite plugin. Theme colors and font
tokens are defined in `src/index.css`. The current portfolio is a single page,
so section anchors are used instead of adding a routing dependency.
