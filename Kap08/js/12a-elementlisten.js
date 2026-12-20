"use strict";

const liste = document.getElementById("liste");

// Beide Abfragen werden nur einmal ausgeführt.
const live = liste.getElementsByTagName("li"); // dynamische HTMLCollection
const start = liste.querySelectorAll("li");    // statische NodeList

const anhaengen = document.getElementById("anhaengen");
const umbenennen = document.getElementById("umbenennen");

function anzeigen() {
  document.getElementById("anzahl-live").textContent = live.length;
  document.getElementById("anzahl-start").textContent = start.length;

  document.getElementById("text-live").textContent = live[0].textContent;
  document.getElementById("text-start").textContent = start[0].textContent;
}

anzeigen();

// 1. Ein neuer Knoten kommt hinzu.
// Welche Sammlung wächst mit?
anhaengen.addEventListener("click", () => {
  const obst = document.createElement("li");
  obst.textContent = "Orange";
  liste.append(obst);

  anzeigen();

  anhaengen.disabled = true;
  umbenennen.disabled = false;
});

// 2. Beide Sammlungen verweisen auf dasselbe erste li-Element.
umbenennen.addEventListener("click", () => {
  live[0].textContent = "Kirsche";

  anzeigen();

  umbenennen.disabled = true;
});