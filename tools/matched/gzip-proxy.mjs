// One gzip reverse proxy in front of each origin so all three systems get identical
// text compression (as GitHub Pages, Netlify and ordinary WordPress hosts provide).
import http from "node:http"; import zlib from "node:zlib";
const MAP = { 9081: 8081, 9082: 8082, 9083: 8083 };
const TEXT = /^(text\/|application\/(javascript|x-javascript|json|xml|rss\+xml|atom\+xml|manifest\+json)|image\/svg\+xml)/;
for (const [front, back] of Object.entries(MAP)) {
  http.createServer((req, res) => {
    const up = http.request({ host: "127.0.0.1", port: back, path: req.url, method: req.method, headers: { ...req.headers, host: `127.0.0.1:${front}`, "accept-encoding": "identity" } }, (u) => {
      const h = { ...u.headers }; delete h["content-length"]; delete h["transfer-encoding"];
      const ct = h["content-type"] || ""; const ae = (req.headers["accept-encoding"] || "").includes("gzip");
      if (ae && TEXT.test(ct) && u.statusCode === 200) { h["content-encoding"] = "gzip"; h["vary"] = "Accept-Encoding"; res.writeHead(u.statusCode, h); u.pipe(zlib.createGzip({ level: 6 })).pipe(res); }
      else { res.writeHead(u.statusCode, h); u.pipe(res); }
    });
    up.on("error", (e) => { res.writeHead(502); res.end(String(e)); });
    req.pipe(up);
  }).listen(Number(front), "127.0.0.1", () => console.log(`gzip proxy :${front} -> :${back}`));
}
