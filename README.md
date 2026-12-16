# Portfolio (apnar-react)

Portfolio site rebuilt in React with GSAP and Lenis smooth scrolling and Lottie animations. The original HTML pages are kept in legacy-html/.

## Stack

- React, TypeScript and Vite
- GSAP, Lenis (smooth scroll), lottie-web
- A small animation engine in src/animations/

## Structure

```
legacy-html/  Original pages and split_legacy.py (splits the export into components)
public/       Assets, Webflow scripts and Lottie JSON
src/          App, routes, layout components, hooks, animations
```

## Run it

```bash
npm install
npm run dev
npm run build
npm run preview
```
