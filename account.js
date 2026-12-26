// Accounts in the browser: sign-in and sign-up pages (#/login, #/signup), the account card in the settings, and progress shared between devices.
// The server part is auth-server.js. Without it, or without internet, the site works as before and keeps everything in this browser. Loaded before app.js.
let user = null, ways = [], ready = false; // ready: the server has answered, so signing in is possible
const guest = () => ready && !user;
const LOGOS = {
  google: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>`,
  apple: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>`
};
const WAYS = { google: "Google", apple: "Apple" };
const NOTES = {
  in: "Xush kelibsiz!", linked: "Ulandi. Endi shu ID bilan ham kira olasiz.", newpass: "Google yoki Apple orqali kirdingiz. Eski parol bekor qilindi, sozlamalarda yangisini qo‘ying.",
  email: "Email manzilini tekshiring.", short: "Parol kamida 8 belgidan iborat bo‘lsin.", taken: "Bu email bilan akkaunt ochilgan. «Kirish» sahifasidan kiring.",
  old: "Hozirgi parol noto‘g‘ri.", many: "Urinishlar ko‘payib ketdi. Birozdan keyin qayta urinib ko‘ring.", net: "Serverga ulanib bo‘lmadi. Internetni tekshiring.",
  denied: "Kirish bekor qilindi.", expired: "Kirish vaqti o‘tib ketdi. Qayta urinib ko‘ring.", other: "Bu ID boshqa akkauntga ulangan.", session: "Akkauntdan chiqib qolgansiz. Qayta kiring.", fail: "Kirib bo‘lmadi. Qayta urinib ko‘ring."
};
const noteOf = code => code === "wrong" ? `Email yoki parol noto‘g‘ri.${ways.length ? " Akkauntni Google yoki Apple bilan ochgan bo‘lsangiz, yuqoridagi tugmadan kiring." : ""}` : NOTES[code] || NOTES.fail;

async function call(method, path, body) {
  try {
    const data = method === "GET" ? undefined : JSON.stringify(body || {});
    // keepalive finishes the request even when the page is being closed; browsers allow it for small ones only
    const r = await fetch("/api/" + path, { method, body: data, headers: data ? { "Content-Type": "application/json" } : {}, keepalive: !!data && data.length < 3e4, signal: AbortSignal.timeout?.(20000) }), x = await r.json();
    if (!obj(x)) throw 0; // a server without accounts
    return x;
  } catch { return { error: "net" }; }
}
async function loadUser() {
  const r = await call("GET", "me"); if (r.error) return false;
  user = r.user; ways = r.providers; ready = true; return true;
}
async function enter() {
  if (!await loadUser() || !user) return false;
  await syncNow();
  if (user?.name && !profile().name) store.set("profile", { ...profile(), name: user.name });
  return true;
}

/* ---------- Progress on every device ---------- */
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const cleanAll = get => Object.fromEntries(Object.entries(CLEAN).map(([k, clean]) => [k, clean(get(k))]).filter(([, v]) => v !== undefined));
const progress = () => cleanAll(k => store.get(k, undefined));
// base is what both sides last agreed on. A side that has not changed since then gives way; lists and maps are joined item by item
function join(base, mine, theirs, depth = 0) {
  if (same(theirs, base) || same(mine, theirs)) return mine;
  if (same(mine, base)) return theirs;
  if (Array.isArray(mine) && Array.isArray(theirs)) {
    const id = x => JSON.stringify(x), [b, m, t] = [base || [], mine, theirs].map(l => new Set(l.map(id)));
    return [...theirs.filter(x => m.has(id(x)) || !b.has(id(x))), ...mine.filter(x => !t.has(id(x)) && !b.has(id(x)))];
  }
  if (obj(mine) && obj(theirs) && depth < 2)
    return Object.fromEntries([...new Set([...Object.keys(theirs), ...Object.keys(mine)])].map(k => [k, join(base?.[k], mine[k], theirs[k], k === "placeres" ? 2 : depth + 1)]).filter(([, v]) => v !== undefined));
  // The same thing changed on both sides: this device wins, but on the first sign-in the account does
  return base === undefined && theirs !== undefined && theirs !== "" ? theirs : mine;
}
function adopt(data) {
  const now = progress(), changed = Object.keys(CLEAN).filter(k => !same(now[k], data[k])); if (!changed.length) return;
  for (const k of changed) data[k] === undefined ? localStorage.removeItem("suhayl." + k) : store.set(k, data[k]);
  if (changed.includes("drafts")) document.querySelectorAll(".task textarea").forEach(t => { const v = data.drafts?.[t.id] || ""; if (t.value !== v) { t.value = v; showCount(writingTask(t.id)); } });
  redraw(["today", "level", "practice", "articles", "course", "mistakes", "settings"]);
}
let timer = 0, chain = Promise.resolve();
function syncSoon(k) { if (user && Object.hasOwn(CLEAN, k)) { clearTimeout(timer); timer = setTimeout(syncNow, 2500); } } // called by store.set
function syncNow() { clearTimeout(timer); timer = 0; return chain = chain.then(exchange).catch(() => false); }
async function exchange() {
  for (let i = 0; user && i < 5; i++) {
    const s = store.get("sync", null), known = s?.user === user.id, sent = progress();
    const r = known && !same(sent, s.base) ? await call("PUT", "progress", { user: user.id, rev: s.rev, data: sent }) : await call("GET", `progress?user=${user.id}&rev=${known ? s.rev : -1}`);
    if (r.error === "session") await signedOut();
    if (r.error || !user) return false;
    if (!r.data) { store.set("sync", { user: user.id, rev: r.rev, base: sent }); return true; }
    const theirs = cleanAll(k => r.data[k]), mine = progress();
    const drop = s && !known && Object.keys(mine).some(k => !LOOK.includes(k)) && !confirm("Bu brauzerda boshqa akkauntning natijalari qolgan. Ularni sizning akkauntingizga qo‘shaymi? Bekor qilsangiz, ular shu brauzerdan o‘chadi.");
    store.set("sync", { user: user.id, rev: r.rev, base: theirs });
    // An older revision than the one seen before means that the server was restored from a copy: join everything again
    adopt(drop ? theirs : join(known && r.rev >= s.rev ? s.base : undefined, mine, theirs));
    if (same(progress(), theirs)) return true;
  }
  return false;
}
// The session ended on the server, or another tab signed out or changed the account
async function signedOut() {
  user = null; await loadUser();
  if (user) return location.reload();
  redraw(["level", "settings", "today"]); toast(NOTES.session, "Kirish", () => location.hash = "#/login");
}
// Draws the page again only while nobody is using it
function redraw(pages) {
  const page = document.body.dataset.page, y = scrollY;
  if (pages.includes(page) && [document.body, app].includes(document.activeElement)) { route(); scrollTo({ top: y, behavior: "instant" }); } else drawShell(page);
}
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden" ? timer : user) syncNow(); });
addEventListener("online", () => user ? syncNow() : ready || meet());

