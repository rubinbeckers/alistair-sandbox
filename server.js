// server.js: the dev server the review runs against.
// Minimal dev server for the story-review launcher to health-check.
import http from "node:http";

const port = Number(process.env.PORT || 3210);
const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "content-type": "text/plain" });
    res.end("ok");
    return;
  }
  res.writeHead(200, { "content-type": "text/html" });
  res.end("<!doctype html><title>sample-project</title><h1>sample-project</h1>");
});

server.listen(port, () => {
  console.log(`sample-project dev server on http://localhost:${port}`);
});
