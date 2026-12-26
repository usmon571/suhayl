// Checks accounts on a temporary database, with Google and Apple played by this file: node check-auth.js
const fs = require("fs"), os = require("os"), path = require("path"), http = require("http"), crypto = require("crypto"), assert = require("assert");
const dir = process.env.SUHAYL_DATA = fs.mkdtempSync(path.join(os.tmpdir(), "suhayl-"));
const handle = require("./auth-server.js"), key = crypto.generateKeyPairSync("ec", { namedCurve: "P-256" });
fs.writeFileSync(path.join(dir, "AuthKey_K1.p8"), key.privateKey.export({ type: "pkcs8", format: "pem" }));
fs.writeFileSync(path.join(dir, "login.json"), JSON.stringify({ google: { id: "gid", secret: "gsecret" }, apple: { service: "sid", team: "T1", key: "K1" } }));

// The provider: answers with the person set in `person`
let person = {}, sent = null;
globalThis.fetch = async (url, o) => {
  sent = o.body; const apple = url.includes("apple");
  return { ok: true, json: async () => ({ id_token: `x.${Buffer.from(JSON.stringify({ iss: apple ? "https://appleid.apple.com" : "https://accounts.google.com", aud: apple ? "sid" : "gid", exp: Date.now() / 1000 + 60, ...person })).toString("base64url")}.x` }) };
};
const server = http.createServer((q, s) => handle(q, s) || s.writeHead(404).end());
// A browser with its own cookies, on the public https address
function browser(host = "site.example:8443") {
  const jar = {}, origin = (host.startsWith("localhost") ? "http://" : "https://") + host;
  const ask = (method, url, body, head = {}) => new Promise((ok, no) => {
    const r = http.request({ port: server.address().port, method, path: url, headers: { Host: host, Origin: origin, "Content-Type": "application/json", Cookie: Object.entries(jar).map(x => x.join("=")).join("; "), ...head } }, res => {
      for (const c of res.headers["set-cookie"] || []) { const [n, v] = c.split(";")[0].split("="); v ? jar[n] = v : delete jar[n]; }
      let t = ""; res.on("data", d => t += d).on("end", () => ok({ code: res.statusCode, to: res.headers.location, cookies: res.headers["set-cookie"] || [], ...(t ? JSON.parse(t) : {}) }));
    }).on("error", no); r.end(typeof body === "string" ? body : body && JSON.stringify(body));
  });
  const api = (m, p, b) => ask(m, "/api/" + p, m === "GET" ? undefined : b || {});
  // Goes to the provider and comes back; `change` can spoil the answer
  const through = async (provider, link, who, change = x => x) => {
    const { url } = await api("POST", "oauth", { provider, link }), q = new URL(url).searchParams;
    person = { nonce: q.get("nonce"), ...who }; const p = new URLSearchParams(change({ state: q.get("state"), code: "c" }));
    return { q, ...await (provider === "google" ? ask("GET", `/auth/google?${p}`) : ask("POST", "/auth/apple", p.toString(), { Origin: "https://appleid.apple.com", "Content-Type": "application/x-www-form-urlencoded" })) };
  };
  return { ask, api, through, jar, user: async () => (await api("GET", "me")).user };
}

