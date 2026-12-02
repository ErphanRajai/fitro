import { createServer } from "node:http";

const previewOrigin = "https://fitro-homepage-preview-m6q4.surge.sh";
const upstream = "http://127.0.0.1:4321/api/coaches";
const maxBodyBytes = 2048;
const maxActive = 6;
let active = 0;

const server = createServer(async (request, response) => {
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("Vary", "Origin");
  response.setHeader("X-Content-Type-Options", "nosniff");

  if (request.url !== "/api/coaches") {
    response.writeHead(404).end();
    return;
  }
  if (request.headers.origin !== previewOrigin) {
    response.writeHead(403).end();
    return;
  }

  response.setHeader("Access-Control-Allow-Origin", previewOrigin);
  if (request.method === "OPTIONS") {
    response.writeHead(204, {
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    }).end();
    return;
  }
  if (request.method !== "POST") {
    response.writeHead(405, { Allow: "POST, OPTIONS" }).end();
    return;
  }
  if (request.headers["content-type"]?.split(";")[0] !== "application/x-www-form-urlencoded") {
    response.writeHead(415).end();
    return;
  }
  if (active >= maxActive) {
    response.writeHead(429).end();
    return;
  }

  active++;
  try {
    const chunks = [];
    let size = 0;
    for await (const chunk of request) {
      size += chunk.length;
      if (size > maxBodyBytes) {
        response.writeHead(413).end();
        return;
      }
      chunks.push(chunk);
    }
    const result = await fetch(upstream, {
      method: "POST",
      body: new URLSearchParams(Buffer.concat(chunks).toString("utf8")),
      redirect: "error",
      signal: AbortSignal.timeout(8500),
    });
    const payload = await result.json();
    response.writeHead(result.status, { "Content-Type": "application/json; charset=utf-8" }).end(JSON.stringify(payload));
  } catch {
    if (!response.headersSent) response.writeHead(502).end();
  } finally {
    active--;
  }
});

server.requestTimeout = 10000;
server.listen(4323, "127.0.0.1", () => console.log("Fitro Coaches preview relay listening on 127.0.0.1:4323"));