const LOOK = ["theme", "mode"]; // stay in the browser after signing out
async function signOut() {
  if (!await syncNow()) return user && toast("Serverga ulanib bo‘lmadi. Natijalar yo‘qolmasligi uchun internet borligida chiqing.");
  if ((await call("POST", "logout")).error) return toast(NOTES.net);
  user = null; for (const k of [...Object.keys(CLEAN).filter(k => !LOOK.includes(k)), "sync", "place", "mock"]) localStorage.removeItem("suhayl." + k);
  location.hash = "#/"; scrollTo({ top: 0, behavior: "instant" }); location.reload();
}

/* ---------- Pages ---------- */
const wayButtons = link => ways.filter(w => !link || !user[w]).map(w => `<button type="button" class="way ${w}" data-u="${w}" ${link ? "data-link" : ""}>${LOGOS[w]}${link ? `${WAYS[w]} ID ulash` : `${WAYS[w]} bilan davom etish`}</button>`).join("");
const passField = (name, label, auto, hint = "") => `<div class="wide field"><label for="f-${name}">${label}</label><span class="pw"><input type="password" id="f-${name}" name="${name}" autocomplete="${auto}" maxlength="200" required ${auto === "new-password" ? 'minlength="8"' : ""}><button type="button" data-u="eye" aria-label="Parolni ko‘rsatish" aria-pressed="false">Ko‘rsatish</button></span>${hint ? `<small>${hint}</small>` : ""}</div>`;
function authPage(kind) {
  if (user) return location.replace("#/settings");
  const up = kind === "signup";
  show(`<div class="wrap auth"><section class="panel"><h1>${up ? "Ro‘yxatdan o‘tish" : "Kirish"}</h1>
    <p class="lead">${up ? "So‘zlar, xatolar va yozgan matnlaringiz telefonda ham, kompyuterda ham bir xil bo‘ladi." : "Natijalaringiz shu qurilmada ham ochiladi."}</p>
    ${ways.length ? `<div class="ways">${wayButtons()}</div><p class="or"><span>yoki email bilan</span></p>` : ""}
    <form class="fields" id="auth" data-kind="${kind}">
      ${up ? `<div class="wide field"><label for="f-name">Ismingiz</label><input id="f-name" name="name" maxlength="40" autocomplete="given-name" value="${esc(profile().name)}"></div>` : ""}
      <div class="wide field"><label for="f-email">Email</label><input id="f-email" type="email" name="email" maxlength="254" autocomplete="${up ? "email" : "username"}" inputmode="email" autocapitalize="none" spellcheck="false" required></div>
      ${passField("password", "Parol", up ? "new-password" : "current-password", up ? "Kamida 8 belgi" : "")}
      <p class="wide ferr" id="ferr" role="alert"></p>
      <button class="btn wide">${up ? "Akkaunt ochish" : "Kirish"}</button></form>
    ${up ? `<p class="hint">Email, ism va mashg‘ulot natijalaringiz Suhayl serverida saqlanadi. Akkauntni sozlamalarda istalgan payt o‘chira olasiz. <a href="privacy.html">Maxfiylik siyosati</a></p>`
      : `<details class="forgot"><summary>Parolni unutdingizmi?</summary><p>${ways.length ? "Shu emailga tegishli Google yoki Apple ID bilan kiring, keyin sozlamalarda yangi parol qo‘ying." : "Sayt egasiga murojaat qiling, u sizga yangi parol beradi."}</p></details>`}
    <p class="swap">${up ? `Akkauntingiz bormi? <a href="#/login">Kirish</a>` : `Akkauntingiz yo‘qmi? <a href="#/signup">Ro‘yxatdan o‘tish</a>`}</p></section></div>`, kind);
}
function accountCard() {
  if (!ready) return "";
  if (!user) return card("set-account", "user", "Akkaunt", "", `<p>Akkaunt ochsangiz, natijalaringiz boshqa qurilmalarda ham ochiladi va brauzer tozalansa ham yo‘qolmaydi.</p><div class="stack"><a class="btn" href="#/signup">Ro‘yxatdan o‘tish</a><a class="btn ghost" href="#/login">Kirish</a></div>`);
  const on = Object.keys(WAYS).filter(w => user[w]).map(w => `<li>${LOGOS[w]}<span>${WAYS[w]} ID</span><b>Ulangan</b></li>`).join("");
  return card("set-account", "user", "Akkaunt", esc(user.email || user.name), `<p>Natijalaringiz akkauntda saqlanadi.</p>${on ? `<ul class="linked">${on}</ul>` : ""}
    <div class="stack">${wayButtons(true)}<details class="setpass"><summary>${user.password ? "Parolni o‘zgartirish" : "Parol qo‘yish"}</summary>
      <form class="fields" id="setpass"><input type="email" autocomplete="username" value="${esc(user.email || "")}" hidden>${user.password ? passField("old", "Hozirgi parol", "current-password") : ""}${passField("password", "Yangi parol", "new-password", "Kamida 8 belgi. Boshqa qurilmalarda qayta kirish kerak bo‘ladi.")}
      <p class="wide ferr" id="ferr" role="alert"></p><button class="btn wide">Saqlash</button></form></details>
      <button class="btn ghost" data-u="out">Chiqish</button><button class="drop" data-u="delete">Akkauntni o‘chirish</button></div>`);
}
// Shows a problem inside the open form, or as a short message
const problem = code => { const p = $("#ferr"); p && p.closest("details:not([open])") === null ? p.textContent = noteOf(code) : toast(noteOf(code)); };

