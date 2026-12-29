// Solo organiza la pantalla: mueve los mismos botones (conservan sus funciones).
(function () {
  const $ = (id) => document.getElementById(id);
  const view = $("sales-view-ventas");
  const body = $("sales-body");
  const total = $("sales-total");
  if (!view || !body || !total || $("vx-resumen")) return;

  const el = (tag, id, html) => Object.assign(document.createElement(tag), { id, innerHTML: html || "" });
  const move = (target, ...ids) => ids.forEach((id) => { if ($(id)) target.appendChild($(id)); });

  const panel = el("aside", "vx-resumen",
    '<p class="vx-label">Total de la venta</p><p id="vx-total"></p><div id="vx-finanzas"></div>' +
    '<p class="vx-label">Cobro</p><div id="vx-cobro" class="vx-par"></div><div id="vx-fin"></div>' +
    '<details><summary>Más opciones</summary><div id="vx-mas"></div></details>');
  view.appendChild(panel);
  move($("vx-finanzas"), "sales-finance-summary");
  move($("vx-cobro"), "sales-btn-set-discount", "sales-btn-add-advance", "sales-iva-toggle", "sales-card-toggle");
  move($("vx-fin"), "sales-print", "sales-close");
  move($("vx-mas"), "sales-oil-reminder", "sales-maintenance-services", "sales-special-notes", "sales-configure-post-service");

  const table = body.closest("table");
  const head = el("div", "vx-items-head", "<h3>Productos y servicios</h3>");
  table.parentElement.insertBefore(head, table);
  move(head, "sales-add-unified");

  const sync = () => { $("vx-total").textContent = total.textContent.trim() || "$ 0"; };
  new MutationObserver(sync).observe(total, { childList: true, characterData: true, subtree: true });
  sync();
  // Plegables: detalle del cobro, cotizaciones y orden de trabajo
  const fold = (node, title) => {
    if (!node) return;
    const d = el("details", "", "<summary>" + title + "</summary>");
    d.className = "vx-fold";
    node.parentElement.insertBefore(d, node);
    d.appendChild(node);
  };
  fold($("sales-finance-summary"), "Ver detalle del cobro");
  fold($("sv-quote-mini"), "Cotizaciones");
  fold($("sv-wo-card"), "Orden de trabajo");
  view.classList.add("vx");
})();