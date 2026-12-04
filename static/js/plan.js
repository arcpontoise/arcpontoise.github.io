// Site map: fills each <section class="plan-site" data-index="…"> with the
// pages listed in that site's recherche.json, grouped by section (rubrique)
// in the order of the file. Until then, or if the file cannot be read, the
// link to the site's home page written in the HTML stays.
// Built with DOM APIs and textContent only: no HTML string is ever parsed.

(() => {
  "use strict";

  // Long flat lists (the seasons of the palmarès) are shown in columns
  const COLUMNS_FROM = 8;

  function el(tag, attributes = {}, children = []) {
    const node = document.createElement(tag);
    for (const [name, value] of Object.entries(attributes)) {
      node.setAttribute(name, value);
    }
    node.append(...children);
    return node;
  }

  // Only https links are kept from an index: never a javascript: URL
  function safeUrl(value) {
    try {
      const url = new URL(value);
      return url.protocol === "https:" ? url.href : null;
    } catch {
      return null;
    }
  }

  function groups(pages) {
    const byName = new Map();
    for (const page of pages) {
      const adresse = page && safeUrl(page.adresse);
      if (!adresse || typeof page.titre !== "string") {
        continue;
      }
      const name = typeof page.rubrique === "string" ? page.rubrique : "";
      if (!byName.has(name)) {
        byName.set(name, []);
      }
      byName.get(name).push({ titre: page.titre, adresse });
    }
    return byName;
  }

  function fill(section, data) {
    if (!data || data.version !== 1 || !Array.isArray(data.pages)) {
      return;
    }
    const byName = groups(data.pages);
    if (!byName.size) {
      return;
    }
    // Section titles only help when a section holds several pages
    const titled = byName.size > 1 && [...byName.values()].some((pages) => pages.length > 2);
    const parts = [];
    for (const [name, pages] of byName) {
      if (titled && name) {
        parts.push(el("h3", {}, [name]));
      }
      const list = el(
        "ul",
        { class: pages.length >= COLUMNS_FROM ? "plan-liste plan-colonnes" : "plan-liste" },
        pages.map((page) => el("li", {}, [el("a", { href: page.adresse }, [page.titre])])),
      );
      parts.push(list);
    }
    section.querySelector(".plan-liste").replaceWith(...parts);
  }

  function start() {
    for (const section of document.querySelectorAll(".plan-site[data-index]")) {
      fetch(section.dataset.index, { credentials: "omit" })
        .then((response) => (response.ok ? response.json() : null))
        .then((data) => fill(section, data))
        .catch(() => {});
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
