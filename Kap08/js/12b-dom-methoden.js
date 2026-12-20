"use strict";

const liste = document.querySelector("#liste");
const live = liste.getElementsByTagName("li");
const start = liste.querySelectorAll("li");
let nummer = 0;

function neu() {
  const eintrag = document.createElement("li");
  nummer++;
  eintrag.textContent = "Eintrag " + nummer;
  return eintrag;
}

function aktualisieren() {
  document.querySelector("#anzahl").textContent =
    "getElementsByTagName → " + live.length + "\nquerySelectorAll beim Start → " + start.length;
  for (const button of document.querySelectorAll(".zeile button")) {
    button.disabled = button.id !== "anlegen" && live.length === 0;
  }
}

document.querySelector("#anlegen").addEventListener("click", () => {
  liste.append(neu());
  aktualisieren();
});

document.querySelector("#davor").addEventListener("click", () => {
  liste.firstElementChild.before(neu());
  aktualisieren();
});

document.querySelector("#verschieben").addEventListener("click", () => {
  // append verschiebt einen vorhandenen Knoten.
  liste.append(liste.firstElementChild);
  aktualisieren();
});

document.querySelector("#ersetzen").addEventListener("click", () => {
  liste.firstElementChild.replaceWith(neu());
  aktualisieren();
});

document.querySelector("#entfernen").addEventListener("click", () => {
  liste.firstElementChild.remove();
  aktualisieren();
});

aktualisieren();
