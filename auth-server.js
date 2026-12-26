// Accounts: sign-up, sign-in (password, Google, Apple) and the learner's progress. Used by server.js; nothing to install.
// The data live outside the site folder, in %USERPROFILE%\suhayl-data: suhayl.db (accounts) and login.json (Google and Apple keys, see README).
// By hand: `node auth-server.js list`, `node auth-server.js reset <email>` (a new password for a learner who forgot the old one).
const fs = require("fs"), os = require("os"), path = require("path"), crypto = require("crypto"), { promisify } = require("util");
const DIR = process.env.SUHAYL_DATA || path.join(os.homedir(), "suhayl-data");
const MIN = 60000, DAY = 864e5, SESSION = 90 * DAY, MAX_PROGRESS = 1 << 20;

let db = null;
try {
  fs.mkdirSync(DIR, { recursive: true });
  db = new (require("node:sqlite").DatabaseSync)(path.join(DIR, "suhayl.db"));
  db.exec(`PRAGMA journal_mode = WAL; PRAGMA busy_timeout = 5000; PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, email TEXT UNIQUE, name TEXT NOT NULL, pass TEXT, verified INTEGER NOT NULL, created INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS identities (provider TEXT, sub TEXT, user TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, PRIMARY KEY (provider, sub));
    CREATE TABLE IF NOT EXISTS sessions (id TEXT PRIMARY KEY, user TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, expires INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS progress (user TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE, rev INTEGER NOT NULL, data TEXT NOT NULL);`);
  const keys = path.join(DIR, "login.json");
  if (!fs.existsSync(keys)) fs.writeFileSync(keys, JSON.stringify({ google: { id: "", secret: "" }, apple: { service: "", team: "", key: "" } }, null, 2) + "\n");
} catch (e) { db = null; console.log("Accounts are off (Node.js 22.13 or newer is needed):", e.message); }

const one = (sql, ...a) => db.prepare(sql).get(...a), run = (sql, ...a) => db.prepare(sql).run(...a);
const together = f => { db.exec("BEGIN IMMEDIATE"); try { const r = f(); db.exec("COMMIT"); return r; } catch (e) { db.exec("ROLLBACK"); throw e; } };

/* ---------- Users and passwords ---------- */
const random = (n = 32) => crypto.randomBytes(n).toString("base64url"), hash = t => crypto.createHash("sha256").update(t).digest("hex");
const COST = { N: 32768, r: 8, p: 3, maxmem: 64 << 20 }, scrypt = promisify(crypto.scrypt);
const derive = (password, salt) => scrypt(password.normalize("NFKC"), Buffer.from(salt, "base64url"), 32, COST);
const seal = async (password, salt = random(16)) => `${salt}.${(await derive(password, salt)).toString("base64url")}`;
const NOBODY = `${random(16)}.${random()}`; // an unknown email takes as long as a wrong password
async function opens(password, sealed) {
  const [salt, key] = (sealed || NOBODY).split(".");
  return crypto.timingSafeEqual(await derive(password, salt), Buffer.from(key, "base64url")) && !!sealed;
}
const text = (v, max) => typeof v === "string" ? v.trim().replace(/\s+/g, " ").slice(0, max) : "";
const mailOf = v => { const m = typeof v === "string" ? v.trim().toLowerCase() : ""; return m.length < 255 && /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(m) ? m : null; };
const goodPassword = p => typeof p === "string" && p.length >= 8 && p.length <= 200;
const byMail = m => one("SELECT * FROM users WHERE email = ?", m), byId = id => one("SELECT * FROM users WHERE id = ?", id);
function addUser(email, name, pass, verified) {
  const id = crypto.randomUUID();
  run("INSERT INTO users VALUES (?, ?, ?, ?, ?, ?)", id, email, name, pass, verified ? 1 : 0, Date.now()); return id;
}
const view = u => u ? { id: u.id, name: u.name, email: u.email, password: !!u.pass, ...Object.fromEntries(["google", "apple"].map(p => [p, !!one("SELECT 1 FROM identities WHERE user = ? AND provider = ?", u.id, p)])) } : null;

