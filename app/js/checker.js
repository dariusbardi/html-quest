/* HTML-Quest – Prüf-Engine
 * Rendert den Code des Schülers in einem unsichtbaren iframe und führt die
 * Checks eines Levels aus. Jeder Check bekommt ein Hilfsobjekt "h".
 */
(function () {
  function stripComments(c) { return String(c).replace(/<!--[\s\S]*?-->/g, ''); }
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  // "<p >" und "<sub  >" sind gültiges HTML → für Vergleiche wie "<p>" behandeln
  function normalizeTags(c) { return c.replace(/<(\/?[a-zA-Z][a-zA-Z0-9-]*)\s+>/g, '<$1>'); }

  // Der Browser zeigt mehrere Leerzeichen/Zeilenumbrüche als EIN Leerzeichen an.
  // Damit Text-Checks fair sind, machen wir im gerenderten DOM dasselbe
  // (außer in pre/textarea, wo Leerzeichen wirklich zählen).
  function collapseWhitespace(doc) {
    if (!doc || !doc.body) return;
    const walker = doc.createTreeWalker(doc.body, 4 /* NodeFilter.SHOW_TEXT */);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (n) {
      const p = n.parentElement;
      if (p && p.closest('pre, textarea, script, style')) return;
      if (/[ \t\n\r\f]{2,}|[\t\n\r\f]/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/[ \t\n\r\f]+/g, ' ');
    });
  }

  function makeHelper(code, doc) {
    const clean = normalizeTags(stripComments(code));
    const win = doc.defaultView;
    const h = {
      code: code,                 // Originalcode
      clean: clean,               // Code ohne Kommentare
      lc: clean.toLowerCase(),    // ohne Kommentare, kleingeschrieben
      doc: doc,                   // gerendertes Dokument
      $: function (s) { try { return doc.querySelector(s); } catch (e) { return null; } },
      $$: function (s) { try { return Array.prototype.slice.call(doc.querySelectorAll(s)); } catch (e) { return []; } },
      text: function (s) { const e = h.$(s); return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; },
      attr: function (s, n) { const e = h.$(s); return e ? e.getAttribute(n) : null; },
      css: function (s, p) { const e = h.$(s); return e ? win.getComputedStyle(e).getPropertyValue(p).trim() : ''; },
      // Vergleicht den berechneten CSS-Wert mit einem erwarteten Wert (z. B. 'red', '20px', 'center')
      cssIs: function (s, p, expected) {
        const e = h.$(s); if (!e) return false;
        const actual = win.getComputedStyle(e).getPropertyValue(p).trim();
        const ref = doc.createElement(e.tagName);
        ref.style.setProperty(p, expected, 'important');
        // absolut positioniert → verändert Flex-/Grid-Layouts der Geschwister nicht
        if (!/^(display|position|float|top|left|right|bottom)$/.test(p)) {
          ref.style.setProperty('position', 'absolute', 'important');
          ref.style.setProperty('visibility', 'hidden', 'important');
        }
        (e.parentNode || doc.body || doc.documentElement).appendChild(ref);
        const want = win.getComputedStyle(ref).getPropertyValue(p).trim();
        ref.remove();
        return actual === want;
      },
      opens: function (tag) { return (clean.match(new RegExp('<' + esc(tag) + '(\\s[^>]*)?/?>', 'gi')) || []).length; },
      closes: function (tag) { return (clean.match(new RegExp('</' + esc(tag) + '\\s*>', 'gi')) || []).length; },
      balanced: function (tag) { const o = h.opens(tag); return o > 0 && o === h.closes(tag); },
      raw: function (re) { return re.test(clean); },
      hasComment: function () { return /<!--[\s\S]*?-->/.test(code); }
    };
    return h;
  }

  let frame = null;
  function getFrame() {
    if (frame && frame.isConnected) return frame;
    frame = document.createElement('iframe');
    frame.setAttribute('aria-hidden', 'true');
    frame.setAttribute('tabindex', '-1');
    frame.style.cssText = 'position:fixed;left:-20000px;top:0;width:1000px;height:700px;border:0;visibility:hidden;';
    document.body.appendChild(frame);
    return frame;
  }

  let counter = 0;
  function render(code) {
    return new Promise(function (resolve) {
      const f = getFrame();
      let done = false;
      const finish = function () {
        if (done) return; done = true;
        setTimeout(function () { resolve(f.contentDocument); }, 30);
      };
      f.onload = finish;
      setTimeout(finish, 3000);
      // eindeutiger Kommentar am Ende erzwingt ein Neuladen
      f.srcdoc = code + '\n<!--qc' + (counter++) + '-->';
    });
  }

  async function run(level, code) {
    const doc = await render(code);
    collapseWhitespace(doc);
    const h = makeHelper(code, doc);
    const results = level.checks.map(function (c) {
      let ok = false, error = null;
      try { ok = !!c.test(h); } catch (e) { ok = false; error = String(e && e.message || e); }
      return { label: c.label, ok: ok, error: error };
    });
    return { passed: results.every(function (r) { return r.ok; }), results: results };
  }

  window.QuestChecker = { run: run, render: render, makeHelper: makeHelper };
})();
