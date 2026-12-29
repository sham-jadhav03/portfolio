# Ghansham Jadhav — portfolio

[Public portfolio](https://portfolio.shamdev.workers.dev/) for a full-stack developer focused on backend systems and AI applications.

Built with React, TypeScript, Vite, CSS, GSAP and Three.js. The production build includes static HTML and hydrates in the browser. Fonts and illustrations are served locally.

## Develop

Use a Node.js version supported by Vite and Bun for the checked-in lockfile.

```sh
bun install --frozen-lockfile
bun run dev
```

## Check and deploy

```sh
bun run lint
bun run build
bun run preview
```

Deploy the contents of `dist/` to a static host. The build script renders the same React components into `dist/index.html` using `prerender.mjs`. GitHub Actions checks lint and the production build.

## Edit content

- The header, keyboard menu and Contact open the Google Drive preview set by `RESUME_URL` in `src/data/profile.ts`. For future updates, use **Manage versions** in Drive to keep the same link, then check the preview while signed out.
- The Experience download uses `RESUME_DOWNLOAD_URL` and works without Drive. Replace `public/Ghansham-Jadhav-Resume.pdf` when updating the résumé.
- Edit both experience entries in `src/pages/Experience.tsx`. Refresh `src/data/contributions.ts` from GitHub’s `is:pr author:sham-jadhav03` search while signed in as the author. Use the overall count, then add `is:merged` or `is:open` separately for each subtotal. Update the snapshot date and keep private project details out of the examples.
- Keep the LinkedIn address in `index.html` in sync with `src/data/profile.ts`.
- Edit the grid, summaries, case studies, source links and demos in `src/data/projects.ts`. The four illustrated covers share `public/projects.webp`. Projects without a cover use a compact row.
- The introduction and technology strip live in `src/pages/Home.tsx`. Skills are in `ToolKit.tsx`, and education, certification and leadership are in `About.tsx`.
- Update the production origin in `index.html`, `public/sitemap.xml` and `public/robots.txt` when changing domains.
- The computer illustration opens quick navigation. Press Ctrl/⌘ + K to open it, type to narrow the results, and press Enter to visit the first match. Escape closes the menu or an open project.
- Open a project title to read the case study. The previous and next buttons and the left and right arrow keys cycle through all projects in the same dialog.
- The theme follows the system preference on first visit. The theme control and optional hover sounds save preferences locally. Motion respects the visitor’s reduced-motion setting.

## Motion

- The **3D** and **Sketch** buttons below the computer switch the artwork throughout the page. The choice is stored locally. Visitors using Sketch, reduced motion or forced colors skip the Three.js download. The illustrations also work without WebGL 2.
- The computer, project covers and section icons are built from geometry and canvas textures in `src/lib/three/`. The shared renderer draws only visible models, up to 30 frames per second. Hover the computer to type, move the pointer across a cover to turn it, or scroll to change the viewing angle.
- The pixel waves in Home and Contact use a Three.js point grid with a custom shader in `src/lib/three/wave.ts`. Project covers use their visible position to assemble the folder, draw lines of code, rotate the globe and stack the servers. Scrolling back reverses the motion.
- The six keys in Technical skills link to the corresponding skill groups. With motion enabled, `src/lib/keypad.ts` updates the display and presses the key for the row at the center of the viewport. Hover or focus a key to preview a group. The same links work without JavaScript.
- Experience has a scroll-driven timeline. About highlights the opening sentence and milestones. The envelope at Contact follows the SVG path in `src/pages/Contact.tsx` as you scroll.
- Open the homepage without a fragment to see the intro. Click, scroll or press a key to skip, or use **Replay intro** in the footer. Links such as `/#work` bypass the intro.
- The pixel smile lives in `index.html`. The handoff to the computer uses the screen position measured in `src/lib/intro.ts` and the keyframes in `src/motion.css`. The segmented bar is decorative.
- `src/lib/matrix.ts` draws short bursts of falling code on the intro and computer screen. Hover over the computer or focus it with the keyboard to see the effect. On touchscreens it plays once as the computer comes into view.
- `src/lib/interactions.ts` uses [GSAP ScrambleText](https://gsap.com/docs/v3/Plugins/ScrambleTextPlugin/) for the navigation, availability and contact labels. Each animation runs on a decorative copy, keeping the original text available to screen readers.
- Hover over the name or touch it to lift the nearest letters. `src/lib/pointer.ts` calculates the effect from each letter’s distance to the pointer. The trailing ring fades over the name so the type stays clear. The pixel cursors live in `public/cursor-arrow.svg` and `public/cursor-hand.svg`.
- `src/lib/scroll.ts` uses [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) to move the name, tilt the project covers, highlight rows as you read, and draw the milestone lines and contact arrow. The browser handles scrolling and anchor links. When reduced motion is enabled on arrival, the intro and GSAP download are skipped.
- `src/lib/lettering.ts` uses [GSAP SplitText](https://gsap.com/docs/v3/Plugins/SplitText/) to animate the name, headings, biography and dialogs. The intro and hover effect share the same letters. The static HTML and reduced-motion view keep the name as plain text.
- `src/lib/techStrip.ts` runs the technology strip while it is visible. Drag to browse, hover to pause, or focus the strip with Tab and use the arrow keys. The pause button keeps the strip still after the pointer leaves. With reduced motion, the same list scrolls manually.
- The theme and project layout switches use [View Transitions](https://developer.mozilla.org/en-US/docs/Web/API/Document/startViewTransition) in supporting browsers and switch immediately elsewhere.

## Visual references

The original implementation takes layout inspiration from [Crouwel](https://www.framer.com/marketplace/templates/crouwel/) and the concise project summaries on [Brittany Chiang’s portfolio](https://brittanychiang.com/). [Geist](https://vercel.com/font) Sans and Mono come from Fontsource. Icons use Lucide and Simple Icons. See [artwork notes](ARTWORK.md) for the illustration prompts.

The intro draws on [Goodgrowth’s boot sequence](https://tympanus.net/codrops/2026/08/27/goodgrowth-boot-sequences-spinning-discs-and-the-art-of-the-portfolio/) and [Jonas Reymondin’s pixel animation](https://tympanus.net/codrops/2026/03/16/jonas-reymondins-portfolio-reclaiming-the-ui-eye-through-systems-code-and-pixel-motion/).

The [AWS mark](https://github.com/FortAwesome/Font-Awesome/blob/6.x/svgs/brands/aws.svg) comes from Font Awesome Free 6.7.2 by Fonticons, Inc., under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The original SVG is served locally and styled with a CSS mask.
