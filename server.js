// Serves the static page on Railway (or anywhere with Node): no dependencies.
const http = require("http"), fs = require("fs"), path = require("path");
const root = __dirname, port = process.env.PORT || 3000;
const types = { ".html": "text/html; charset=utf-8", ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".ico": "image/x-icon" };
http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (p.endsWith("/")) p += "index.html";
  const file = path.join(root, path.normalize(p).replace(/^(\.\.[\/\\])+/, ""));
  if (!file.startsWith(root + path.sep) || /server\.js$|package\.json$|\/\.git/.test(file)) { res.writeHead(404); return res.end("Not found"); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404, { "Content-Type": "text/plain" }); return res.end("Not found"); }
    res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream", "Cache-Control": p.startsWith("/img/") ? "public, max-age=86400" : "no-cache" });
    res.end(data);
  });
}).listen(port, () => console.log("Serving on " + port));
