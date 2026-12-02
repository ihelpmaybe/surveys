(() => {
  const params = new URLSearchParams(location.search);
  const SPEC_URL = params.get("spec") || "questions.json";
  const STORAGE_KEY = "bn-local-" + (SPEC_URL.replace(/[^\w.-]+/g, "_")) + "-v3";
  let spec = null;
  let rubric = null;
  let sectionIndex = 0;
  const answers = loadAnswers();

  const el = {
    title: document.getElementById("title"),
    description: document.getElementById("description"),
    progress: document.getElementById("progress"),
    form: document.getElementById("form"),
    actions: document.getElementById("actions"),
    btnBack: document.getElementById("btnBack"),
    btnSkip: document.getElementById("btnSkip"),
    btnNext: document.getElementById("btnNext"),
    btnSubmit: document.getElementById("btnSubmit"),
    btnDownload: document.getElementById("btnDownload"),
    err: document.getElementById("err"),
    toast: document.getElementById("toast"),
  };

  function loadAnswers() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function saveAnswers() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function isFilled(v) {
    if (Array.isArray(v)) return v.length > 0;
    return Boolean(String(v || "").trim());
  }

  function answeredCount() {
    let n = 0;
    for (const [k, v] of Object.entries(answers)) {
      if (k.endsWith("__other")) continue;
      if (isFilled(v)) n += 1;
    }
    return n;
  }

  function totalQuestions() {
    return spec.sections.reduce(
      (acc, s) => acc + s.items.filter((i) => i.type !== "header" && i.id).length,
      0
    );
  }

  function anyAnswered(ids) {
    return (ids || []).some((id) => isFilled(answers[id]));
  }

  function scoreEligibility() {
    if (!rubric) return { tier: "unknown", intro_eligible: false, flags: {} };
    const perm = rubric.contact_permission || {};
    const okRaw = String(answers[perm.id] || "").trim();
    const contactOk = Boolean(okRaw) && !(perm.block_values || []).includes(okRaw);
    const hasChannel = anyAnswered(rubric.any_contact);
    const hasDemand = anyAnswered(rubric.any_demand);
    const hasSupply = anyAnswered(rubric.any_supply);
    const hasAvail = anyAnswered(rubric.any_availability);
    const boosts = (rubric.boosts || []).filter((id) => isFilled(answers[id]));
    let tier;
    if (!contactOk || !hasChannel) tier = "park";
    else if (!(hasDemand && hasSupply) || !hasAvail) tier = "thin";
    else if (boosts.length) tier = "strong";
    else tier = "intro_eligible";
    return {
      tier,
      intro_eligible: tier === "intro_eligible" || tier === "strong",
      flags: { contact_ok: contactOk, has_channel: hasChannel, has_demand: hasDemand, has_supply: hasSupply, has_availability: hasAvail, boosts },
    };
  }

  function renderItem(item) {
    if (item.type === "header") {
      return `<div class="header-block item"><div class="item-title">${escapeHtml(item.title)}</div></div>`;
    }
    const help = item.help ? `<div class="item-help">${escapeHtml(item.help)}</div>` : "";
    const val = answers[item.id];
    if (item.type === "short") {
      return `<div class="item"><div class="item-title">${escapeHtml(item.title)}</div>${help}<input type="text" name="${item.id}" value="${escapeHtml(val || "")}" /></div>`;
    }
    if (item.type === "long") {
      return `<div class="item"><div class="item-title">${escapeHtml(item.title)}</div>${help}<textarea name="${item.id}">${escapeHtml(val || "")}</textarea></div>`;
    }
    if (item.type === "scale") {
      const min = item.min ?? 1;
      const max = item.max ?? 5;
      let radios = "";
      for (let i = min; i <= max; i++) {
        const checked = String(val) === String(i) ? "checked" : "";
        radios += `<label class="choice"><input type="radio" name="${item.id}" value="${i}" ${checked}/> ${i}</label>`;
      }
      return `<div class="item"><div class="item-title">${escapeHtml(item.title)}</div>${help}<div class="scale-row">${radios}</div></div>`;
    }
    if (item.type === "mc" || item.type === "cb") {
      const selected = item.type === "cb" ? (Array.isArray(val) ? val : []) : null;
      const choices = (item.choices || [])
        .map((c) => {
          const checked = item.type === "cb" ? (selected.includes(c) ? "checked" : "") : val === c ? "checked" : "";
          const input =
            item.type === "cb"
              ? `<input type="checkbox" name="${item.id}" value="${escapeHtml(c)}" ${checked}/>`
              : `<input type="radio" name="${item.id}" value="${escapeHtml(c)}" ${checked}/>`;
          return `<label class="choice">${input} <span>${escapeHtml(c)}</span></label>`;
        })
        .join("");
      const other =
        item.type === "cb" && item.other
          ? `<div class="other-row"><input type="text" name="${item.id}__other" placeholder="Other…" value="${escapeHtml(answers[item.id + "__other"] || "")}" /></div>`
          : "";
      const grid = (item.choices || []).length >= 4 ? "choice-grid" : "";
      return `<div class="item"><div class="item-title">${escapeHtml(item.title)}</div>${help}<div class="${grid}">${choices}${other}</div></div>`;
    }
    return "";
  }

  function collectSection(section) {
    for (const item of section.items) {
      if (!item.id) continue;
      if (item.type === "short" || item.type === "long") {
        const node = el.form.querySelector(`[name="${item.id}"]`);
        answers[item.id] = node ? node.value.trim() : "";
      } else if (item.type === "mc" || item.type === "scale") {
        const picked = el.form.querySelector(`input[name="${item.id}"]:checked`);
        answers[item.id] = picked ? picked.value : "";
      } else if (item.type === "cb") {
        answers[item.id] = [...el.form.querySelectorAll(`input[name="${item.id}"]:checked`)].map((n) => n.value);
        if (item.other) {
          const o = el.form.querySelector(`[name="${item.id}__other"]`);
          answers[item.id + "__other"] = o ? o.value.trim() : "";
        }
      }
    }
    saveAnswers();
  }

  function render() {
    const section = spec.sections[sectionIndex];
    const total = totalQuestions();
    const filled = answeredCount();
    const elig = scoreEligibility();
    const pct = total ? Math.min(100, Math.round((filled / total) * 100)) : 0;
    el.progress.innerHTML =
      `Section ${sectionIndex + 1}/${spec.sections.length} · ${filled}/${total} · ${escapeHtml(elig.tier)}` +
      `<span class="progress-bar" style="--pct:${pct}%"><i></i></span>`;
    el.form.innerHTML = `<section class="card">
      <h2>${escapeHtml(section.title)}</h2>
      ${section.items.map(renderItem).join("")}
    </section>`;
    el.actions.hidden = false;
    el.btnBack.disabled = sectionIndex === 0;
    el.btnSkip.hidden = false;
    el.btnSkip.textContent = sectionIndex === spec.sections.length - 1 ? "Stay" : "Skip →";
    el.btnNext.hidden = sectionIndex === spec.sections.length - 1;
    el.btnSubmit.hidden = false;
    el.btnDownload.hidden = true;
    el.err.textContent = "";
    el.toast.textContent = "";
  }

  function go(delta) {
    collectSection(spec.sections[sectionIndex]);
    sectionIndex = Math.max(0, Math.min(spec.sections.length - 1, sectionIndex + delta));
    render();
    window.scrollTo(0, 0);
  }

  function submitLocal() {
    collectSection(spec.sections[sectionIndex]);
    const eligibility = scoreEligibility();
    const kind = (spec.id || "").includes("heartbeat")
      ? "heartbeat"
      : (spec.id || "").includes("project")
        ? "project"
        : "baseline";
    const payload = {
      formId: spec.id,
      title: spec.title,
      kind,
      submittedAt: new Date().toISOString(),
      answeredApprox: answeredCount(),
      catalogSize: totalQuestions(),
      eligibility,
      ingest: { dropInto: "surveys/builder-network/inbox/incoming/" },
      answers,
    };
    localStorage.setItem(STORAGE_KEY + "-last", JSON.stringify(payload));
    el.toast.textContent = `Saved · tier ${eligibility.tier} · download JSON → inbox/incoming`;
    el.btnDownload.hidden = false;
    el.btnDownload.onclick = () => {
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `bn-${kind}-${eligibility.tier}-${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
    };
  }

  el.btnBack.addEventListener("click", () => go(-1));
  el.btnSkip.addEventListener("click", () => {
    if (sectionIndex < spec.sections.length - 1) go(1);
  });
  el.btnNext.addEventListener("click", () => go(1));
  el.btnSubmit.addEventListener("click", submitLocal);

  Promise.all([
    fetch(SPEC_URL + (SPEC_URL.includes("?") ? "&" : "?") + "ts=" + Date.now()).then((r) => {
      if (!r.ok) throw new Error("Could not load " + SPEC_URL);
      return r.json();
    }),
    fetch("match-rubric.json?ts=" + Date.now())
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null),
  ])
    .then(([data, rub]) => {
      spec = data;
      rubric = rub;
      el.title.textContent = spec.title;
      el.description.textContent = spec.description || "";
      render();
    })
    .catch((e) => {
      el.title.textContent = "Local draft";
      el.err.textContent = String(e.message || e);
    });
})();
