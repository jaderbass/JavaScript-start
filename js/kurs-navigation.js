// Kursnavigation: Kursseiten und Zusatzmaterial werden hier gepflegt.
// Übungsdateien werden automatisch über die Verzeichnisauflistung ermittelt.
// ! Das funktioniert nur mit der Live-Server-Erweiterung von Ritwick Dey

(async () => {
  "use strict";

  const root = new URL("../", document.currentScript.src);

    // ==========================================
  // Konfiguration der Kursnavigation
  // ==========================================

  const config = {
    chapterPattern: /^Kap\d+$/i,
    exerciseFolder: "uebungen",
    extras: [
      "useful-links.html"
    ]
  };

  const extras = config.extras;

  // Natürliche alphabetische Sortierung
  const sortFiles = (a, b) =>
    a.localeCompare(b, "de", {
      numeric: true,
      sensitivity: "base"
    });

  // Relativen Pfad zum Projektstamm ermitteln
  const relativePath = (url) =>
    url.pathname.slice(root.pathname.length);

  // Verzeichnisauflistung einlesen
  async function readDirectory(directory) {
    if (!["http:", "https:"].includes(directory.protocol)) {
      return [];
    }

    try {
      const response = await fetch(directory.href, {
        cache: "no-store"
      });

      if (!response.ok) return [];

      const html = await response.text();

      const listing = new DOMParser()
        .parseFromString(html, "text/html");

      const entries = new Map();

      for (const link of listing.querySelectorAll("a[href]")) {
        const url = new URL(
          link.getAttribute("href"),
          response.url || directory.href
        );

        if (url.origin !== directory.origin) continue;

        if (!url.pathname.startsWith(directory.pathname)) {
          continue;
        }

        const name = url.pathname
          .slice(directory.pathname.length)
          .replace(/\/$/, "");

        // Nur direkte Verzeichniseinträge berücksichtigen
        if (!name || name.includes("/")) continue;

        url.search = "";
        url.hash = "";

        entries.set(url.pathname, url);
      }

      return [...entries.values()];

    } catch (error) {
      console.warn(
        "Verzeichnis konnte nicht gelesen werden:",
        directory.href,
        error
      );

      return [];
    }
  }

  // HTML-Dateien eines Verzeichnisses ermitteln
  async function readHtmlFiles(directory) {
    const entries = await readDirectory(directory);

    return entries
      .filter(url => /\.html?$/i.test(url.pathname))
      .map(relativePath)
      .sort(sortFiles);
  }

  // Kapitelordner automatisch erkennen
  async function loadLessons() {
    const entries = await readDirectory(root);

    const chapters = entries
      .filter(url => {
        const name = decodeURIComponent(
          relativePath(url).replace(/\/$/, "")
        );

        return config.chapterPattern.test(name);
      })
      .map(url => new URL(
        url.href.replace(/\/?$/, "/")
      ))
      .sort((a, b) =>
        sortFiles(a.pathname, b.pathname)
      );

    // Kapitel parallel einlesen
    const results = await Promise.all(
      chapters.map(readHtmlFiles)
    );

    return results.flat();
  }

  // Übungsdateien automatisch ermitteln
  async function loadExercises() {
    const directory = new URL(
      `${config.exerciseFolder}/`,
      root
    );

    return readHtmlFiles(directory);
  }

  // Kursseiten und Übungen parallel laden
  const [lessons, exercises] = await Promise.all([
    loadLessons(),
    loadExercises()
  ]);

  // Aktuelle Seite auch bei fehlender
  // Verzeichnisauflistung berücksichtigen
  const currentPath = relativePath(
    new URL(location.href)
  );

  const pathParts = currentPath.split("/");

  if (
    pathParts.length === 2 &&
    /\.html?$/i.test(currentPath)
  ) {
    const folder = decodeURIComponent(pathParts[0]);

    if (
      config.chapterPattern.test(folder) &&
      !lessons.includes(currentPath)
    ) {
      lessons.push(currentPath);
      lessons.sort(sortFiles);
    }

    if (
      folder === config.exerciseFolder &&
      !exercises.includes(currentPath)
    ) {
      exercises.push(currentPath);
      exercises.sort(sortFiles);
    }
  }

  const isCurrent = (file) =>
    new URL(file, root).pathname === location.pathname;

  // Gruppe der aktuell angezeigten Seite ermitteln
  const sequence = lessons.some(isCurrent)
    ? lessons
    : exercises.some(isCurrent)
      ? exercises
      : extras;

  const currentIndex = sequence.findIndex(isCurrent);

  if (currentIndex === -1) return;

  // Shadow DOM verhindert, dass Selektoren aus den
  // Übungen die Navigation stylen.
  const host = document.createElement("kurs-navigation");
  const shadow = host.attachShadow({ mode: "open" });

  const stylesheet = document.createElement("link");
  stylesheet.rel = "stylesheet";
  stylesheet.href = new URL(
    "css/kurs-navigation.css",
    root
  ).href;

  shadow.append(stylesheet);

  const bar = document.createElement("div");
  bar.className = "bar";

  const nav = document.createElement("nav");
  nav.id = "seiten";
  nav.setAttribute("aria-label", "Kursseiten");

  // Vorwärts- und Rückwärtsnavigation
  function createLink(file, direction, label, arrow) {
    const link = document.createElement(file ? "a" : "span");
    link.className = "step";

    if (file) {
      link.href = new URL(file, root).href;
      link.rel = direction;
      link.title = `${label}: ${file}`;
      link.setAttribute("aria-label", link.title);
    } else {
      link.setAttribute("aria-disabled", "true");
      link.title = direction === "prev"
        ? "Erste Seite"
        : "Letzte Seite";
    }

    const icon = document.createElement("span");
    icon.textContent = arrow;
    icon.setAttribute("aria-hidden", "true");

    const text = document.createElement("span");
    text.className = "step-label";
    text.textContent = label;

    link.append(
      ...(direction === "prev"
        ? [icon, text]
        : [text, icon])
    );

    return link;
  }

  // Auswahlmenü erstellen
  const select = document.createElement("select");
  select.setAttribute(
    "aria-label",
    "Zu einer Kursseite springen"
  );
  select.title = "Seite auswählen";

  // Gruppen des Auswahlmenüs
  const groups = [
    ["Kursseiten", lessons],
    ["Übungen", exercises],
    ["Zusatzmaterial", extras]
  ];

  for (const [label, files] of groups) {
    // Leere Gruppen werden nicht angezeigt.
    if (!files.length) continue;

    const group = document.createElement("optgroup");
    group.label = label;

    for (const file of files) {
      const option = document.createElement("option");

      option.value = new URL(file, root).href;

      option.textContent = decodeURIComponent(
        new URL(file, root).pathname.slice(
          root.pathname.length
        )
      );

      option.selected = isCurrent(file);
      group.append(option);
    }

    select.append(group);
  }

  select.addEventListener("change", () =>
    location.assign(select.value)
  );

  nav.append(
    createLink(
      sequence[currentIndex - 1],
      "prev",
      "Vorige",
      "←"
    ),
    select,
    createLink(
      sequence[currentIndex + 1],
      "next",
      "Nächste",
      "→"
    )
  );

  // Navigation ein- und ausblenden
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.setAttribute("aria-controls", nav.id);

  function updateToggle() {
    toggle.textContent = nav.hidden ? "↔" : "−";

    toggle.title = nav.hidden
      ? "Kursnavigation einblenden"
      : "Kursnavigation ausblenden";

    toggle.setAttribute("aria-label", toggle.title);
    toggle.setAttribute(
      "aria-expanded",
      String(!nav.hidden)
    );
  }

  toggle.addEventListener("click", () => {
    nav.hidden = !nav.hidden;
    updateToggle();
  });

  updateToggle();

  bar.append(nav, toggle);
  shadow.append(bar);
  document.body.append(host);
})();