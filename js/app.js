const $ = s => document.querySelector(s);
const show = id => ["home","modes","practice","done"].forEach(x => $("#"+x).hidden = x !== id);
const store = {
  get: () => JSON.parse(localStorage.getItem("hablemos") || '{"days":[],"known":{}}'),
  set: v => localStorage.setItem("hablemos", JSON.stringify(v))
};
let session, mode, queue, idx, results, current;

// --- řeč ---
function speak(text) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "es-ES"; u.rate = 0.9;
  const v = speechSynthesis.getVoices().find(v => v.lang.startsWith("es"));
  if (v) u.voice = v;
  speechSynthesis.speak(u);
}
const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zñ ]/g, "").trim();
function listen(target) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { $("#heard").textContent = "Rozpoznávání řeči tento prohlížeč nepodporuje (zkuste Chrome)."; return; }
  const r = new SR(); r.lang = "es-ES";
  $("#heard").textContent = "Poslouchám…";
  r.onresult = e => {
    const said = e.results[0][0].transcript;
    const t = new Set(norm(target).split(" "));
    const hit = norm(said).split(" ").filter(w => t.has(w)).length;
    $("#heard").textContent = `Slyšel jsem: „${said}“ (${Math.round(100 * hit / t.size)} % slov)`;
  };
  r.onerror = () => $("#heard").textContent = "Nepodařilo se rozpoznat, zkuste znovu.";
  r.start();
}

// --- UI ---
function streakText() {
  const days = new Set(store.get().days); let n = 0;
  for (let d = new Date(); days.has(d.toISOString().slice(0,10)); d.setDate(d.getDate()-1)) n++;
  return n ? `🔥 Série: ${n} ${n === 1 ? "den" : n < 5 ? "dny" : "dní"}` : "Začněte dnešním tréninkem.";
}
function home() {
  $("#streak").textContent = streakText();
  const h = new Date().getHours(), s = h >= 16 || h < 4 ? "evening" : "morning";
  $("#suggest").textContent = SESSIONS[s].title;
  $("#sessions").innerHTML = Object.entries(SESSIONS).map(([k, v]) =>
    `<button class="big session" data-session="${k}">${v.icon} ${v.title}<small>${v.sub}</small></button>`).join("");
  show("home");
}
function shuffle(a) { return [...a].sort(() => Math.random() - .5); }
function start(m) {
  mode = m;
  const known = store.get().known;
  const src = m === "cards" ? session.phrases : session.dialogs;
  // neznámé věty dopředu, 10 na jedno kolo
  queue = shuffle(src).sort((a, b) => (known[a.es || a.q] || 0) - (known[b.es || b.q] || 0)).slice(0, 10);
  idx = 0; results = { good: 0, again: 0 };
  next(); show("practice");
}
function next() {
  if (idx >= queue.length) return finish();
  current = queue[idx];
  $("#bar").style.width = (100 * idx / queue.length) + "%";
  $("#label").textContent = mode === "cards" ? "Řekněte španělsky" : "Odpovězte na otázku";
  $("#prompt").textContent = mode === "cards" ? current.cs : current.q;
  $("#answer").textContent = mode === "cards" ? current.es : current.a + "\n(" + current.cs + ")";
  $("#answer").style.whiteSpace = "pre-line";
  $("#answer").hidden = true; $("#grade").hidden = true; $("#reveal").hidden = false; $("#heard").textContent = "";
  if (mode === "dialog") speak(current.q);
}
const target = () => mode === "cards" ? current.es : current.a;
function grade(ok) {
  const st = store.get(), key = current.es || current.q;
  st.known[key] = Math.max(0, (st.known[key] || 0) + (ok ? 1 : -1));
  store.set(st);
  results[ok ? "good" : "again"]++; idx++; next();
}
function finish() {
  const st = store.get(), today = new Date().toISOString().slice(0,10);
  if (!st.days.includes(today)) st.days.push(today);
  store.set(st);
  $("#summary").textContent = `Umím: ${results.good} · Zopakovat: ${results.again}. ${streakText()}`;
  show("done");
}

document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.session) { session = SESSIONS[b.dataset.session]; $("#sessionTitle").textContent = session.icon + " " + session.title; show("modes"); }
  else if (b.dataset.mode) start(b.dataset.mode);
  else if (b.dataset.go) b.dataset.go === "home" ? home() : show(b.dataset.go);
});
$("#speak").onclick = () => speak(mode === "cards" ? current.es : current.a);
$("#mic").onclick = () => listen(target());
$("#reveal").onclick = () => { $("#answer").hidden = false; $("#grade").hidden = false; $("#reveal").hidden = true; speak(target()); };
$("#good").onclick = () => grade(true);
$("#again").onclick = () => grade(false);
home();