// Counts attempts in memory. A whole class can share one address, so the limits per address are wide
const tries = new Map();
function tooMany(key, max, span) {
  const t = tries.get(key), now = Date.now();
  if (!t || t.end < now) { tries.set(key, { n: 1, end: now + span }); return false; }
  return ++t.n > max;
}

/* ---------- Requests ---------- */
class Fail extends Error { constructor(code, name) { super(name); this.code = code; } }
const LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/;
function context(req, res) {
  // The server listens on this computer only: any other host name came through the https proxy (Tailscale)
  const host = String(req.headers["x-forwarded-host"] || req.headers.host || ""), local = LOCAL.test(host);
  if (!local && !/^[a-z0-9.-]+(:\d+)?$/i.test(host)) throw new Fail(400, "host");
  const jar = Object.fromEntries((req.headers.cookie || "").split(/;\s*/).map(c => [c.slice(0, c.indexOf("=")), c.slice(c.indexOf("=") + 1)]));
  const full = n => (local ? "" : "__Host-") + n, set = [];
  return {
    req, res, local, set, origin: `${local ? "http" : "https"}://${host}`, ip: String(req.headers["x-forwarded-for"] || req.socket.remoteAddress).split(",")[0].trim(),
    cookie: n => jar[full(n)] || "",
    // Apple returns with a POST from its own site, and only SameSite=None cookies survive that
    put: (n, v, age, cross) => set.push(`${full(n)}=${v}; Path=/; HttpOnly; Max-Age=${Math.floor(age / 1000)}; SameSite=${cross && !local ? "None" : "Lax"}${local ? "" : "; Secure"}`)
  };
}
function answer(c, code, body, head = {}) {
  c.res.writeHead(code, { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...(c.set.length && { "Set-Cookie": c.set }), ...(body && { "Content-Type": "application/json; charset=utf-8" }), ...head });
  c.res.end(body ? JSON.stringify(body) : "");
}
const go = (c, result, page) => answer(c, 303, null, { Location: `/?auth=${result}${page}` });
async function read(req, max) {
  const parts = []; let size = 0;
  // Reads a little too much to the end, so that the browser gets an answer; anything huge is cut off
  for await (const p of req) { if ((size += p.length) <= max) parts.push(p); else if (size > max * 8) break; }
  if (size > max) throw new Fail(413, "big");
  return Buffer.concat(parts).toString("utf8");
}

const sessionOf = c => { const t = c.cookie("suhayl"); return t ? one("SELECT * FROM sessions WHERE id = ? AND expires > ?", hash(t), Date.now()) : null; };
function openSession(c, user) {
  const old = c.cookie("suhayl"), token = random();
  if (old) run("DELETE FROM sessions WHERE id = ?", hash(old));
  run("INSERT INTO sessions VALUES (?, ?, ?)", hash(token), user, Date.now() + SESSION);
  c.put("suhayl", token, SESSION);
}
const signedIn = c => { const s = sessionOf(c); if (!s) throw new Fail(401, "session"); return byId(s.user); };

