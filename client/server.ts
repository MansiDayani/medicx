// server.ts
import { createServer } from "http";
import { parse } from "url";
import next from "next";

const dev = process.env.NODE_ENV !== "production";
const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  createServer((req, res) => {
    const parsedUrl = parse(req.url!, true);
    const { pathname } = parsedUrl;

    // If the request is for /admin, redirect to port 3001
    if (pathname === "/admin") {
      res.writeHead(302, { Location: "http://localhost:3001" });
      res.end();
      return;
    }

    // Otherwise, handle the request normally
    handle(req, res, parsedUrl);
  }).listen(3000, (err?: Error) => {
    if (err) throw err;
    console.log("> Ready on http://localhost:3000");
  });
});
