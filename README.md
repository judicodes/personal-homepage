# Personal Homepage

Personal website built with [Astro](https://astro.build), [Tailwind CSS v4](https://tailwindcss.com), and TypeScript. Deployed to Vercel.

## Stack

- **Framework:** Astro 5
- **Styles:** Tailwind CSS v4 (CSS-first, no `tailwind.config.js`)
- **Language:** TypeScript
- **Deployment:** Vercel

## Pages

| Route      | Description                       |
| ---------- | --------------------------------- |
| `/`        | Main page — Hero, About, Services |
| `/connect` | Standalone link-tree page         |
| `/imprint` | Legal imprint (§ 5 DDG)           |
| `/datenschutz` | Privacy policy                |

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Design

Dark only, no theme toggle. All colours live as Tailwind theme tokens in `src/styles/global.css`.

| Name          | Hex       | Token        | Use                         |
| ------------- | --------- | ------------ | --------------------------- |
| Ink           | `#0E0F11` | `surface`    | Page background             |
| Graphite      | `#131518` | `raised`     | Cards                       |
| Graphite Lift | `#15171A` | `hover`      | Row hover                   |
| Slate Line    | `#25272B` | `line`       | Borders and dividers        |
| Paper         | `#F1EFEA` | `fg`         | Text                        |
| Fog           | `#9A9DA3` | `fg-muted`   | Secondary text              |
| Rose          | `#F2A5BC` | `accent`     | Doodles, icons, hover, focus |

Type: Linea for the name in the hero only, Inter for everything else. Icons: [Tabler](https://tabler.io/icons) outline, via `src/components/Icon.astro`.

## License

MIT — see [LICENSE](LICENSE).
