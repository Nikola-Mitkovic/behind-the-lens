# 24 Little Adventures Behind the Lens

A photography journal for Didika, with two invitations each month in 2027. The project runs as static HTML, CSS and JavaScript. All fonts, illustrations and interactions are local.

## Open the journal

Open `index.html` directly for a quick look. To test navigation and saved progress under the same conditions as a hosted site, run the following command from this directory.

```sh
python -m http.server 8000
```

Visit `http://localhost:8000/`. The first visit plays three handwritten greetings, each following a flash from the mounted camera unit. Later visits open the introduction with a resume button when a challenge has been viewed. Replay opening starts the sequence again. Progress belongs to this browser and origin.

## Explore

Swipe or use the arrows to turn a page. On desktop, use the arrow keys or drag from a parchment margin. Tap the page or press Escape to finish the ink reveal. Challenge pages have a fixed navigation footer. Scroll the letter inside the parchment when extra reading space is needed. The journal index opens every challenge at any time. The right arrow on the December 31 card opens the closing letter. System reduced-motion preferences remove animated motion and flashes.

## Deploy on GitHub Pages

1. Copy the **contents** of this folder into a repository so that `index.html` sits at the repository root.
2. Commit and push the files to the branch you want to publish.
3. In the repository’s **Settings → Pages**, choose **Deploy from a branch**, select that branch and **/(root)**, then save.
4. Open the URL reported by Pages. Relative paths support both repository sites and user sites.

## Add the illustrations

Place each finished image in `assets/artwork/`, then register it in `data/artwork.js`. Unconfigured pages use the parchment print. The [project guide](PROJECT_GUIDE.md) lists layout controls and gives a complete example.

## Font license

Allura Regular is distributed under the SIL Open Font License 1.1. The font and its copyright and license text are included in `assets/fonts/`.