const API = {
  "GET me": c => {
    const s = sessionOf(c);
    if (s && s.expires < Date.now() + SESSION - DAY) { run("UPDATE sessions SET expires = ? WHERE id = ?", Date.now() + SESSION, s.id); c.put("suhayl", c.cookie("suhayl"), SESSION); }
    return { providers: providers(c), user: s ? view(byId(s.user)) : null };
  },
  "POST signup": async (c, b) => {
    const email = mailOf(b.email);
    if (!email) throw new Fail(400, "email");
    if (!goodPassword(b.password)) throw new Fail(400, "short");
    if (tooMany("new " + c.ip, 60, 60 * MIN)) throw new Fail(429, "many");
    if (byMail(email)) throw new Fail(409, "taken");
    const pass = await seal(b.password);
    if (byMail(email)) throw new Fail(409, "taken");
    openSession(c, addUser(email, text(b.name, 40), pass, false)); return {};
  },
  "POST login": async (c, b) => {
    const email = mailOf(b.email);
    if (!email || typeof b.password !== "string" || b.password.length > 200) throw new Fail(401, "wrong");
    if (tooMany(`in ${c.ip} ${email}`, 10, 15 * MIN) || tooMany("in " + c.ip, 200, 15 * MIN) || tooMany("in " + email, 60, 15 * MIN)) throw new Fail(429, "many");
    const u = byMail(email);
    if (!await opens(b.password, u?.pass)) throw new Fail(401, "wrong");
    tries.delete(`in ${c.ip} ${email}`); openSession(c, u.id); return {};
  },
  "POST logout": c => { const s = sessionOf(c); if (s) run("DELETE FROM sessions WHERE id = ?", s.id); c.put("suhayl", "", 0); return {}; },
  // A new password signs out every other device
  "POST password": async (c, b) => {
    const u = signedIn(c), s = sessionOf(c);
    if (!goodPassword(b.password)) throw new Fail(400, "short");
    if (tooMany("pass " + u.id, 10, 15 * MIN)) throw new Fail(429, "many");
    if (u.pass && !(typeof b.old === "string" && b.old.length <= 200 && await opens(b.old, u.pass))) throw new Fail(403, "old");
    const pass = await seal(b.password);
    together(() => { run("UPDATE users SET pass = ? WHERE id = ?", pass, u.id); run("DELETE FROM sessions WHERE user = ? AND id <> ?", u.id, s.id); }); return {};
  },
  "POST delete": c => { run("DELETE FROM users WHERE id = ?", signedIn(c).id); c.put("suhayl", "", 0); return {}; },
  "POST oauth": (c, b) => {
    if (!providers(c).includes(b.provider)) throw new Fail(400, "fail");
    const id = random(), flow = { provider: b.provider, nonce: random(), verifier: random(), user: b.link ? signedIn(c).id : null, end: Date.now() + 10 * MIN };
    if (flows.size > 5000) throw new Fail(429, "many");
    flows.set(id, flow); c.put("suhayl-flow", id, 10 * MIN, true);
    return { url: PROVIDERS[b.provider].start(keys(), id, flow, back(c, b.provider)) };
  },
  // Progress has a revision number: a device that has not seen the latest one gets it back and merges (account.js)
  "GET progress": (c, _, q) => {
    const u = mine(c, q.get("user")), p = one("SELECT rev, data FROM progress WHERE user = ?", u) || { rev: 0, data: "{}" };
    return +q.get("rev") === p.rev ? { rev: p.rev } : { rev: p.rev, data: JSON.parse(p.data) };
  },
  "PUT progress": (c, b) => {
    const u = mine(c, b.user), p = one("SELECT rev, data FROM progress WHERE user = ?", u) || { rev: 0, data: "{}" };
    if (b.rev !== p.rev) return { rev: p.rev, data: JSON.parse(p.data) };
    if (!b.data || typeof b.data !== "object" || Array.isArray(b.data)) throw new Fail(400, "data");
    run("INSERT INTO progress VALUES (?, ?, ?) ON CONFLICT (user) DO UPDATE SET rev = excluded.rev, data = excluded.data", u, p.rev + 1, JSON.stringify(b.data));
    return { rev: p.rev + 1 };
  },
  // The owner's PC takes a copy of the whole database every day (backup.js). It signs the request with a key that never leaves it;
  // here is only the public half, suhayl-data\backup.pub. Without that file nobody gets anything
  "GET backup": c => {
    const pub = path.join(DIR, "backup.pub"), [time, sign] = String(c.req.headers["x-backup"] || "").split(".");
    if (!fs.existsSync(pub)) throw new Fail(404, "none");
    if (tooMany("backup " + c.ip, 30, 60 * MIN)) throw new Fail(429, "many");
    if (!sign || !(Math.abs(Date.now() - time) < 10 * MIN) || !crypto.verify(null, Buffer.from(`suhayl backup ${c.origin} ${time}`), fs.readFileSync(pub, "utf8"), Buffer.from(sign, "base64url"))) throw new Fail(403, "key");
    const copy = path.join(DIR, `copy-${random(6)}.tmp`), drop = () => fs.rm(copy, { force: true }, () => { });
    try { run("VACUUM INTO ?", copy); } catch (e) { drop(); throw e; }
    c.res.writeHead(200, { "Cache-Control": "no-store", "Content-Type": "application/octet-stream", "Content-Length": fs.statSync(copy).size });
    fs.createReadStream(copy).on("error", () => c.res.destroy()).on("close", drop).pipe(c.res);
    c.res.on("close", drop); return null; // answered here
  }
};
// Another tab may have signed in to a different account meanwhile
const mine = (c, id) => { const u = signedIn(c); if (u.id !== id) throw new Fail(401, "session"); return u.id; };

