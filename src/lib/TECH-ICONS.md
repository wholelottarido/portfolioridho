# Tech Stack icons

`tech-icons.ts` holds SVG paths copied from [Simple Icons](https://simpleicons.org) 16.41.0
(`npm pack simple-icons@16.41.0`, generated on 14 Dec 2026). Simple Icons is released under CC0-1.0;
only the 27 icons the Tech Stack grid uses are included, so no package is added to the app.

The marks are trademarks of their owners and are shown only to name technologies listed in the CV
(nominative use). Per-icon notes from the Simple Icons data:

- Git logo by Jason Long, licensed under CC BY 3.0 (https://git-scm.com/downloads/logos).
- JavaScript logo: MIT.
- Brand guidelines linked by Simple Icons apply to the others (for example TypeScript, Python,
  Next.js, Tailwind CSS, Flutter, Figma, Node.js, PostgreSQL, MySQL, Proxmox, Ubuntu, GitHub,
  WhatsApp, Meta, YOLO/Ultralytics, OpenCV). Marks are shown unmodified apart from colour
  (grey at rest, brand colour on hover).

To add an icon, copy the `hex` for its slug from `simple-icons/data/simple-icons.json` and the `d`
attribute of `icons/<slug>.svg` into `tech-icons.ts`, then map the CV item to it in
`src/components/sections/SkillsSection.tsx`.
