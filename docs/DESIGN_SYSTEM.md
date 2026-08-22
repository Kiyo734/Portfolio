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

## Motion
- Slow parallax on scroll (background moves ~30% of scroll speed)
- Particle field: sparse, drifting slowly (like ash/embers), never a spinning
  animated eye or obvious character silhouette
- Hover states: soft glow, no bounce/cartoon easing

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