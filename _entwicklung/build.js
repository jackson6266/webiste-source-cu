import { build } from "esbuild";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.dirname(fileURLToPath(import.meta.url));
const target = path.join(root, "..", "assets");
await build({
  entryPoints: [path.join(root, "source", "motion.js")],
  bundle: true,
  loader: { ".webp": "dataurl" },
  target: "es2020",
  format: "iife",
  minify: true,
  legalComments: "linked",
  outfile: path.join(target, "motion.js"),
});
fs.copyFileSync(
  path.resolve(fileURLToPath(import.meta.resolve("three")), "..", "..", "LICENSE"),
  path.join(target, "three-LICENSE.txt"),
);
// Browsers restrict GPU texture uploads from file: URLs. This local-only bundle
// encodes the exact same assets so the unpacked website also runs offline.
const directory = path.join(root, "..", "images", "film");
const preview = {};
for (const file of fs.readdirSync(directory).filter((name) => name.endsWith(".webp"))) {
  const id = path.basename(file, ".webp");
  const depth = path.join(target, "mesh", id + ".bin");
  preview[id] = {
    image: "data:image/webp;base64," + fs.readFileSync(path.join(directory, file), "base64"),
    depth: fs.existsSync(depth) ? fs.readFileSync(depth, "base64") : null,
  };
}
fs.writeFileSync(
  path.join(root, "lokal.js"),
  "window.cuFilmLocal=" + JSON.stringify(preview) + ";\n",
);
