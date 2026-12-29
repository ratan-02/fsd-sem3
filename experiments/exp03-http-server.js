// Exp 3: basic HTTP server with http.createServer()
// Run: node exp03-http-server.js, then open http://localhost:3000
import http from "http";

const PORT = 3000;

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.writeHead(200, {
      "Content-Type": "text/plain",
      "X-Course": "FSD Workshop-I",
    });
    res.end("Hello World");
    return;
  }

  res.writeHead(404, { "Content-Type": "text/plain" });
  res.end("Not Found");
});

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
