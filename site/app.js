(() => {
  const wallRoot = document.getElementById("catalog-root");
  const loading = document.getElementById("loading");
  const totalEl = document.getElementById("total-count");
  const matchEl = document.getElementById("match-count");
  const emptyEl = document.getElementById("no-match");
  const qEl = document.getElementById("q");

  const THEME_KEY = "surveys-theme";
  const THEMES = {
    pulse: {
      mark: "./assets/pulsechain.png",
      eyebrow: "PulseChain",
      label: "Switch to HEX theme",
    },
    hex: {
      mark: "./assets/hex-mark.png",
      eyebrow: "HEX",
      label: "Switch to PulseChain theme",
    },
  };

  function escapeHtml(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function cardHtml(item, featured) {
    const isFace = item.group === "face";
    const kindPill = isFace
      ? `<span class="pill face">Face</span>`
      : `<span class="pill network">Network</span>`;
    const rankPill =
      item.rank != null
        ? `<span class="pill rank">#${escapeHtml(item.rank)}</span>`
        : "";
    const featuredClass = featured ? " is-x-group" : "";
    const hay = `${item.name || ""} ${item.desc || ""} ${item.id || ""}`.toLowerCase();
    return (
      `<a class="chat${featuredClass}" href="${escapeHtml(item.href)}" target="_blank" rel="noopener noreferrer" data-hay="${escapeHtml(hay)}">` +
      `<span class="chat-fill" aria-hidden="true"><span class="chat-fill-wave"></span></span>` +
      `<span class="chat-face">` +
      `<span class="body">` +
      `<span class="name">${escapeHtml(item.name)}</span>` +
      (item.desc ? `<span class="desc">${escapeHtml(item.desc)}</span>` : "") +
      `<span class="row">${kindPill}${rankPill}<span class="pill">Form</span></span>` +
      `</span></span></a>`
    );
  }

  function render(catalog) {
    const sections = Array.isArray(catalog.sections) ? catalog.sections : [];
    totalEl.textContent = (catalog.count || 0) + " surveys";
    const parts = [];
    for (const sec of sections) {
      const items = Array.isArray(sec.items) ? sec.items : [];
      if (!items.length) continue;
      parts.push(
        `<section class="section" data-section="${escapeHtml(sec.id)}">` +
          `<h2>${escapeHtml(sec.title)}</h2>` +
          `<div class="grid">`
      );
      items.forEach((item, i) => {
        const featured = sec.id === "start" && i < 2;
        parts.push(cardHtml(item, featured));
      });
      parts.push(`</div></section>`);
    }
    wallRoot.innerHTML = parts.join("");
    if (loading) loading.hidden = true;
  }

  function applyFilter(q) {
    const needle = String(q || "").trim().toLowerCase();
    const cards = wallRoot.querySelectorAll(".chat");
    let shown = 0;
    cards.forEach((el) => {
      const hay = el.getAttribute("data-hay") || "";
      const ok = !needle || hay.includes(needle);
      el.hidden = !ok;
      if (ok) shown++;
    });
    wallRoot.querySelectorAll(".section").forEach((sec) => {
      const any = sec.querySelector(".chat:not([hidden])");
      sec.hidden = !any;
    });
    if (needle) {
      matchEl.textContent = shown + " match" + (shown === 1 ? "" : "es");
      emptyEl.hidden = shown > 0;
    } else {
      matchEl.textContent = "";
      emptyEl.hidden = true;
    }
  }

  async function load() {
    try {
      const res = await fetch("./catalog.json", { cache: "no-cache" });
      if (!res.ok) throw new Error("catalog " + res.status);
      const catalog = await res.json();
      render(catalog);
      applyFilter(qEl && qEl.value);
    } catch (_) {
      if (loading) loading.textContent = "Could not load catalog.json.";
      totalEl.textContent = "Catalog failed";
    }
  }

  function applyTheme(theme) {
    const next = theme === "hex" ? "hex" : "pulse";
    const cfg = THEMES[next];
    document.documentElement.setAttribute("data-theme", next);
    const mark = document.getElementById("theme-mark");
    const btn = document.getElementById("theme-toggle");
    const eyebrow = document.getElementById("theme-eyebrow");
    if (mark) mark.src = cfg.mark;
    if (eyebrow) eyebrow.textContent = cfg.eyebrow;
    if (btn) {
      btn.setAttribute("aria-pressed", next === "hex" ? "true" : "false");
      btn.setAttribute("aria-label", cfg.label);
      btn.title = cfg.label;
    }
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (_) {}
  }

  function initTheme() {
    let saved = "pulse";
    try {
      saved = localStorage.getItem(THEME_KEY) || "pulse";
    } catch (_) {}
    applyTheme(saved);
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme") === "hex" ? "hex" : "pulse";
      applyTheme(cur === "hex" ? "pulse" : "hex");
    });
  }

  function initDonate() {
    const fallback = "0x64fB4919D9336a059cbD5F4428E319d0F232F64d";
    const addrEl = document.getElementById("addr");
    const copyBtn = document.getElementById("copy");
    const statusEl = document.getElementById("donate-status");
    if (!addrEl || !copyBtn) return;
    let addr = fallback;
    function short(a) {
      return a.slice(0, 6) + "…" + a.slice(-4);
    }
    function setAddr(a) {
      addr = a;
      addrEl.textContent = short(a);
      addrEl.title = a;
      if (statusEl) statusEl.textContent = "Donate address ready";
    }
    setAddr(fallback);
    const resolve =
      typeof ihmbResolveDonate === "function"
        ? ihmbResolveDonate()
        : Promise.resolve({ address: fallback });
    resolve
      .then((tip) => {
        if (tip && tip.address) setAddr(String(tip.address));
      })
      .catch(() => {
        if (statusEl) statusEl.textContent = "Using packaged donate address";
      });
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(addr);
        copyBtn.textContent = "Copied";
        if (statusEl) statusEl.textContent = "Address copied";
        setTimeout(() => {
          copyBtn.textContent = "Copy";
        }, 1400);
      } catch (_) {
        copyBtn.textContent = "Copy failed";
        if (statusEl) statusEl.textContent = "Copy failed — select the address manually";
        setTimeout(() => {
          copyBtn.textContent = "Copy";
        }, 1800);
      }
    });
  }

  if (qEl) qEl.addEventListener("input", () => applyFilter(qEl.value));
  initTheme();
  initDonate();
  load();
})();