/* ---------- Google and Apple ---------- */
const flows = new Map();
function keys() {
  try {
    const k = JSON.parse(fs.readFileSync(path.join(DIR, "login.json"), "utf8").replace(/^\uFEFF/, "")), file = path.join(DIR, `AuthKey_${k.apple?.key}.p8`);
    return { google: k.google?.id && k.google.secret ? k.google : null, apple: k.apple?.service && k.apple.team && k.apple.key && fs.existsSync(file) ? { ...k.apple, file } : null };
  } catch (e) { console.log("login.json:", e.message); return {}; }
}
// Apple does not accept localhost
const providers = c => { const k = keys(); return ["google", "apple"].filter(p => k[p] && (p !== "apple" || !c.local)); };
const back = (c, provider) => `${c.origin}/auth/${provider}`;
const query = (url, q) => `${url}?${new URLSearchParams(q)}`;
const PROVIDERS = {
  google: {
    iss: ["https://accounts.google.com", "accounts.google.com"], token: "https://oauth2.googleapis.com/token", id: k => k.google.id, secret: k => k.google.secret,
    start: (k, state, f, to) => query("https://accounts.google.com/o/oauth2/v2/auth", { client_id: k.google.id, redirect_uri: to, response_type: "code", scope: "openid email profile", state, nonce: f.nonce,
      code_challenge: crypto.createHash("sha256").update(f.verifier).digest("base64url"), code_challenge_method: "S256", prompt: "select_account" })
  },
  apple: {
    iss: ["https://appleid.apple.com"], token: "https://appleid.apple.com/auth/token", id: k => k.apple.service,
    // Apple's secret is a short-lived token signed with the key file
    secret: k => {
      const part = x => Buffer.from(JSON.stringify(x)).toString("base64url"), now = Math.floor(Date.now() / 1000);
      const body = `${part({ alg: "ES256", kid: k.apple.key })}.${part({ iss: k.apple.team, iat: now, exp: now + 300, aud: "https://appleid.apple.com", sub: k.apple.service })}`;
      return `${body}.${crypto.sign("sha256", Buffer.from(body), { key: fs.readFileSync(k.apple.file, "utf8"), dsaEncoding: "ieee-p1363" }).toString("base64url")}`;
    },
    start: (k, state, f, to) => query("https://appleid.apple.com/auth/authorize", { client_id: k.apple.service, redirect_uri: to, response_type: "code", response_mode: "form_post", scope: "name email", state, nonce: f.nonce })
  }
};
async function returned(c, name, q) {
  const id = c.cookie("suhayl-flow"), flow = flows.get(id), page = flow?.user ? "#/settings" : "#/login";
  flows.delete(id); c.put("suhayl-flow", "", 0, true);
  if (!flow || flow.end < Date.now() || flow.provider !== name || q.get("state") !== id) return go(c, "expired", page);
  if (q.get("error")) return go(c, /denied|cancel/.test(q.get("error")) ? "denied" : "fail", page);
  let who;
  try {
    const p = PROVIDERS[name], k = keys();
    const r = await fetch(p.token, { method: "POST", signal: AbortSignal.timeout(15000), headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ grant_type: "authorization_code", code: q.get("code") || "", redirect_uri: back(c, name), client_id: p.id(k), client_secret: p.secret(k), ...(name === "google" && { code_verifier: flow.verifier }) }) });
    const got = await r.json();
    if (!r.ok) throw new Error(`${got.error} ${got.error_description || ""}`);
    // The token comes straight from the provider over https, so its signature needs no separate check; its content does
    who = JSON.parse(Buffer.from(got.id_token.split(".")[1], "base64url"));
    if (!p.iss.includes(who.iss) || who.aud !== p.id(k) || who.exp * 1000 < Date.now() || who.nonce !== flow.nonce || !who.sub) throw new Error("unexpected token");
  } catch (e) { console.log(`Sign-in with ${name} failed:`, e.message); return go(c, "fail", page); }
  // Apple sends the name once, next to the code
  let first = who.given_name || who.name; try { first ||= JSON.parse(q.get("user")).name.firstName; } catch { }
  const [result, user] = together(() => match(flow, name, String(who.sub), String(who.email_verified) === "true" ? mailOf(who.email) : null, text(first, 40)));
  if (user) openSession(c, user);
  go(c, result, flow.user ? "#/settings" : "#/today");
}
// Finds or creates the account behind a Google or Apple ID. email is given only when the provider has verified it
function match(flow, provider, sub, email, name) {
  const known = one("SELECT user FROM identities WHERE provider = ? AND sub = ?", provider, sub)?.user, tie = u => run("INSERT INTO identities VALUES (?, ?, ?)", provider, sub, u);
  if (flow.user) {
    if (known && known !== flow.user) return ["other"];
    if (!byId(flow.user)) return ["expired"];
    if (!known) tie(flow.user);
    run("UPDATE users SET verified = 1 WHERE id = ? AND email = ?", flow.user, email); return ["linked"];
  }
  if (known) return ["in", known];
  const old = email && byMail(email);
  if (old && !old.verified) {
    // Nobody checked this email at sign-up, so a stranger may have used it. The real owner is here now: every earlier way in is closed
    run("DELETE FROM sessions WHERE user = ?", old.id); run("DELETE FROM identities WHERE user = ?", old.id);
    run("UPDATE users SET pass = NULL, verified = 1 WHERE id = ?", old.id);
  }
  const user = old ? old.id : addUser(email, name, null, true);
  tie(user); return [old?.pass && !old.verified ? "newpass" : "in", user];
}

