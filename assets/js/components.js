const isFrench = document.documentElement.lang.startsWith("fr");
const translate = (nl, fr) => isFrench ? fr : nl;
const localPath = (path) => isFrench ? "/fr" + path : path;
const languageLink = (language, name) => {
  const alternate = document.querySelector(`link[rel="alternate"][hreflang="${language}"]`);
  const url = new URL(alternate?.href || (language === "fr-BE" ? "/fr/" : "/"), location.origin);
  const href = url.pathname + (alternate ? location.hash : "");
  const current = isFrench === (language === "fr-BE") ? ' aria-current="true"' : "";
  return `<a href="${href}" lang="${language}" hreflang="${language}" aria-label="${name}"${current}>${language.slice(0, 2).toUpperCase()}</a>`;
};

const headerHTML = `
<a class="skip-link" href="#main-content">${translate("Ga naar inhoud", "Aller au contenu")}</a>
<header class="site-header">
  <div class="container nav-wrap">

    <a class="brand" href="${localPath("/")}">
      <img class="brand-icon" src="/favicon.png" alt="Dagje in de Frituur">
      <span>
        <strong>Dagje in de Frituur</strong>
        <small>${translate("Belgische natuur- & frituurbeleving", "Nature et friteries en Belgique")}</small>
      </span>
    </a>

    <nav class="language-switch" aria-label="${translate("Taal", "Langue")}">
      ${languageLink("nl-BE", "Nederlands")}
      ${languageLink("fr-BE", "Français")}
    </nav>

    <button
      class="nav-toggle"
      aria-expanded="false"
      aria-controls="main-nav"
      aria-label="${translate("Menu openen", "Ouvrir le menu")}"
    >
      <span></span>
      <span></span>
      <span></span>
    </button>

    <nav
      id="main-nav"
      class="main-nav"
      aria-label="${translate("Hoofdnavigatie", "Navigation principale")}"
    >
      <a href="${localPath("/")}">${translate("Home", "Accueil")}</a>
      <a href="${localPath("/#excursies")}">${translate("Excursies", "Excursions")}</a>
      <a href="${localPath("/gidsen")}">${translate("Gidsen", "Guides")}</a>
      <a href="${localPath("/blog")}">Blog</a>
      <a href="${localPath("/#werkwijze")}">${translate("Werkwijze", "Notre méthode")}</a>
      <a href="${localPath("/#over")}">${translate("Over ons", "À propos")}</a>
    </nav>

  </div>
</header>
`;


const footerHTML = `
<footer class="site-footer">

  <div class="container footer-grid">

    <div class="footer-contact">

      <h2>${translate("ADRES & CONTACT", "ADRESSE ET CONTACT")}</h2>

      <p>
        <strong>Dagje in de Frituur</strong><br>
        Pieter Vanderdoncktdoorgang 69<br>
        ${translate("9000 Gent", "9000 Gand")}<br>
${translate("België", "Belgique")}
      </p>

      <p>
        E-mail:
        <a href="mailto:info@dagjeindefrituur.be">
          info@dagjeindefrituur.be
        </a>
      </p>

     <p>
  <a
    href="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
    target="_blank"
    rel="noopener noreferrer"
  >
    ${translate("Download onze Algemene Voorwaarden", "Télécharger nos conditions générales")}
  </a>
</p>

      <p class="footer-disclaimer">
        ${translate("Dagje in de Frituur is een onafhankelijk parodieproject over vogels, natuurgebieden, frieten en de Belgische frituurcultuur.", "Dagje in de Frituur est un projet parodique indépendant consacré aux oiseaux, aux réserves naturelles, aux frites et à la culture des friteries belges.")}
      </p>

    </div>


    <div class="footer-online">

      <h2>${translate("VIND ONS ONLINE", "RETROUVEZ-NOUS EN LIGNE")}</h2>

      <div class="social-links">

       <a
  href="https://www.facebook.com/birdingbelgium/"
  class="social-button"
  aria-label="${translate("Bezoek Birding Belgium op Facebook", "Retrouver Birding Belgium sur Facebook")}"
  title="${translate("Birding Belgium op Facebook", "Birding Belgium sur Facebook")}"
  target="_blank"
  rel="noopener noreferrer"
>
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M13.5 22v-9h3l.5-3h-3.5V8.1c0-.9.3-1.6 1.7-1.6H17V3.8c-.3 0-1.5-.1-2.8-.1-2.8 0-4.7 1.7-4.7 4.8V10H6.5v3h3v9h4z"
    />
  </svg>
</a>

<a
  href="https://www.instagram.com/sydney_sweeney/"
  class="social-button"
  aria-label="Instagram"
  target="_blank"
  rel="noopener noreferrer"
>
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9zm9.75 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"
    />
  </svg>
</a>

      </div>

    </div>

  </div>


  <div class="container footer-bottom">
    <a href="${localPath("/fotocredits")}">${translate("Fotocredits", "Crédits photos")}</a>

    <span>
      © <span data-year></span> Dagje in de Frituur | ${translate("Ontwikkeld door een dorstige AI met een bedenkelijke ecologische voetafdruk.", "Développé par une IA assoiffée à l’empreinte écologique douteuse.")}
    </span>

   

  </div>

</footer>
`;
const headerTarget = document.getElementById("site-header");
const footerTarget = document.getElementById("site-footer");


if (headerTarget) {
  headerTarget.innerHTML = headerHTML;
}


if (footerTarget) {
  footerTarget.innerHTML = footerHTML;
}
