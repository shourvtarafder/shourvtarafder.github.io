// Saves the fully rendered page into dist/index.html so search engines
// see all text without running JavaScript. Run after `vite build`.
import { createServer } from "node:http";
import { readFile, writeFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { chromium } from "playwright";

const dist = new URL("../dist/", import.meta.url).pathname;
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg", ".gif": "image/gif", ".mp4": "video/mp4", ".svg": "image/svg+xml", ".ico": "image/x-icon", ".xml": "application/xml", ".txt": "text/plain", ".pdf": "application/pdf" };

const server = createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const file = join(dist, path === "/" ? "index.html" : path);
  try {
    const body = await readFile(file);
    res.writeHead(200, { "content-type": types[extname(file)] || "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404); res.end();
  }
}).listen(4321);

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto("http://localhost:4321/", { waitUntil: "networkidle" });
await page.waitForSelector("#about h1");
const root = (await page.$eval("#root", (el) => el.innerHTML)).replaceAll("http://localhost:4321/", "./");
await browser.close();
server.close();

const html = await readFile(join(dist, "index.html"), "utf8");
await writeFile(join(dist, "index.html"), html.replace('<div id="root"></div>', `<div id="root">${root}</div>`));
console.log(`Prerendered ${Math.round(root.length / 1024)} KB of page content into dist/index.html`);
