# ScarDev Portfolio

Minecraft Server Developer & Discord Developer. React 18 + TypeScript + Vite,
Three.js / React Three Fiber, GSAP + ScrollTrigger, Lenis smooth scrolling.

## Run

```bash
npm install
npm run dev       # local dev server
npm run lint
npm run build     # type-check + production build into dist/
npm run preview
```

## Edit your content

Everything lives in `src/config/site.ts`:

- `DISCORD_URL`: the one constant every contact button uses (via `DiscordLink`).
- Copy, skills, services, principles.
- `PROJECTS`: add a `url` to a project and an "Open project" button appears in its dialog.
  The `tech` tags are a starting point drawn from your skill list. Edit them to match each project.
- `BRAND.availability`: text of the hero badge.

## Notes

- Original code, design and 3D scene. Nothing from the reference repository was copied
  (no models, textures, character, or components).
- Only plugins in the public `gsap` package are used (`ScrollTrigger`). No `gsap-trial`.
- The 3D scene is lazy-loaded, pauses when the hero is off screen, drops shadows,
  depth of field and bloom on mobile, and falls back to a CSS 3D block stack without WebGL.
- Fonts (Unbounded, Outfit, Pixelify Sans) load from Google Fonts in `index.html`.
