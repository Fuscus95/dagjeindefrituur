function renderExcursion(excursion, guide) {
  const renderBlocks = (blocks = []) => blocks.map((block) => {
    if (block.type === "heading") return `<h2${block.first ? "" : ' style="margin-top:46px;"'}>${block.text}</h2>`;
    if (block.type === "p") return `<p>${block.html}</p>`;
    if (block.type === "notice") return `<div class="notice">${block.html}</div>`;
    if (block.type === "checklist") return `<div class="checklist">${block.items.map((item) => `<div class="checkitem"><span>✓</span><div>${item}</div></div>`).join("")}</div>`;
    return "";
  }).join("");

  const labels = {
    "antwerpen": "Antwerpen", "limburg": "Limburg", "oost-vlaanderen": "Oost-Vlaanderen",
    "west-vlaanderen": "West-Vlaanderen", "vlaams-brabant": "Vlaams-Brabant",
    "waals-brabant": "Waals-Brabant", "henegouwen": "Henegouwen", "luik": "Luik",
    "luxemburg": "Luxemburg", "namen": "Namen", "vogels": "Vogels",
    "zoogdieren": "Zoogdieren", "vlinders": "Vlinders", "planten": "Planten",
    "insecten-en-meer": "Insecten & meer", "reptielen-en-amfibieen": "Reptielen & amfibieën",
    "astronomie": "Astronomie", "beginnersexcursie": "Beginnersexcursie"
  };
  const automaticPractical = [
    guide ? ["Gids", `<a href="${guide.href}">${guide.name}</a>`] : null,
    ["Duur", excursion.duration],
    ["Provincie", labels[excursion.province] || excursion.province],
    ["Categorie", String(excursion.category || "").split(/\s+/).filter(Boolean).map((x) => labels[x] || x).join(" · ")],
    ["Regio", excursion.region]
  ].filter(Boolean);
  const practicalRows = [...automaticPractical, ...(excursion.detail.practical || [])];
  const practical = practicalRows.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("");
  const route = (excursion.detail.route || []).map((step, index) => `<div class="route-step"><div class="step-num">${index + 1}</div><div><strong>${step.title}</strong><p>${step.text}</p></div></div>`).join("");
  const closing = excursion.detail.closing || {
    eyebrow: "Terug naar het overzicht",
    title: "Nog niet genoeg veldwerk?",
    text: "Bekijk de andere frituurexcursies en vergelijk gidsen, provincies, vogelgebieden en snackhabitats door heel België."
  };

  const related = (excursion.detail.related || []).map(({ href, label }) => `<li><a href="${href}">${label}</a></li>`).join("");

  return `
    <section class="subhero">
      <div class="container subhero-content">
        <div class="breadcrumbs"><a href="/">Home</a> / <a href="/#excursies">Excursies</a> / <span>${excursion.title}</span></div>
        <p class="eyebrow">${excursion.hero.eyebrow}</p>
        <h1>${excursion.title}</h1>
        <p class="subhero-copy">${excursion.hero.intro}</p>
      </div>
    </section>

    <section class="section">
      <div class="container split">
        <div class="content">
          <p class="eyebrow dark">Over deze excursie</p>
          ${renderBlocks(excursion.detail.contentBlocks)}
        </div>
        <aside class="info-box">
          <p class="eyebrow">Praktische gegevens</p>
          <dl>${practical}</dl>
        </aside>
      </div>
    </section>

    ${route ? `
    <section class="section alt">
      <div class="container">
        <p class="eyebrow dark">Indicatieve route</p>
        <h2>${excursion.detail.routeHeading || "Verloop van de excursie"}</h2>
        <div class="route-steps">${route}</div>
      </div>
    </section>` : ""}

${guide ? `
    <section class="section excursion-guide-section">
      <div class="container">
        <div class="excursion-guide-card">
          <img src="${guide.image}" alt="${guide.name} - gids bij Dagje in de Frituur" loading="lazy" decoding="async">
          <div>
            <p class="eyebrow dark">Uw hoogst noodzakelijke gids</p>
            <h2>${guide.name}</h2>
            <p class="excursion-guide-specialty">${guide.specialty}</p>
            <p>${guide.tagline}</p>
            <a class="btn btn-primary" href="${guide.href}">Meer over ${guide.name} →</a>
          </div>
        </div>
      </div>
    </section>` : ""}

    ${related ? `
    <section class="section alt">
      <div class="container">
        <h2>Verder vogelkijken</h2>
        <ul>${related}</ul>
      </div>
    </section>` : ""}

    <section class="section">
      <div class="container narrow center">
        <p class="eyebrow dark">${closing.eyebrow}</p>
        <h2>${closing.title}</h2>
        <p style="color:var(--muted);font-size:18px;">${closing.text}</p>
        <a class="btn btn-primary" href="/#excursies">Alle excursies</a>
      </div>
    </section>`;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = renderExcursion;
} else {
  (() => {
    const root = document.querySelector("#excursion-page");
    if (!root || !Array.isArray(window.EXCURSIONS)) return;

    const guideById = (id) => Array.isArray(window.GUIDES) ? window.GUIDES.find((guide) => guide.id === id) : null;

    const slug = document.body.dataset.excursionSlug || new URLSearchParams(location.search).get("slug");
    const excursion = window.EXCURSIONS.find((item) => item.slug === slug);

    if (!excursion || !excursion.detail) {
      root.innerHTML = `<section class="section"><div class="container narrow center"><h1>Excursie niet gevonden</h1><p>Voor deze excursie is nog geen modulaire detailinhoud toegevoegd.</p><a class="btn btn-primary" href="/#excursies">Alle excursies</a></div></section>`;
      return;
    }

    const setMeta = (selector, attribute, value) => {
      const el = document.querySelector(selector);
      if (el && value) el.setAttribute(attribute, value);
    };

    const ensureMeta = (selector, attrs) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement("meta");
        document.head.appendChild(el);
      }
      Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
    };

    const setJsonLd = (id, data) => {
      let script = document.querySelector(`#${id}`);
      if (!script) {
        script = document.createElement("script");
        script.type = "application/ld+json";
        script.id = id;
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(data);
    };

    if (excursion.seo) {
      document.title = excursion.seo.title || excursion.title;
      setMeta('meta[name="description"]', "content", excursion.seo.description);
      setMeta('link[rel="canonical"]', "href", excursion.seo.canonical);
      setMeta('meta[property="og:title"]', "content", excursion.seo.ogTitle || excursion.seo.title || excursion.title);
      setMeta('meta[property="og:description"]', "content", excursion.seo.ogDescription || excursion.seo.description);
      setMeta('meta[property="og:url"]', "content", excursion.seo.canonical);
      ensureMeta('meta[name="twitter:card"]', { name: "twitter:card", content: "summary" });
      ensureMeta('meta[name="twitter:title"]', { name: "twitter:title", content: excursion.seo.ogTitle || excursion.seo.title || excursion.title });
      ensureMeta('meta[name="twitter:description"]', { name: "twitter:description", content: excursion.seo.ogDescription || excursion.seo.description || "" });
    }

    const guide = guideById(excursion.guideId);

    setJsonLd("excursion-structured-data", {
      "@context": "https://schema.org",
      "@type": "TouristTrip",
      name: excursion.title,
      description: excursion.seo?.description || excursion.hero?.intro || "",
      url: excursion.seo?.canonical || location.href,
      touristType: "Vogelkijken en frituurcultuur",
      itinerary: {
        "@type": "ItemList",
        itemListElement: (excursion.detail.route || []).map((step, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: step.title,
          description: step.text
        }))
      }
    });
    if (!root.querySelector("h1")) root.innerHTML = renderExcursion(excursion, guide);
  })();
}
