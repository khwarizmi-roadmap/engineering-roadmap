/* ==========================================================
   progress.js — Person 5 (Progress Tracking)
   - Adds/handles "Mark as Completed" on every .skill-card
   - Saves completed skill IDs in localStorage
   - Updates .progress-bar / .progress-text
   Uses data-skill-id as-is. Never renames IDs or classes.
   ========================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'roadmapCompletedSkills'; // agreed key
  var LABEL_TODO = 'Mark as Completed';
  var LABEL_DONE = 'Completed \u2713';

  var completed = load();

  /* ---------- Storage ---------- */
  function load() {
    try {
      var data = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return new Set(Array.isArray(data) ? data : []);
    } catch (e) {
      return new Set();
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(completed)));
    } catch (e) { /* storage blocked: keep working in memory */ }
  }

  /* ---------- Helpers ---------- */
  function getCards() {
    return document.querySelectorAll('.skill-card[data-skill-id]');
  }

  function setText(el, value) {
    if (el.textContent !== value) el.textContent = value;
  }

  /* ---------- Button on each card ---------- */
  function ensureButton(card) {
    var btn = card.querySelector('.complete-btn');
    if (!btn) {
      btn = document.createElement('button');
      btn.className = 'complete-btn';
      btn.type = 'button';
      btn.textContent = LABEL_TODO;
      card.appendChild(btn);
    }
    return btn;
  }

  function applyCardState(card) {
    var id = card.getAttribute('data-skill-id');
    var done = completed.has(id);
    var btn = ensureButton(card);

    card.classList.toggle('is-completed', done);
    btn.classList.toggle('is-completed', done);
    btn.setAttribute('aria-pressed', String(done));
    setText(btn, done ? LABEL_DONE : LABEL_TODO);
  }

  /* ---------- Progress panel ---------- */
  function ensurePanel() {
    var bar = document.querySelector('.progress-bar');
    var text = document.querySelector('.progress-text');
    var panel = document.querySelector('.progress-panel');

    if (!bar || !text) {
      panel = document.createElement('div');
      panel.className = 'progress-panel';

      text = text || document.createElement('p');
      text.classList.add('progress-text');
      bar = bar || document.createElement('div');
      bar.classList.add('progress-bar');

      panel.appendChild(text);
      panel.appendChild(bar);

      var container = document.querySelector('.roadmap-container');
      if (container) {
        container.insertBefore(panel, container.firstChild);
      } else if (getCards().length) {
        var first = getCards()[0];
        first.parentNode.insertBefore(panel, first);
      } else {
        return null;
      }
    }

    var fill = bar.querySelector('.progress-fill');
    if (!fill) {
      fill = document.createElement('span');
      fill.className = 'progress-fill';
      bar.appendChild(fill);
    }

    bar.setAttribute('role', 'progressbar');
    bar.setAttribute('aria-valuemin', '0');
    bar.setAttribute('aria-valuemax', '100');

    return { panel: panel || bar.closest('.progress-panel'), bar: bar, text: text, fill: fill };
  }

  function updateProgress() {
    var ui = ensurePanel();
    if (!ui) return;

    var cards = Array.from(getCards()).filter(function(card) {
    return !card.closest('[hidden]');
});
    var total = cards.length;
    var done = 0;
    cards.forEach(function (c) {
      if (completed.has(c.getAttribute('data-skill-id'))) done++;
    });
    var percent = total ? Math.round((done / total) * 100) : 0;

    setText(ui.text, done + ' / ' + total + ' skills completed \u2014 ' + percent + '%');
    if (ui.fill.style.width !== percent + '%') ui.fill.style.width = percent + '%';
    ui.bar.setAttribute('aria-valuenow', String(percent));
    if (ui.panel) {
      ui.panel.classList.toggle('is-complete', total > 0 && done === total);
      ui.panel.setAttribute('data-percent', String(percent));
      ui.panel.style.setProperty('--p', String(percent));
    }
  }

  /* ---------- Per-major progress: groups cards under each <h2> ---------- */
  function updateMajors() {
    var nodes = document.querySelectorAll('h2, .skill-card[data-skill-id]');
    var groups = [], cur = null;
    nodes.forEach(function (n) {
      if (n.tagName === 'H2') {
        cur = { heading: n, total: 0, done: 0 };
        groups.push(cur);
      } else if (cur) {
        cur.total++;
        if (completed.has(n.getAttribute('data-skill-id'))) cur.done++;
      }
    });
    groups.forEach(function (g) {
      if (!g.total) return;
      var el = g.heading.nextElementSibling;
      if (!el || !el.classList.contains('major-progress')) {
        el = document.createElement('div');
        el.className = 'major-progress';
        el.innerHTML = '<span class="major-progress-text"></span>' +
          '<span class="major-progress-track"><span class="major-progress-fill"></span></span>';
        g.heading.insertAdjacentElement('afterend', el);
      }
      var pct = Math.round((g.done / g.total) * 100);
      setText(el.querySelector('.major-progress-text'), g.done + ' / ' + g.total + ' \u00b7 ' + pct + '%');
      var fill = el.querySelector('.major-progress-fill');
      if (fill.style.width !== pct + '%') fill.style.width = pct + '%';
      el.classList.toggle('is-complete', g.done === g.total);
    });
  }

  /* ---------- Warn once about duplicated skill IDs (they would toggle together) ---------- */
  var warned = {};
  function checkDuplicates() {
    var seen = {};
    getCards().forEach(function (c) {
      var id = c.getAttribute('data-skill-id');
      if (seen[id] && !warned[id]) {
        warned[id] = true;
        console.warn('[progress] duplicate data-skill-id: ' + id);
      }
      seen[id] = true;
    });
  }

  function refresh() {
    getCards().forEach(applyCardState);
    updateProgress();
    updateMajors();
    checkDuplicates();
  }

  /* ---------- Celebration sparks (palette colors only) ---------- */
  function burst(el, big) {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var r = el.getBoundingClientRect();
    var vars = ['--color-celadon', '--color-columbia', '--color-periwinkle', '--color-primary', '--color-text'];
    var n = big ? 44 : 16;
    for (var i = 0; i < n; i++) {
      var s = document.createElement('span');
      var a = Math.random() * Math.PI * 2;
      var d = (big ? 120 : 55) + Math.random() * (big ? 220 : 70);
      s.className = 'spark';
      s.style.left = (r.left + r.width / 2) + 'px';
      s.style.top = (r.top + r.height / 2) + 'px';
      s.style.background = 'var(' + vars[i % vars.length] + ')';
      s.style.setProperty('--dx', Math.cos(a) * d + 'px');
      s.style.setProperty('--dy', Math.sin(a) * d + 'px');
      s.addEventListener('animationend', function () { this.remove(); });
      document.documentElement.appendChild(s);
    }
  }

  /* ---------- Click handling (works for cards and the modal) ---------- */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.complete-btn');
    if (!btn) return;

    var owner = btn.closest('[data-skill-id]');
    if (!owner) return;

    e.stopPropagation(); // do not trigger the card click (details modal)

    var id = owner.getAttribute('data-skill-id');
    if (completed.has(id)) completed.delete(id);
    else completed.add(id);

    save();
    refresh();

    if (completed.has(id)) {
      btn.classList.add('just-completed');
      burst(btn, false);
      var panel = document.querySelector('.progress-panel');
      if (panel && panel.classList.contains('is-complete')) burst(panel, true);
      btn.addEventListener('animationend', function () {
        btn.classList.remove('just-completed');
      }, { once: true });
    }

    document.dispatchEvent(new CustomEvent('skill:progress', {
      detail: { id: id, completed: completed.has(id) }
    }));
  }, true);

  /* ---------- Sync between tabs ---------- */
  window.addEventListener('storage', function (e) {
    if (e.key === STORAGE_KEY) {
      completed = load();
      refresh();
    }
  });

  /* ---------- Public API (for Person 3 / Person 4) ---------- */
  window.RoadmapProgress = {
    isCompleted: function (id) { return completed.has(id); },
    refresh: refresh
  };

  /* ---------- Init + react to cards rendered later by js/roadmap.js ---------- */
  var scheduled = false;
  function scheduleRefresh() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      refresh();
    });
  }

  function init() {
    refresh();
    new MutationObserver(scheduleRefresh).observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
