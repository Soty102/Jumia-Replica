const http = require("http");
const fs = require("fs");
const path = require("path");

const port = 3000;

const server = http.createServer((req, res) => {
  // Determine the file path
  // If the request is for root '/', serve index.html
  let filePath = path.join(__dirname, req.url === "/" ? "index.html" : req.url);

  // Get the file extension
  const ext = path.extname(filePath).toLowerCase();

  // Default content type
  let contentType = "text/html";

  // Map extensions to MIME types
  const mimeTypes = {
    ".html": "text/html",
    ".js": "text/javascript",
    ".css": "text/css",
    ".json": "application/json",
    ".png": "image/png",
    ".jpg": "image/jpg",
    ".gif": "image/gif",
    ".svg": "image/svg+xml",
    ".avif": "image/avif",
    ".webp": "image/webp",
    ".wav": "audio/wav",
    ".mp4": "video/mp4",
    ".woff": "application/font-woff",
    ".ttf": "application/font-ttf",
    ".eot": "application/vnd.ms-fontobject",
    ".otf": "application/font-otf",
    ".ico": "image/x-icon",
  };

  if (mimeTypes[ext]) {
    contentType = mimeTypes[ext];
  }

  // Read the file from the disk
  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === "ENOENT") {
        // File not found (404)
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end(
          "<h1>404 - Not Found</h1><p>The file you requested does not exist.</p>",
          "utf-8",
        );
      } else {
        // Server error (500)
        res.writeHead(500);
        res.end(`Server Error: ${err.code}`);
      }
    } else {
      // Success (200)
      res.writeHead(200, { "Content-Type": contentType });
      res.end(content, "utf-8");
    }
  });
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}/`);
  console.log("Press Ctrl+C to stop the server");
});
