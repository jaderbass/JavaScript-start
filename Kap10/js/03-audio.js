"use strict";

const medium = document.querySelector("#myAudio");
const steuerung = document.querySelector("#steuerung");
const play = document.querySelector("#play");
const position = document.querySelector("#position");
const pegel = document.querySelector("#pegel");
const meldung = document.querySelector("#status");

function zeit(sekunden) {
  const min = Math.floor(sekunden / 60);
  const sek = Math.floor(sekunden % 60);
  return String(min).padStart(2, "0") + ":" + String(sek).padStart(2, "0");
}

// Die Ereignisse greifen auch bei Bedienung mit den eingebauten Schaltern.
medium.addEventListener("loadedmetadata", () => {
  if (!Number.isFinite(medium.duration)) {
    meldung.textContent = "Bitte eine Datei mit fester Dauer wählen.";
    return;
  }
  position.max = medium.duration;
  document.querySelector("#dauer").textContent = zeit(medium.duration);
  steuerung.disabled = false;
  meldung.textContent = "";
});

medium.addEventListener("timeupdate", () => {
  position.value = medium.currentTime;
  document.querySelector("#aktuell").textContent = zeit(medium.currentTime);
});

play.addEventListener("click", () => {
  if (medium.paused) {
    medium.play().catch(() => {
      meldung.textContent = "Wiedergabe konnte nicht starten.";
    });
  } else {
    medium.pause();
  }
});

medium.addEventListener("play", () => {
  play.textContent = "Pause";
  meldung.textContent = "";
});
medium.addEventListener("pause", () => play.textContent = "Abspielen");
medium.addEventListener("ended", () => play.textContent = "Abspielen");

document.querySelector("#anfang").addEventListener("click", () => {
  medium.pause();
  medium.currentTime = 0;
});
document.querySelector("#zurueck").addEventListener("click", () => {
  medium.currentTime = Math.max(0, medium.currentTime - 10);
});
document.querySelector("#weiter").addEventListener("click", () => {
  medium.currentTime = Math.min(medium.duration, medium.currentTime + 10);
});

position.addEventListener("input", () => medium.currentTime = position.valueAsNumber);
pegel.addEventListener("input", () => {
  medium.muted = false;
  medium.volume = pegel.valueAsNumber;
});
medium.addEventListener("volumechange", () => {
  pegel.value = medium.muted ? 0 : medium.volume;
  document.querySelector("#prozent").textContent = Math.round(pegel.valueAsNumber * 100) + " %";
});

// Quellenwechsel erst auf Wunsch. Ohne Kursdatei funktioniert die Dateiauswahl.
let lokaleURL = "";

function laden(quelle) {
  medium.pause();
  steuerung.disabled = true;
  play.textContent = "Abspielen";
  position.value = 0;
  document.querySelector("#aktuell").textContent = "00:00";
  document.querySelector("#dauer").textContent = "00:00";
  meldung.classList.remove("fehler");
  meldung.textContent = "Lade Mediendaten …";

  if (lokaleURL) URL.revokeObjectURL(lokaleURL);
  lokaleURL = quelle instanceof File ? URL.createObjectURL(quelle) : "";
  medium.src = lokaleURL || quelle;
}

document.querySelector("#datei").addEventListener("change", event => {
  const datei = event.target.files[0];
  if (datei) laden(datei);
  event.target.value = "";
});

document.querySelector("#kursdatei").addEventListener("click", () => {
  laden("audio/song.mp3");
  // Einen Fehler provozieren
  // laden("audio/gibtsnicht.mp3");
});

// Wird ausgelöst, wenn eine angegebene Mediendatei
// nicht geladen oder verarbeitet werden kann.
medium.addEventListener("error", () => {
  steuerung.disabled = true;

  meldung.classList.add("fehler");
  meldung.textContent =
    "Die Audiodatei konnte nicht geladen oder wiedergegeben werden.";
});
