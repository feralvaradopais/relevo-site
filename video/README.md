# Relevo Atlas — video

Remotion compositions in the Atlas language. Isolated from the website: its own
`package.json` and `node_modules`, never imported by the Next.js app. Geometry is
shared from `../lib/atlas` so figures match the page.

```bash
cd video && npm install
npm run studio        # live editor
npm run render -- AtlasRings-16x9 out/atlas-rings.mp4
```

Licensing: Remotion is free for individuals and companies of up to 3 people;
verify the current terms at remotion.dev/license before commercial use.
Fonts: Schibsted Grotesk + IBM Plex Mono (open source, OFL).