/* ---------- Entry point ---------- */
async function serve(req, res) {
  let c;
  try {
    c = context(req, res);
    const url = new URL(req.url, c.origin), name = url.pathname.replace(/^\/(api|auth)\//, "");
    if (url.pathname.startsWith("/auth/")) {
      if (req.method === "GET" && name === "google") return await returned(c, name, url.searchParams);
      if (req.method === "POST" && name === "apple") return await returned(c, name, new URLSearchParams(await read(req, 65536)));
      throw new Fail(404, "none");
    }
    const act = Object.hasOwn(API, `${req.method} ${name}`) && API[`${req.method} ${name}`];
    if (!act) throw new Fail(404, "none");
    let body;
    if (req.method !== "GET") {
      // Only pages of this site may change anything
      if (req.headers.origin !== c.origin || !/^application\/json\b/.test(req.headers["content-type"] || "")) throw new Fail(403, "origin");
      try { body = JSON.parse(await read(req, name === "progress" ? MAX_PROGRESS : 16384)); } catch (e) { throw e instanceof Fail ? e : new Fail(400, "data"); }
      if (!body || typeof body !== "object") throw new Fail(400, "data");
    }
    const result = await act(c, body, url.searchParams);
    if (result) answer(c, 200, result);
  } catch (e) {
    if (!(e instanceof Fail)) console.error(e);
    if (res.headersSent) return res.destroy();
    answer(c || { res, set: [] }, e.code > 0 ? e.code : 500, { error: e instanceof Fail ? e.message : "server" });
  }
}
if (db && require.main !== module) setInterval(() => {
  const now = Date.now();
  for (const m of [tries, flows]) for (const [k, x] of m) if (x.end < now) m.delete(k);
  run("DELETE FROM sessions WHERE expires < ?", now);
}, 10 * MIN).unref();
// Returns true when the request was for accounts
module.exports = (req, res) => { if (!db || !/^\/(api|auth)\//.test(req.url)) return false; serve(req, res); return true; };
module.exports.close = () => db?.close();

if (db && require.main === module) (async () => {
  const [cmd, email] = process.argv.slice(2), u = email && byMail(mailOf(email));
  if (cmd === "list") for (const x of db.prepare("SELECT * FROM users ORDER BY created").all()) console.log(new Date(x.created).toISOString().slice(0, 10), x.email || "-", x.name);
  else if (cmd === "reset" && u) {
    const p = random(9), pass = await seal(p);
    together(() => { run("UPDATE users SET pass = ? WHERE id = ?", pass, u.id); run("DELETE FROM sessions WHERE user = ?", u.id); });
    console.log(`New password for ${u.email}: ${p}`);
  } else console.log(cmd === "reset" ? "No account with this email." : "node auth-server.js list | reset <email>");
})();
