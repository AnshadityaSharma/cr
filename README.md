# Clash Royale Quiz

Interactive personality quiz themed around Clash Royale cards.

## Overview

This project provides a small React + Vite app that asks a sequence of questions and matches users to a Clash Royale card based on their answers. It includes an animated background, reveal animations, and compatibility matching between cards.

## Features

- Responsive React app (Vite)
- Animated card reveal and background
- Compatibility results with Best/Worst matches
- Rarity-based styling and theme (red / blue / purple)

## Local setup

Prerequisites: Node.js >= 18, npm, and a GitHub account for pushing the repo.

1. Install dependencies

```bash
npm install
```

2. Run dev server

```bash
npm run dev
```

3. Build for production

```bash
npm run build
```

## Project structure

- `src/` — React source files
- `src/data/quizData.json` — questions and card data
- `src/pages` — main pages (Landing, Quiz, Result)
- `src/components` — reusable UI components
- `public/` — static assets (place images in `public/image` to match JSON paths)

## Notes

- If card images are blank, ensure image files are placed in `public/image/` and the JSON `image` fields point to `/image/<filename>.png`.
- The result page uses theme variables in `src/styles/globals.css`. Modify colors there to change the palette.

## GitHub push

This repository can be pushed to `https://github.com/AnshadityaSharma/cr.git`.

---

If you want, I can also open a PR, add CI, or create a GitHub Pages deployment.
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
