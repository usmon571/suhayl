// Serves the site on this computer only and keeps it in step with GitHub.
// Start: double-click start.cmd, or run `node server.js`.
const http = require("http"), fs = require("fs"), path = require("path"), { execFile } = require("child_process"), accounts = require("./auth-server.js");
const PORT = +process.env.PORT || 4180;
const PULL_EVERY = 5 * 60 * 1000;
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mp3": "audio/mpeg", ".m4a": "audio/mp4", ".wav": "audio/wav", ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon" };
const PRIVATE = new Set(["server.js", "auth-server.js", "check.js", "check-auth.js", "backup.js", "make-audio.py"]);

http.createServer((req, res) => {
  if (accounts(req, res)) return;
  const fail = code => { res.writeHead(code, { "Content-Type": "text/plain" }); res.end(String(code)); };
  if (req.method !== "GET" && req.method !== "HEAD") return fail(405);
  let name;
  try { name = decodeURIComponent(req.url.split("?")[0]).replace(/^\/+/, "") || "index.html"; } catch { return fail(400); }
  const file = path.resolve(__dirname, name), rel = path.relative(__dirname, file), type = TYPES[path.extname(file).toLowerCase()];
  // Only known file types inside this folder; never .git or other dot folders
  if (!type || rel.startsWith("..") || path.isAbsolute(rel) || rel.split(path.sep).some(p => p.startsWith(".")) || PRIVATE.has(rel.toLowerCase())) return fail(404);
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) return fail(404);
    const head = { "Content-Type": type, "Cache-Control": "no-cache", "X-Content-Type-Options": "nosniff", "X-Frame-Options": "SAMEORIGIN", "Accept-Ranges": "bytes" };
    // iPhones play audio only from a server that can send a part of the file
    const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || ""), part = m && (m[1] || m[2]);
    const start = part ? (m[1] ? +m[1] : Math.max(0, st.size - +m[2])) : 0, end = part && m[1] && m[2] ? Math.min(+m[2], st.size - 1) : st.size - 1;
    if (part && start > end) { res.writeHead(416, { "Content-Range": `bytes */${st.size}` }); return res.end(); }
    res.writeHead(part ? 206 : 200, { ...head, "Content-Length": end - start + 1, ...(part && { "Content-Range": `bytes ${start}-${end}/${st.size}` }) });
    if (req.method === "HEAD" || !st.size) return res.end();
    fs.createReadStream(file, { start, end }).on("error", () => res.destroy()).pipe(res);
  });
}).on("error", e => { console.error(e.code === "EADDRINUSE" ? `Port ${PORT} is busy: the site is probably already running.` : e.message); process.exit(1); })
  .listen(PORT, "127.0.0.1", () => console.log(`Suhayl: http://localhost:${PORT}`));

function pull() {
  execFile("git", ["pull", "--ff-only", "--quiet"], { cwd: __dirname, timeout: 60000, windowsHide: true, env: { ...process.env, GIT_TERMINAL_PROMPT: "0" } },
    err => { if (err) console.log("GitHub update skipped:", err.message.trim().split("\n").pop()); });
}
if (!process.env.NO_PULL && fs.existsSync(path.join(__dirname, ".git"))) { pull(); setInterval(pull, PULL_EVERY); }
