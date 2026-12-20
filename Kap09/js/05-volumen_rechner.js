"use strict";

const eingabe = document.querySelector("#wert");
const einheit = document.querySelector("#einheit");
const hinweis = document.querySelector("#hinweis");

// Wie viele Kubikmillimeter hat jeweils EINE Einheit?
const faktoren = {
  mm3: 1,
  cm3: 1_000,
  dm3: 1_000_000,
  m3: 1_000_000_000,
  l: 1_000_000,
  hl: 100_000_000
};

function umrechnen(wert, von, nach) {
  const kubikmillimeter = wert * faktoren[von];
  return kubikmillimeter / faktoren[nach];
}

function anzeigen() {
  const text = eingabe.value.trim().replace(",", ".");
  const wert = Number(text);

  // Nur Dezimalzahlen ohne Tausendertrennzeichen zulassen.
  const gueltig = /^(?:[0-9]+[.]?[0-9]*|[.][0-9]+)$/.test(text)
    && Number.isFinite(wert * faktoren[einheit.value]);
  
  /**
   * Die statische Methode Number.isFinite() bestimmt, 
   * ob der übergebene Wert eine endliche Zahl ist. 
   * Sie prüft also, ob der Wert eine Zahl ist und weder 
   * positiv Infinity noch negativ Infinity oder NaN ist.
   */

  eingabe.setAttribute("aria-invalid", String(!gueltig));
  hinweis.textContent = gueltig ? "" : "Bitte eine Zahl ab 0 ohne Tausendertrennzeichen eingeben.";

  for (const ziel of Object.keys(faktoren)) {
    const ausgabe = document.getElementById(ziel);
    if (gueltig) {
      const ergebnis = umrechnen(wert, einheit.value, ziel);
      // Erst für die Anzeige runden.
      ausgabe.value = ergebnis.toLocaleString("de-DE", { maximumSignificantDigits: 12 });
    } else {
      ausgabe.value = "–";
    }
  }
}

eingabe.addEventListener("input", anzeigen);
einheit.addEventListener("change", anzeigen);
anzeigen();
