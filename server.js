// A tiny web server for the portal. It needs no packages, only Node.js.
// Run it with:  node server.js   (or: npm start)
// Then open http://localhost:3000

const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const ROOT = path.join(__dirname, "public");     // the website files live in the public folder

// Tells the browser what kind of file it is receiving
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

function send(res, status, body, type = "text/plain; charset=utf-8") {
  res.writeHead(status, { "Content-Type": type });
  res.end(body);
}

http.createServer((req, res) => {
  let urlPath;
  try {
    urlPath = decodeURIComponent(req.url.split("?")[0]);
  } catch (error) {
    return send(res, 400, "Bad request");
  }

  const file = path.join(ROOT, urlPath === "/" ? "index.html" : urlPath);

  // Safety: never serve anything outside the public folder
  if (file !== ROOT && !file.startsWith(ROOT + path.sep)) return send(res, 403, "Forbidden");

  fs.readFile(file, (error, data) => {
    if (error) return send(res, 404, "Page not found");
    send(res, 200, data, TYPES[path.extname(file).toLowerCase()] || "application/octet-stream");
  });
}).listen(PORT, () => {
  console.log(`Launchpad is running at http://localhost:${PORT}`);
  console.log("Press Ctrl + C to stop.");
});
