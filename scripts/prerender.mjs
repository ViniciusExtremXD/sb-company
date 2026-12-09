// Injeta o app renderizado no servidor e o JSON-LD em dist/index.html, para que buscadores
// (e a primeira pintura) recebam a página completa sem precisar rodar JavaScript.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const htmlPath = path.join(root, "dist", "index.html");
const serverEntry = path.join(root, "dist-server", "entry-server.js");

const { render, structuredData } = await import(pathToFileURL(serverEntry).href);

const appHtml = render();
const jsonLd = structuredData()
  .map((data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`)
  .join("\n    ");

let html = fs.readFileSync(htmlPath, "utf8");
if (!html.includes('<div id="root"></div>')) throw new Error("root placeholder not found in dist/index.html");
html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
html = html.replace("<!--structured-data-->", jsonLd);

// CSS embutido no HTML (~10 kB com gzip): a primeira pintura não espera mais uma ida ao servidor, o que pesa
// no 4G do celular. Página única, então não se perde cache entre páginas. As URLs das fontes no CSS já são
// absolutas (com o base do build).
const cssLink = html.match(/<link rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/);
if (!cssLink) throw new Error("folha de estilo não encontrada em dist/index.html");
const cssFile = path.join(root, "dist", cssLink[1].replace(/^.*\/assets\//, "assets/"));
const css = fs.readFileSync(cssFile, "utf8").replace(/<\/style/gi, "<\\/style");
html = html.replace(cssLink[0], () => `<style>${css}</style>`);

fs.writeFileSync(htmlPath, html);

fs.rmSync(path.join(root, "dist-server"), { recursive: true, force: true });
console.log(`prerender: ${(appHtml.length / 1024).toFixed(1)} kB de HTML injetados`);
