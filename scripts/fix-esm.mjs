// tsc emits extensionless relative imports, which bundlers resolve but bare
// Node ESM does not. Append .js to every relative specifier in dist.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? walk(path) : path.endsWith(".js") ? [path] : [];
  });

let touched = 0;
for (const file of walk("dist")) {
  const code = readFileSync(file, "utf8");
  const fixed = code.replace(
    /(from\s+|import\()(["'])(\.[^"']*)\2/g,
    (match, prefix, quote, path) =>
      path.endsWith(".js") || path.endsWith(".css")
        ? match
        : `${prefix}${quote}${path}.js${quote}`,
  );
  if (fixed !== code) {
    writeFileSync(file, fixed);
    touched += 1;
  }
}
console.log(`fix-esm: rewrote imports in ${touched} file(s)`);
