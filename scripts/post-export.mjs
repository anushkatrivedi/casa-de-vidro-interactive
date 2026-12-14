import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve("out");
const appDir = path.join(outDir, "casa-de-vidro");
const canonicalPath = "/casa-de-vidro/";

function redirectHtml(target) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Casa de Vidro</title>
    <link rel="canonical" href="${target}" />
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

function writeRedirect(dir, target) {
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), redirectHtml(target));
}

fs.mkdirSync(appDir, { recursive: true });

for (const entry of fs.readdirSync(outDir)) {
  if (entry === "casa-de-vidro" || entry === "casa-de-vidro-interactive" || entry === "CNAME") continue;
  fs.renameSync(path.join(outDir, entry), path.join(appDir, entry));
}

writeRedirect(outDir, canonicalPath);
writeRedirect(path.join(outDir, "casa-de-vidro-interactive"), canonicalPath);
fs.writeFileSync(path.join(outDir, "CNAME"), "encantohomes.in\n");

console.log("post-export: moved app to /casa-de-vidro and added redirects/CNAME");
