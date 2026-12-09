/* Renders data/settings.js. Follows the page language (PAGE.lang) and re-renders on "langchange". */
(function () {
  "use strict";
  const D = window.DATA, P = window.PAGE, e = P.esc;
  let cur = D.tools[0].id;
  const L = o => (o ? (o[P.lang()] ?? o.en) : "");
  const fmt = d => { const [y, m, dd] = d.split("-"); return P.lang() === "pt" ? `${dd}/${m}/${y}` : `${dd}/${m}/${y}`; };
  const crumbs = a => `<span class="crumbs">${a.map(x => `<span>${e(x)}</span>`).join('<i aria-hidden="true">›</i>')}</span>`;
  function render() {
    const t = P.t;
    document.getElementById("stamp").textContent = `${t("stamp")}: ${fmt(D.updated)}`;
    document.getElementById("sum").innerHTML =
      `<thead><tr><th>${t("thTool")}</th><th>${t("thWhere")}</th><th>${t("deflt")}</th></tr></thead><tbody>` +
      D.tools.map(x => `<tr class="go" data-id="${x.id}" tabindex="0"><td><b>${e(x.name)}</b><br><span class="muted">${e(x.company)}</span></td><td>${crumbs(L(x.path))}</td><td>${e(L(x.deflt))}<span class="see">${t("see")} ›</span></td></tr>`).join("") + "</tbody>";
    document.getElementById("tabs").innerHTML = D.tools.map(x =>
      `<button role="tab" class="pill" aria-selected="${x.id === cur}" data-id="${x.id}">${e(x.name)}</button>`).join("");
    const x = D.tools.find(y => y.id === cur);
    const src = x.sources.length
      ? `<ul class="src">${x.sources.map(s => `<li><a href="${e(s.url)}" target="_blank" rel="noopener">${e(L(s.label))}</a>${s.quote ? `<blockquote>${e(s.quote)}</blockquote>` : ""}</li>`).join("")}</ul>`
      : `<p class="muted">${t("noSrc")}</p>`;
    document.getElementById("det").innerHTML = `
      <div class="dh"><h3>${e(x.name)}</h3><span class="muted">${e(x.company)}${x.formerly ? ` · ${t("formerly")} ${e(x.formerly)}` : ""}</span><span class="tag">${t("checked")} ${fmt(x.checked)}</span></div>
      <dl class="kv">
        <dt>${t("where")}</dt><dd>${crumbs(L(x.path))}</dd>
        <dt>${t("called")}</dt><dd>«${e(L(x.switchName))}»</dd>
        <dt>${t("deflt")}</dt><dd>${e(L(x.deflt))}</dd>
        <dt>${t("does")}</dt><dd>${e(L(x.does))}</dd>
        <dt>${t("hist")}</dt><dd>${e(L(x.history))}</dd>
        <dt>${t("app")}</dt><dd>${x.app ? crumbs(L(x.app)) + `<br><span class="muted small">${t("appNote")}</span>` : `<span class="muted">${t("appTodo")}</span>`}</dd>
      </dl>
      <div class="shots">${x.imgs.map(i => `<figure><img src="${e(i.src)}" alt="${e(L(i))}" loading="lazy"><figcaption>${e(L(i))}</figcaption></figure>`).join("")}</div>
      <h4>${t("src")}</h4>${src}`;
    document.getElementById("lim").innerHTML = D.limits.map(l => `<li>${e(L(l))}</li>`).join("");
    document.getElementById("chg").innerHTML = D.changes.map(c => `<li><b>${fmt(c.date)}</b> · ${e(L(c))}</li>`).join("");
  }
  function pick(id, scroll) { cur = id; render(); if (scroll) document.getElementById("tabs").scrollIntoView({ behavior: "smooth", block: "start" }); }
  document.addEventListener("click", ev => {
    const b = ev.target.closest("#tabs button"); if (b) return pick(b.dataset.id, false);
    const r = ev.target.closest("tr.go"); if (r) pick(r.dataset.id, true);
  });
  document.addEventListener("keydown", ev => { const r = ev.target.closest && ev.target.closest("tr.go"); if (r && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); pick(r.dataset.id, true); } });
  document.addEventListener("langchange", render);
})();
