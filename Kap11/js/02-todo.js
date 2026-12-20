"use strict";

const eingabe = document.querySelector("#aufgabe");
const liste = document.querySelector("#aufgaben");
const meldung = document.querySelector("#status");
const leeren = document.querySelector("#leeren");
const schluessel = "js-kurs:aufgaben:v1";
let aufgaben = [];

// Daten lesen und vor dem Anzeigen prüfen.
function lesen() {
  const json = localStorage.getItem(schluessel);
  if (json === null) return [];

  const daten = JSON.parse(json);
  if (!Array.isArray(daten)) throw new Error("Liste erwartet.");
  for (const eintrag of daten) {
    if (!eintrag || typeof eintrag.text !== "string" || typeof eintrag.erledigt !== "boolean") {
      throw new Error("Ungültige Aufgabe.");
    }
  }
  return daten;
}

function anzeigen() {
  // entfernt alle Kind-Knoten (li) der liste (ul)
  // https://developer.mozilla.org/de/docs/Web/API/Element/replaceChildren
  liste.replaceChildren();

  let offen = 0;
  for (const aufgabe of aufgaben) {
    if (!aufgabe.erledigt) offen++;

    const zeile = document.createElement("li");
    const label = document.createElement("label");
    const haken = document.createElement("input");
    const text = document.createElement("span");
    const entfernen = document.createElement("button");

    haken.type = "checkbox";
    haken.checked = aufgabe.erledigt;
    text.textContent = aufgabe.text;
    entfernen.textContent = "Entfernen";
    entfernen.setAttribute("aria-label", aufgabe.text + " entfernen");
    label.append(haken, text);
    zeile.append(label, entfernen);
    liste.append(zeile);
  }
  // Button aktivieren / deaktivieren
  leeren.disabled = aufgaben.length === 0;
  meldung.textContent = offen + " von " + aufgaben.length + " Aufgaben offen.";
}

function speichern() {
  anzeigen();
  try {
    if (aufgaben.length === 0) {
      localStorage.removeItem(schluessel);
    } else {
      localStorage.setItem(schluessel, JSON.stringify(aufgaben));
    }
  } catch (fehler) {
    meldung.textContent = "Nur auf dieser Seite geändert. " + fehler.message;
  }
}

document.querySelector("form").addEventListener("submit", event => {
  event.preventDefault();
  const text = eingabe.value.trim();
  if (text === "") {
    meldung.textContent = "Die Aufgabe darf nicht leer sein.";
    eingabe.focus();
    return;
  }
  aufgaben.push({ text: text, erledigt: false });
  speichern();
  eingabe.value = "";
  eingabe.focus();
});

// Liste und Array haben dieselbe Reihenfolge. Die Listener bleiben am ul.
function indexVon(element) {
  // Zugehörigen Listeneintrag ermitteln
  const zeile = element.closest("li");

  // Alle direkten Kindelemente der Liste ermitteln
  const kinder = liste.children;

  // HTMLCollection in ein Array umwandeln
  const elemente = Array.from(kinder);

  // Index des Listeneintrags ermitteln
  const index = elemente.indexOf(zeile);

  return index;
}

liste.addEventListener("change", event => {
  const index = indexVon(event.target);
  aufgaben[index].erledigt = event.target.checked;
  speichern();
  liste.children[index].querySelector("input").focus();
});

liste.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const index = indexVon(button);
  aufgaben.splice(index, 1);
  speichern();
  const nachbar = liste.children[index] || liste.lastElementChild;
  if (nachbar) nachbar.querySelector("button").focus();
  else eingabe.focus();
});

leeren.addEventListener("click", () => {
  if (!confirm("Alle Aufgaben in dieser Liste löschen?")) return;
  eingabe.disabled = false;
  document.querySelector("button[type=submit]").disabled = false;
  leeren.textContent = "Liste leeren";
  aufgaben = [];
  speichern();
  eingabe.focus();
});

try {
  aufgaben = lesen();
  anzeigen();
} catch (fehler) {
  meldung.textContent = "Gespeicherte Daten nicht lesbar. " + fehler.message;
  leeren.textContent = "Gespeicherte Liste zurücksetzen";
  eingabe.disabled = true;
  document.querySelector("button[type=submit]").disabled = true;
}
