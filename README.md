# SEMSEM — Beyond the Stars

A New Year gift for سمسم, developed by Ali Safaa Hussein.

[Open the experience](https://xcalis.github.io/semsem-beyond-the-stars/)

A TypeScript and Vite site with a Canvas 2D particle scene, SVG ornaments, locally hosted fonts and an original piano score. The clock takes its reference time from a same-origin HTTP Date header and tracks elapsed time using performance.now(). Midnight in Baghdad is 2026-12-31 21:00:00 UTC. An internet connection is required for the initial time check. This is a presentation gate on a public static site. Source files and bundled assets are public.

Browsers that block audible autoplay need a tap to start audio. Discoveries are saved locally when browser storage is available. Replay keeps the discoveries.

## Development

Use Node 24, npm ci and npm run dev. Run npm run build for type checking and production compilation, then npm run preview. Relative paths support GitHub project Pages. Pushes to main trigger the Pages workflow.

## Credits

Sky artwork created with OpenAI Image Generation. Instrumental generated with Sound. Amiri, Cinzel and Cormorant Garamond are bundled through Fontsource. Font licenses are included in public/.

The pencil opens a sketchbook with seven animated SVG studies, a freehand canvas, undo, five inks and PNG export. Artwork is drawn locally in the browser. No artwork is uploaded.

## The midnight edition

The original nine paragraphs remain in letter.ts. The twenty-page letter and finale are in story.ts. The discovery prompts, thirty stars and thirty-one daily letters live in notes.ts. January follows Baghdad calendar days. Previously released dates stay open, including after January. The January calendar is independent of the twenty discoveries.

The star map links to every discovery. The twenty badges unlock the finale, with progress kept locally per browser and origin. Replay preserves the collection. Drawings are exported by the visitor and not sent to a server.

The star field follows device orientation when sensor readings are provided. The planet opens a 360° view with drag, keyboard navigation, tilt controls and recentering. Permission-gated browsers may require a tap. All orientation processing runs on device.
