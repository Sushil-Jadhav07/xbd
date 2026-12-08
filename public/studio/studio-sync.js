/* REWIRE X studio: copies what each page saves in the browser to Supabase.
   Loaded before the page's own script. It watches localStorage writes to rewire.<name>.v1
   and sends the latest value to the `save` Edge Function, so the pages themselves are unchanged.
   Learners stay anonymous: each browser gets a random learner id. */
(function () {
  var ENDPOINT = "https://pfhbikkeyphmbmybfbuh.supabase.co/functions/v1/save";
  var KEY_RE = /^rewire\.([A-Za-z0-9]+)\.v1$/;
  var ID_KEY = "rewire.learnerId";
  var SENT_KEY = "rewire.syncedHashes";
  var DELAY = 1500;

  var store;
  try { store = window.localStorage; store.getItem(ID_KEY); } catch (e) { return; }

  var learnerId = store.getItem(ID_KEY);
  if (!learnerId) {
    learnerId = (window.crypto && crypto.randomUUID) ? crypto.randomUUID()
      : "l-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
    store.setItem(ID_KEY, learnerId);
  }

  var sent = {};
  try { sent = JSON.parse(store.getItem(SENT_KEY) || "{}") || {}; } catch (e) { sent = {}; }
  var pending = {}, timers = {};

  function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return String(h); }

  function send(name, keepalive) {
    var value = pending[name];
    delete pending[name];
    clearTimeout(timers[name]);
    if (value == null) return;
    var h = hash(value);
    if (sent[name] === h) return;
    var data;
    try { data = JSON.parse(value); } catch (e) { return; }
    if (!data || typeof data !== "object") return;
    fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: !!keepalive,
      body: JSON.stringify({ kind: "studio", instrument: name, learner_id: learnerId, data: data, page_url: location.href.split("#")[0] })
    }).then(function (r) {
      if (!r.ok) return;
      sent[name] = h;
      try { origSet.call(store, SENT_KEY, JSON.stringify(sent)); } catch (e) {}
    }).catch(function () {});
  }

  function queue(key, value) {
    var m = KEY_RE.exec(key);
    if (!m) return;
    pending[m[1]] = value;
    clearTimeout(timers[m[1]]);
    timers[m[1]] = setTimeout(function () { send(m[1]); }, DELAY);
  }

  var origSet = Storage.prototype.setItem;
  Storage.prototype.setItem = function (key, value) {
    origSet.apply(this, arguments);
    if (this === store) queue(String(key), String(value));
  };

  // Send anything saved earlier that has not reached Supabase yet (e.g. work done offline).
  for (var i = 0; i < store.length; i++) {
    var k = store.key(i);
    if (KEY_RE.test(k)) queue(k, store.getItem(k));
  }

  // Flush before the learner leaves the page.
  window.addEventListener("pagehide", function () {
    Object.keys(pending).forEach(function (name) { send(name, true); });
  });
})();
