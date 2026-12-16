import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve("out");
const appDir = path.join(outDir, "casa-de-vidro");
const legacyDir = path.join(outDir, "casa-de-vidro-interactive");
const canonicalPath = "/casa-de-vidro/";
const canonicalUrl = `https://www.encantohomes.in${canonicalPath}`;
const redirectMarker = "<!-- casa-de-vidro-redirect -->";

function redirectHtml(target) {
  return `${redirectMarker}
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Casa de Vidro</title>
    <link rel="canonical" href="${canonicalUrl}" />
    <meta name="robots" content="noindex" />
    <meta http-equiv="refresh" content="0; url=${target}" />
    <script>location.replace(${JSON.stringify(target)} + location.search + location.hash);</script>
  </head>
  <body>
    <p>Redirecting to <a href="${target}">${target}</a>...</p>
  </body>
</html>
`;
}

function isRedirect(filePath) {
  return fs.readFileSync(filePath, "utf8").startsWith(redirectMarker);
}

function writeRedirect(dir, target) {
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), redirectHtml(target));
}

fs.mkdirSync(appDir, { recursive: true });

for (const entry of fs.readdirSync(outDir)) {
  const source = path.join(outDir, entry);

  if (entry === "casa-de-vidro" || entry === "casa-de-vidro-interactive" || entry === "CNAME" || entry === ".nojekyll") {
    continue;
  }

  if ((entry === "index.html" || entry === "404.html") && isRedirect(source)) {
    continue;
  }

  fs.renameSync(source, path.join(appDir, entry));
}

if (!fs.existsSync(path.join(appDir, "index.html"))) {
  throw new Error(`post-export: expected app at ${path.join(appDir, "index.html")}`);
}

writeRedirect(outDir, canonicalPath);
writeRedirect(legacyDir, canonicalPath);
fs.writeFileSync(path.join(outDir, "404.html"), redirectHtml(canonicalPath));
fs.writeFileSync(path.join(outDir, "CNAME"), "www.encantohomes.in\n");
fs.writeFileSync(path.join(outDir, ".nojekyll"), "");

console.log("post-export: moved app to /casa-de-vidro and added redirects, CNAME, and .nojekyll");
