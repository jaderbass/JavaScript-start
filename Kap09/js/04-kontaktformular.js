"use strict";

const formular = document.querySelector("#anmeldeform");
const felder = formular.querySelectorAll("input");
const plz = document.querySelector("#plz");
const telefon = document.querySelector("#telefon");
const mail = document.querySelector("#mail");
const meldung = document.querySelector("#status");

function pruefen() {
  // Ohne leere Zeichenkette bleibt ein alter eigener Fehler bestehen, daher reset.
  plz.setCustomValidity("");
  telefon.setCustomValidity("");
  mail.setCustomValidity("");

  // patternMismatch => die Regel unter dem Pattern-Attribut wurde gebrochen
  if (plz.validity.patternMismatch) {
    plz.setCustomValidity("Bitte genau fünf Ziffern eingeben.");
  }
  // Vereinfachte Übungsregel, keine vollständige Rufnummernprüfung.
  const telPattern = /^[+0-9 ()/-]*[0-9][0-9 ()/-]*$/;
  if (telefon.value !== "" && !telPattern.test(telefon.value)) {
    telefon.setCustomValidity("Bitte eine Telefonnummer eingeben, z. B. 0361 123456.");
  }

  if (mail.validity.typeMismatch) {
    mail.setCustomValidity("Bitte eine gültige E-Mail-Adresse eingeben.");
  } else if (mail.validity.patternMismatch) {
    mail.setCustomValidity("Bitte die Domainendung ergänzen, z. B. .de oder .com.");
  }
}

// Die Ausgabe hat immer die ID des Feldes mit dem Zusatz "-fehler".
function zeigeFehler(feld, text) {
  const ausgabe = document.getElementById(feld.id + "-fehler");
  ausgabe.textContent = text;
  const hatFehler = text !== "";
  feld.setAttribute("aria-invalid", hatFehler);
}

// Wir bestimmen den Prüfzeitpunkt selbst. Die HTML-Regeln bleiben aktiv.
formular.noValidate = true;

formular.addEventListener("submit", event => {
  event.preventDefault();
  meldung.textContent = "";
  pruefen();

  // validationMessage enthält auch eigene Meldungen und ist bei gültigen Feldern leer.
  for (const feld of felder) {
    zeigeFehler(feld, feld.validationMessage);
  }

  if (!formular.checkValidity()) {
    formular.querySelector("input:invalid").focus();
    return;
  }

  meldung.textContent = "Alle Eingaben sind gültig. Es wurde nichts versendet.";
});

formular.addEventListener("input", event => {
  meldung.textContent = "";
  const feld = event.target;

  // Beim Tippen nur einen bereits angezeigten Fehler aktualisieren.
  if (feld.getAttribute("aria-invalid") === "true") {
    pruefen();
    zeigeFehler(feld, feld.validationMessage);
  }
});

formular.addEventListener("reset", () => {
  meldung.textContent = "";
  for (const feld of felder) {
    feld.setCustomValidity("");
    zeigeFehler(feld, "");
  }
});
