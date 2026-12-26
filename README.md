# manojkumarlakkala.me

My portfolio. Vite, React 19 and TypeScript, deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

```bash
npm install
npm run dev       # local server
npm run build     # type check and build to dist/
npm run preview   # serve the build on :4173
```

## Where things are

| Path | What it holds |
|---|---|
| `src/data/content.ts` | Names, links, figures and one-line descriptions |
| `src/App.tsx` | Page sections and their longer copy |
| `src/components/RangeGrid.tsx` | Fields by month, from `FIELDS` in `content.ts` |
| `src/components/ContextField.tsx` | The Lattice demo: 1,338 lines of real source, folded |
| `src/components/SpindleRun.tsx` | Spindle's eight agents, step by step |
| `src/components/SieveDemo.tsx` | Sieve's masking and entropy check, ported from Rust |
| `src/components/VaultBytes.tsx` | Doppio's 72 byte vault account |
| `src/components/GuardianRecovery.tsx` | Fort's two of three key recovery |
| `src/components/LuckCurve.tsx` | Two trading results against a no-edge curve |
| `src/components/SkimView.tsx` | The one-screen version, at `/?view=skim` |
| `src/data/latticeLines.json` | Generated from `lt skeleton` output (Lattice 0.3.1) |

Fonts are Geist, Geist Mono and Geist Pixel, self-hosted under the SIL Open Font License (`src/assets/fonts/OFL.txt`).