document.addEventListener("submit", async e => {
  const form = e.target; if (!["auth", "setpass"].includes(form.id)) return;
  const b = form.querySelector(".btn"), data = Object.fromEntries(new FormData(form)); if (b.disabled) return;
  b.disabled = true; $("#ferr").textContent = "";
  const r = await call("POST", form.id === "setpass" ? "password" : form.dataset.kind, data);
  if (r.error) { b.disabled = false; return problem(r.error); }
  if (form.id === "setpass") { await loadUser(); settingsPage(); return toast("Parol saqlandi"); }
  if (!await enter()) { b.disabled = false; return problem("net"); }
  location.hash = "#/today"; toast(NOTES.in);
});
document.addEventListener("click", async e => {
  const b = e.target.closest("[data-u]"), u = b?.dataset.u; if (!b) return;
  if (u === "eye") {
    const i = b.previousElementSibling, on = i.type === "password"; i.type = on ? "text" : "password";
    b.textContent = on ? "Yashirish" : "Ko‘rsatish"; b.setAttribute("aria-pressed", on); return;
  }
  b.disabled = true; setTimeout(() => b.disabled = false, 5000);
  if (WAYS[u]) { const r = await call("POST", "oauth", { provider: u, link: "link" in b.dataset }); r.url ? location.href = r.url : problem(r.error); }
  else if (u === "out") await signOut();
  else if (u === "delete" && confirm("Akkaunt va serverdagi natijalaringiz butunlay o‘chiriladi. Bu brauzerdagi natijalar qoladi. O‘chiraymi?")) {
    const r = await call("POST", "delete"); if (r.error) return problem(r.error);
    user = null; localStorage.removeItem("suhayl.sync"); settingsPage(); toast("Akkaunt o‘chirildi");
  }
});

async function meet() { if (await loadUser()) { redraw(["level", "login", "signup", "settings"]); if (user) syncNow(); } }
// The first drawing of the site. Google and Apple bring the learner back with ?auth=<result>
async function startAccount() {
  const got = new URLSearchParams(location.search).get("auth"), entered = got === "in" || got === "newpass";
  if (got) history.replaceState(null, "", location.pathname + location.hash);
  if (entered) await enter(); // the progress first, so that the level question does not flash
  route();
  if (!entered) await meet();
  if (got) toast(entered && !user ? NOTES.net : noteOf(got));
}
