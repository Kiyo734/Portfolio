# Design System

## Palette
- Background: #0b0b0d (near-black)
- Primary accent: #8b0000 → #c81e1e (blood-red gradient, used sparingly)
- Text: #e8e6e3 (primary), #8a8a8a (secondary)
- Never use pure red (#ff0000) — too saturated, reads as "alert," not "atmosphere"

## Typography
- Headings: a clean geometric sans (e.g. Space Grotesk or Inter, semi-bold)
- Body: Inter or system-ui, regular weight
- No brush/ink/"anime" fonts — keep this typographically professional

## Motion & Background
- The website uses a single persistent interactive 3D starfield across all major sections (Hero, About, Projects, Skills, Contact, Footer).
- The starfield uses circular star particles with a subtle twinkling effect in a predominantly near-black environment.
- It includes depth layering (far, mid, near stars) and a small percentage of brighter twinkling stars, including rare crimson highlights.
- Extremely subtle, organic red and purple nebula haze adds atmospheric depth without cluttering the screen.
- It slowly and continuously revolves on its own for a deep space feel.
- Mouse movement adds a responsive but restrained parallax and depth shift on top of the autonomous rotation.
- For performance, it uses a single WebGL canvas, BufferGeometry, and custom ShaderMaterial, with a reduced particle count on smaller screens.
- If `prefers-reduced-motion: reduce` is active, the autonomous rotation is significantly slowed, twinkling is reduced, and mouse parallax is disabled.

## Cursor
- Custom cursor is a DOM element (not native CSS cursor), rotates with mouse
  velocity, brief red glow pulse on click
- Shape: simple three-point radial/ring mark — abstracted, original geometry,
  not a copy of any franchise's iris design
- Generate as SVG path data directly in code — do not source an external
  image file

## Explicitly avoid
- Character art, silhouettes, or official franchise iconography anywhere
- Clan symbols, chakra spirals, canon typography/logos