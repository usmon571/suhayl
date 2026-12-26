// A daily copy of the accounts from the server to this computer. The copies are in %USERPROFILE%\suhayl-zaxira.
// `node backup.js setup <site address>` once: makes a key and prints its public half for suhayl-data\backup.pub on the server.
// `node backup.js` every hour (task «Suhayl zaxira»): takes one copy a day. `node backup.js now` takes one at once.
const fs = require("fs"), os = require("os"), path = require("path"), crypto = require("crypto"), { spawnSync } = require("child_process");
const DIR = process.env.SUHAYL_BACKUP || path.join(os.homedir(), "suhayl-zaxira"), at = (...p) => path.join(DIR, ...p);
const KEEP = 30, LATE = 3 * 864e5; // the last 30 copies and the first one of every month for a year (privacy.html promises that); a warning after three days without a copy
const day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const copies = () => fs.readdirSync(DIR).filter(f => /^suhayl-\d{4}-\d\d-\d\d\.db$/.test(f)).sort();
const log = t => { console.log(t); fs.appendFileSync(at("log.txt"), `${day()} ${new Date().toTimeString().slice(0, 8)} ${t}\n`); };

function setup(url) {
  const site = new URL(url).origin; fs.mkdirSync(DIR, { recursive: true });
  if (!fs.existsSync(at("key.pem"))) fs.writeFileSync(at("key.pem"), crypto.generateKeyPairSync("ed25519").privateKey.export({ type: "pkcs8", format: "pem" }), { mode: 0o600 });
  fs.writeFileSync(at("config.json"), JSON.stringify({ site, since: Date.now() }, null, 2));
  console.log(crypto.createPublicKey(fs.readFileSync(at("key.pem"))).export({ type: "spki", format: "pem" }));
}
async function take() {
  const { site } = JSON.parse(fs.readFileSync(at("config.json"), "utf8")), time = Date.now(), part = at("new.tmp");
  const sign = crypto.sign(null, Buffer.from(`suhayl backup ${site} ${time}`), fs.readFileSync(at("key.pem"))).toString("base64url");
  const r = await fetch(`${site}/api/backup`, { headers: { "X-Backup": `${time}.${sign}` }, signal: AbortSignal.timeout(300000) });
  if (!r.ok) throw new Error(`server answered ${r.status} ${(await r.text()).slice(0, 100)}`);
  fs.writeFileSync(part, Buffer.from(await r.arrayBuffer()));
  // A copy counts only when it opens and is whole
  const { DatabaseSync } = require("node:sqlite"), db = new DatabaseSync(part, { readOnly: true }); let users;
  try {
    const state = db.prepare("PRAGMA integrity_check").get().integrity_check; if (state !== "ok") throw new Error("damaged copy: " + state);
    users = db.prepare("SELECT count(*) n FROM users").get().n;
  } finally { db.close(); }
  fs.renameSync(part, at(`suhayl-${day()}.db`)); log(`OK, ${users} accounts, ${Math.ceil(r.headers.get("content-length") / 1024)} KB`);
  const all = copies(), monthly = new Set(all.filter((f, i) => f.slice(0, 14) !== all[i - 1]?.slice(0, 14)));
  const old = `suhayl-${day(new Date(Date.now() - 365 * 864e5))}.db`;
  for (const f of all.slice(0, -KEEP)) if (!monthly.has(f) || f < old) fs.rmSync(at(f));
}
// A backup that has quietly stopped is worse than none: says so on the screen, once a day
function warn() {
  const last = copies().at(-1), from = last ? fs.statSync(at(last)).mtimeMs : JSON.parse(fs.readFileSync(at("config.json"), "utf8")).since;
  if (Date.now() - from < LATE || (fs.existsSync(at("warned.txt")) && fs.readFileSync(at("warned.txt"), "utf8") === day())) return;
  fs.writeFileSync(at("warned.txt"), day());
  const say = `Suhayl akkauntlarining zaxira nusxasi ${Math.floor((Date.now() - from) / 864e5)} kundan beri olinmayapti. Sababi: ${at("log.txt")}`;
  const code = `(New-Object -ComObject WScript.Shell).Popup('${say.replace(/'/g, "''")}', ${+process.env.SUHAYL_POPUP || 3000}, 'Suhayl zaxira', 48)`;
  // Waits for the window: one started on its own never appears. It closes by itself before the next hourly run
  spawnSync("powershell.exe", ["-NoProfile", "-WindowStyle", "Hidden", "-EncodedCommand", Buffer.from(code, "utf16le").toString("base64")], { stdio: "ignore", windowsHide: true });
}
(async () => {
  const [cmd, url] = process.argv.slice(2);
  if (cmd === "setup") return url ? setup(url) : console.log("node backup.js setup https://...");
  if (!fs.existsSync(at("config.json"))) { console.log("First: node backup.js setup <site address>"); process.exitCode = 1; return; }
  if (cmd !== "now" && copies().at(-1) === `suhayl-${day()}.db`) return;
  try { await take(); } catch (e) { log(`FAILED: ${e.cause?.code || e.cause?.message || e.message}`); fs.rmSync(at("new.tmp"), { force: true }); warn(); process.exitCode = 1; }
})();
