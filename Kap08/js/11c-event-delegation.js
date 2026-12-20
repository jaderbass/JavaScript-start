"use strict";

const produkte = document.querySelector("#produkte");
const eingabe = document.querySelector("#name");
const protokoll = document.querySelector("#protokoll");

// Der Listener bleibt auch dann erhalten, wenn sich der Listeninhalt ändert.
produkte.addEventListener("click", event => {
  // Sucht ausgehend vom angeklickten Element nach dem
  // nächstgelegenen Button (einschließlich des Elements selbst).
  // Wird kein Button gefunden, liefert closest() null zurück.
  const button = event.target.closest("button");
  if (!button) return;

  // Sucht den zum Button gehörenden Listeneintrag.
  const zeile = button.closest("li");
  const name = zeile.querySelector("span").textContent;
  const nachbar = zeile.nextElementSibling || zeile.previousElementSibling;
  zeile.remove();

  protokoll.textContent = name + " entfernt.\ntarget = " + event.target.tagName
    + ", currentTarget = " + event.currentTarget.tagName;
  if (nachbar) {
    nachbar.querySelector("button").focus();
  } else {
    eingabe.focus();
  }
});

// Die Erzeugung der Elemente lässt sich im nächsten Abschnitt vertiefen.
function hinzufuegen(name) {
  const zeile = document.createElement("li");
  const text = document.createElement("span");
  text.textContent = name;

  const button = document.createElement("button");
  button.type = "button";
  button.setAttribute("aria-label", name + " entfernen");
  const symbol = document.createElement("b");
  symbol.textContent = "×";
  button.append(symbol, " Entfernen");

  zeile.append(text, button);
  produkte.append(zeile);
}

// Fügt die ersten li-Elemente hinzu
for (const name of ["Tastatur", "Maus", "Monitor"]) {
  hinzufuegen(name);
}

document.querySelector("form").addEventListener("submit", event => {
  event.preventDefault();
  const name = eingabe.value.trim();
  if (name === "") {
    protokoll.textContent = "Bitte einen Produktnamen eingeben.";
  } else {
    hinzufuegen(name);
    protokoll.textContent = name + " hinzugefügt.";
    eingabe.value = "";
  }
  eingabe.focus();
});

// closest() ist eine Methode des Element-Objektes
// und durchsucht das Element selbst und anschließend
// dessen Vorfahren, bis ein Element dem angegebenen
// CSS-Selektor entspricht. Andernfalls wird null zurückgegeben.
// Wichtig: document.closest() funktioniert nicht, da Document kein Element ist.