server.listen(0, "127.0.0.1", async () => {
  try {
    const a = browser(), good = { name: " Ali ", email: "Ali@Mail.uz ", password: "to'g'ri parol" };
    // Password
    assert.equal((await a.api("POST", "signup", { ...good, email: "x" })).error, "email");
    assert.equal((await a.api("POST", "signup", { ...good, password: "1234567" })).error, "short");
    const made = await a.api("POST", "signup", good); assert.equal(made.code, 200);
    assert.match(made.cookies[0], /^__Host-suhayl=.*HttpOnly.*SameSite=Lax; Secure$/);
    const ali = await a.user(); assert.deepEqual([ali.name, ali.email, ali.password, ali.google], ["Ali", "ali@mail.uz", true, false]);
    assert.equal((await browser().api("POST", "signup", good)).error, "taken");
    const b = browser(); assert.equal((await b.api("POST", "login", { ...good, password: "xato parol" })).error, "wrong"); assert.equal(await b.user(), null);
    assert.equal((await b.api("POST", "login", { email: "yoq@mail.uz", password: "xato parol" })).error, "wrong");
    assert.equal((await b.api("POST", "login", good)).code, 200); assert.equal((await b.user()).id, ali.id);
    assert.equal((await b.ask("POST", "/api/logout", {}, { Origin: "https://evil.example" })).error, "origin"); assert.ok(await b.user());
    assert.equal((await b.ask("POST", "/api/logout", {}, { "Content-Type": "text/plain" })).error, "origin");
    // Progress: a stale device gets the newer copy instead of overwriting it
    assert.equal((await browser().api("GET", `progress?user=${ali.id}&rev=0`)).code, 401);
    assert.deepEqual((await a.api("GET", `progress?user=${ali.id}&rev=-1`)).data, {});
    assert.equal((await a.api("PUT", "progress", { user: ali.id, rev: 0, data: { level: "B1" } })).rev, 1);
    const stale = await b.api("PUT", "progress", { user: ali.id, rev: 0, data: { level: "C1" } }); assert.deepEqual([stale.rev, stale.data], [1, { level: "B1" }]);
    assert.equal((await a.api("GET", "progress?user=other&rev=1")).code, 401);
    assert.equal((await a.api("PUT", "progress", { user: ali.id, rev: 1, data: { x: "y".repeat(2 << 20) } })).code, 413);
    // A new password closes the other devices
    assert.equal((await a.api("POST", "password", { old: "xato", password: "yangi parol" })).error, "old");
    assert.equal((await a.api("POST", "password", { old: good.password, password: "yangi parol" })).code, 200); assert.ok(await a.user()); assert.equal(await b.user(), null);
    // Google
    const g = browser(), vali = { sub: "g1", email: "vali@gmail.com", email_verified: true, given_name: "Vali" };
    const r = await g.through("google", false, vali); assert.equal(r.to, "/?auth=in#/today"); assert.equal(r.q.get("redirect_uri"), "https://site.example:8443/auth/google");
    assert.equal(r.q.get("code_challenge"), crypto.createHash("sha256").update(sent.get("code_verifier")).digest("base64url"));
    const v = await g.user(); assert.deepEqual([v.name, v.google, v.password], ["Vali", true, false]);
    const g2 = browser(); await g2.through("google", false, vali); assert.equal((await g2.user()).id, v.id);
    assert.equal((await browser().api("POST", "login", { email: vali.email, password: "biror parol" })).error, "wrong");
    for (const [who, change, to] of [[{ nonce: "boshqa" }, undefined, "fail"], [{ aud: "boshqa" }, undefined, "fail"], [{ iss: "https://evil.example" }, undefined, "fail"], [{ exp: 1 }, undefined, "fail"],
      [{}, x => ({ ...x, state: "boshqa" }), "expired"], [{}, x => ({ state: x.state, error: "access_denied" }), "denied"]]) {
      const x = browser(); assert.equal((await x.through("google", false, { ...vali, ...who }, change)).to, `/?auth=${to}#/login`); assert.equal(await x.user(), null);
    }
    assert.equal((await browser().ask("GET", "/auth/google?state=&code=c")).to, "/?auth=expired#/login");
    // Someone took Hasan's email with a password; when Hasan comes with Google, the stranger is out
    const thief = browser(), hasan = { sub: "g2", email: "hasan@gmail.com", email_verified: true }; await thief.api("POST", "signup", { email: hasan.email, password: "o'g'ri parol" });
    await thief.through("google", true, { sub: "g3", email: "thief@gmail.com", email_verified: true });
    const h = browser(); assert.equal((await h.through("google", false, hasan)).to, "/?auth=newpass#/today"); assert.equal(await thief.user(), null);
    assert.equal((await thief.api("POST", "login", { email: hasan.email, password: "o'g'ri parol" })).error, "wrong");
    await thief.through("google", false, { sub: "g3", email: "thief@gmail.com", email_verified: true }); assert.notEqual((await thief.user()).id, (await h.user()).id);
    // An email that Google has not verified opens nobody's account
    const n = browser(); await n.through("google", false, { sub: "g4", email: "ali@mail.uz", email_verified: false }); assert.notEqual((await n.user()).id, ali.id);
    // Linking from the settings
    assert.equal((await a.through("google", true, { sub: "g5", email: "ali@mail.uz", email_verified: true })).to, "/?auth=linked#/settings"); assert.ok((await a.user()).google && (await a.user()).password);
    assert.equal((await a.through("google", true, vali)).to, "/?auth=other#/settings");
    // Apple: signed secret, POST back from Apple's own site, name next to the code
    const p = browser(), back = await p.through("apple", false, { sub: "a1", email: "ali@mail.uz", email_verified: "true" }); assert.equal(back.to, "/?auth=in#/today"); assert.equal((await p.user()).id, ali.id);
    const [head, body, sign] = sent.get("client_secret").split("."), claims = JSON.parse(Buffer.from(body, "base64url")); assert.deepEqual([claims.iss, claims.sub], ["T1", "sid"]);
    assert.ok(crypto.verify("sha256", Buffer.from(`${head}.${body}`), { key: key.publicKey, dsaEncoding: "ieee-p1363" }, Buffer.from(sign, "base64url")));
    const q = browser(); await q.through("apple", false, { sub: "a2", email: "z@privaterelay.appleid.com", email_verified: true }, x => ({ ...x, user: JSON.stringify({ name: { firstName: "Zayd" } }) })); assert.equal((await q.user()).name, "Zayd");
    assert.deepEqual((await browser("localhost:4180").api("GET", "me")).providers, ["google"]);
    // Deleting takes everything with it
    assert.equal((await a.api("POST", "delete")).code, 200); assert.equal(await p.user(), null);
    const again = browser(); await again.through("apple", false, { sub: "a1", email: "ali@mail.uz", email_verified: true }); assert.notEqual((await again.user()).id, ali.id);
    // The daily copy: only for the PC whose public key is on the server, and only for this address and time
    const own = crypto.generateKeyPairSync("ed25519"), other = crypto.generateKeyPairSync("ed25519"), site = "https://site.example:8443";
    const ask = (k, time = Date.now(), where = site) => browser().ask("GET", "/api/backup", undefined, { "X-Backup": `${time}.${crypto.sign(null, Buffer.from(`suhayl backup ${where} ${time}`), k.privateKey).toString("base64url")}` });
    assert.equal((await ask(own)).code, 404); fs.writeFileSync(path.join(dir, "backup.pub"), own.publicKey.export({ type: "spki", format: "pem" }));
    for (const r of [ask(other), ask(own, Date.now() - 36e5), ask(own, "x"), ask(own, Date.now(), "https://evil.example"), browser().ask("GET", "/api/backup")]) assert.equal((await r).error, "key");
    // Guessing is stopped
    const x = browser(); let last; for (let i = 0; i < 11; i++) last = await x.api("POST", "login", { email: vali.email, password: "taxmin" + i }); assert.equal(last.error, "many");
    console.log("OK");
  } catch (e) { console.error(e); process.exitCode = 1; }
  process.exit();
});
process.on("exit", () => { try { handle.close(); fs.rmSync(dir, { recursive: true, force: true }); } catch { } });
