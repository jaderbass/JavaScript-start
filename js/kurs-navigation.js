// Kursnavigation: Die Reihenfolge und die Sprungauswahl werden hier gepflegt.
(() => {
  "use strict";

  const root = new URL("../", document.currentScript.src);
  const lessons = [
    "Kap01/01-einbetten.html",
    "Kap01/02-interaktionen.html",
    "Kap02/01-variablen.html",
    "Kap02/02-zeichen.html",
    "Kap02/03-zahlen.html",
    "Kap02/04-inkdek.html",
    "Kap02/05-if_else.html",
    "Kap02/06-if_confirm.html",
    "Kap02/07-if_verknuepft.html",
    "Kap02/08-if_else_eingabe.html",
    "Kap02/09-if_genau.html",
    "Kap02/10-switch.html",
    "Kap03/01-while.html",
    "Kap03/02-do-while.html",
    "Kap03/03-for.html",
    "Kap03/04-continue-break.html",
    "Kap03/05-array-indiz.html",
    "Kap03/06-array-assoz.html",
    "Kap03/07-array-mehrdim.html",
    "Kap04/01-funktion.html",
    "Kap04/02-args_funktion.html",
    "Kap04/03-anonyme_funktion.html",
    "Kap04/04-funktion_lokal_global.html",
    "Kap04/05-var-let.html",
    "Kap04/06-parseFloat_parseInt.html",
    "Kap04/07-debug_variable.html",
    "Kap04/08-debug_variable2.html",
    "Kap04/09-lambda.html",
    "Kap04/10-desturkturierung.html",
    "Kap05/01-raumschiff-prototype.html",
    "Kap05/02-raumschiff-klasse.html",
    "Kap05/03-raumschiff-json.html",
    "Kap05/04-anweisung-operator.html",
    "Kap05/05-vererbung.html",
    "Kap05/06-delete.html",
    "Kap05/07-serialisieren.html",
    "Kap06/01-objekt_string.html",
    "Kap06/03-objekt_math_const.html",
    "Kap06/04-objekt_math_methoden.html",
    "Kap06/05-objekt_math_random.html",
    "Kap06/06-objekt_number.html",
    "Kap06/07-objekt_date.html",
    "Kap06/08-objekt_regexp.html",
    "Kap06/09-objekt_regexp_multi.html",
    "Kap06/10-objekt_img.html",
    "Kap07/01-objekt_window_settimeout.html",
    "Kap07/02-link.html",
    "Kap07/03-objekt_document.html",
    "Kap07/04-elemente_erstellen.html",
    "Kap07/05-elemente_innerhtml.html",
    "Kap07/06-elemente_klassisch.html",
    "Kap07/07-objekt_links.html",
    "Kap07/08-objekt_history.html",
    "Kap07/09-objekt_location.html",
    "Kap07/10a-objekt_location_redirect.html",
    "Kap07/10b-objekt_location_mit_js.html",
    "Kap07/11-objekt_screen.html",
    "Kap07/12-objekt_navigator.html",
    "Kap07/extra_objekt_document.html",
    "Kap07/extra_objekteigenschaften.html",
    "Kap08/01-fehlerbehandlung.html",
    "Kap08/02-try-catch-1.html",
    "Kap08/03-try-catch-2.html",
    "Kap08/04-throw.html",
    "Kap08/05-falscher_dom_zugriff.html",
    "Kap08/06-richtiger_dom_zugriff.html",
    "Kap08/07-bildwechsel.html",
    "Kap08/08-tastaturauswertung_standard.html",
    "Kap08/09-tastaturauswertung_addeventlistener.html",
    "Kap08/10-bubblen.html",
    "Kap08/11-bubblen-2.html",
    "Kap08/12-dom-hinzufuegen.html",
    "Kap08/13-dom-beispiel.html",
    "Kap08/14-dom-durchlaufen.html",
    "Kap08/15-dom-knoten-aendern.html",
    "Kap08/16-dom-knoten-loeschen.html",
    "Kap08/17-dom-textknoten-loeschen.html",
    "Kap08/18-dom-tabelle-erzeugen.html",
    "Kap08/19-lueckentext.html",
    "Kap09/01-formular_setzen.html",
    "Kap09/02-auswahlliste.html",
    "Kap09/03-form_tester.html",
    "Kap09/04-kontaktfomular.html",
    "Kap09/05-volumen_rechner.html",
    "Kap10/01-changeColor.html",
    "Kap10/02-audio.html",
    "Kap10/03-audio-js.html",
    "Kap10/04-video.html",
    "Kap11/01-storage.html",
    "Kap11/02-todo.html",
    "Kap11/03-fileAPI.html",
    "Kap11/04-dragndrop.html",
    "Kap11/05-geolocation-nutzen.html",
    "Kap11/06-gl-erweitert.html",
    "Kap11/07-karte-osm.html",
    "Kap11/08-canvas.html"
  ];
  const extras = [
    "useful-links.html"
  ];
  const isCurrent = (file) => new URL(file, root).pathname === location.pathname;
  const sequence = lessons.some(isCurrent) ? lessons : extras;
  const currentIndex = sequence.findIndex(isCurrent);
  if (currentIndex === -1) return;

  // Shadow DOM verhindert, dass Selektoren aus den Übungen die Navigation stylen.
  const host = document.createElement("kurs-navigation");
  const shadow = host.attachShadow({ mode: "open" });
  const stylesheet = document.createElement("link");
  stylesheet.rel = "stylesheet";
  stylesheet.href = new URL("css/kurs-navigation.css", root).href;
  shadow.append(stylesheet);

  const bar = document.createElement("div");
  bar.className = "bar";
  const nav = document.createElement("nav");
  nav.id = "seiten";
  nav.setAttribute("aria-label", "Kursseiten");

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
      link.title = direction === "prev" ? "Erste Seite" : "Letzte Seite";
    }
    const icon = document.createElement("span");
    icon.textContent = arrow;
    icon.setAttribute("aria-hidden", "true");
    const text = document.createElement("span");
    text.className = "step-label";
    text.textContent = label;
    link.append(...(direction === "prev" ? [icon, text] : [text, icon]));
    return link;
  }

  const select = document.createElement("select");
  select.setAttribute("aria-label", "Zu einer Kursseite springen");
  select.title = "Seite auswählen";
  for (const [label, files] of [["Kursseiten", lessons], ["Zusatzmaterial", extras]]) {
    const group = document.createElement("optgroup");
    group.label = label;
    for (const file of files) {
      const option = document.createElement("option");
      option.value = new URL(file, root).href;
      option.textContent = file;
      option.selected = isCurrent(file);
      group.append(option);
    }
    select.append(group);
  }
  select.addEventListener("change", () => location.assign(select.value));
  nav.append(
    createLink(sequence[currentIndex - 1], "prev", "Vorige", "←"),
    select,
    createLink(sequence[currentIndex + 1], "next", "Nächste", "→")
  );

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.setAttribute("aria-controls", nav.id);
  function updateToggle() {
    toggle.textContent = nav.hidden ? "↔" : "−";
    toggle.title = nav.hidden ? "Kursnavigation einblenden" : "Kursnavigation ausblenden";
    toggle.setAttribute("aria-label", toggle.title);
    toggle.setAttribute("aria-expanded", String(!nav.hidden));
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
