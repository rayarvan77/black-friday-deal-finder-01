// Friday Radar — the hand-in program for black-friday-deal-finder-01.
//
// The site lives in app/ next to this file: plain static files (HTML, CSS,
// ES modules, JSON-free deal data in deals.js) that any static server can
// serve with app/ at its root. The screenshots in screenshots/ are real
// renders of that site. This program copies both into the output directory
// and writes dossier.json with the vendored make.fun library, exactly as
// the kit's starter does. vendor/makefun-frontend.ts is the kit's copy,
// unchanged: the scorer rebuilds the dossier with its own copy and compares
// the bytes, so this file must not be edited.
//
// Node 22, standard library only, no build step. Outside the grader,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The whole site, as handed in.
mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });

// The screenshots, as taken: 3–4 real renders of the site in a browser,
// the first by name is the cover and one is at a phone's size.
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The dossier the judge reads: screenshots, first-load totals and source.
// The caps mirror the gate's own limits, so a build that passes here will
// not be refused for size downstream.
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
