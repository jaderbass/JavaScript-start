"use strict";

const eingabe = document.querySelector("#datei");
const bild = document.querySelector("#vorschau");
const meldung = document.querySelector("#status");

let leser;

function vorschau(datei) {
  if (!datei) return;
  if (leser && leser.readyState === FileReader.LOADING) leser.abort();
  bild.hidden = true;
  const typen = ["image/jpeg", "image/png", "image/webp"];
  if (!typen.includes(datei.type) || datei.size > 5 * 1024 * 1024) {
    meldung.textContent = "Bitte PNG, JPEG oder WebP bis 5 MiB auswählen.";
    return;
  }

  leser = new FileReader();
  meldung.textContent = "Lese Datei …";
  leser.addEventListener("load", () => {
    bild.alt = "Vorschau von " + datei.name;
    bild.src = leser.result;
    meldung.textContent = datei.name + " · " + datei.size + " Byte";
  });
  leser.addEventListener("error", () => {
    meldung.textContent = "Datei konnte nicht gelesen werden.";
  });
  leser.readAsDataURL(datei);
}

bild.addEventListener("load", () => bild.hidden = false);
bild.addEventListener("error", () => {
  bild.hidden = true;
  meldung.textContent = "Die Datei enthält kein lesbares Bild.";
});

eingabe.addEventListener("change", () => vorschau(eingabe.files[0]));

// ============================================================
// Drag & Drop – Dateien durch Ziehen und Ablegen auswählen
// ============================================================

/*
 * Mithilfe der HTML Drag and Drop API können wir Elemente
 * oder Dateien mit der Maus ziehen und ablegen.
 *
 * In unserem Beispiel soll der Benutzer eine Bilddatei
 * aus dem Dateimanager (z. B. Windows-Explorer) direkt
 * auf einen dafür vorgesehenen Bereich der Webseite ziehen.
 *
 * Dazu benötigen wir drei Ereignisse:
 *
 * dragover  - Eine Datei wird über den Ablagebereich gezogen.
 * dragleave - Die Datei verlässt den Ablagebereich.
 * drop      - Die Datei wird im Ablagebereich abgelegt.
 *
 * Da die Datei aus dem Dateisystem stammt, müssen wir uns
 * um den Beginn des Ziehvorgangs (dragstart) nicht kümmern.
 * Dies übernimmt das Betriebssystem.
 */

// Ablagebereich ermitteln
const ablage = document.querySelector("#ablage");


// ============================================================
// Ereignis dragover
// ============================================================

/*
 * Das Ereignis dragover wird wiederholt ausgelöst, solange
 * sich das gezogene Objekt über dem Ablagebereich befindet.
 *
 * Standardmäßig lassen die meisten HTML-Elemente das Ablegen
 * von Dateien nicht zu.
 *
 * Mit der Methode preventDefault() verhindern wir dieses
 * Standardverhalten und ermöglichen dadurch das Ablegen
 * der Datei auf unserem HTML-Element.
 *
 * Ohne diesen Methodenaufruf würde das drop-Ereignis
 * in unserem Beispiel nicht ausgelöst werden.
 */

ablage.addEventListener("dragover", event => {

  // Standardverhalten des Browsers verhindern
  event.preventDefault();

  // Ablagebereich optisch hervorheben
  ablage.classList.add("aktiv");
});


// ============================================================
// Ereignis dragleave
// ============================================================

/*
 * Das Ereignis dragleave wird ausgelöst, wenn das gezogene
 * Objekt den Ablagebereich wieder verlässt.
 *
 * In diesem Fall soll die optische Hervorhebung des
 * Ablagebereichs wieder entfernt werden.
 */

ablage.addEventListener("dragleave", () => {

  // Optische Hervorhebung entfernen
  ablage.classList.remove("aktiv");
});


// ============================================================
// Ereignis drop
// ============================================================

/*
 * Das Ereignis drop wird ausgelöst, wenn der Benutzer die
 * Maustaste innerhalb des Ablagebereichs loslässt und
 * dadurch die Datei ablegt.
 *
 * Das an die Funktion übergebene Ereignisobjekt ist ein
 * DragEvent-Objekt. Dieses besitzt unter anderem die
 * Eigenschaft dataTransfer.
 *
 * Über das DataTransfer-Objekt erhalten wir Zugriff auf
 * die beim Drag-and-Drop-Vorgang übertragenen Daten.
 */

ablage.addEventListener("drop", event => {

  /*
   * Das Standardverhalten des Browsers verhindern.
   *
   * Andernfalls könnte der Browser beispielsweise versuchen,
   * die abgelegte Bilddatei direkt im Browserfenster zu öffnen.
   */

  event.preventDefault();

  // Optische Hervorhebung des Ablagebereichs entfernen
  ablage.classList.remove("aktiv");

  // Eine eventuell zuvor über das Dateiauswahlfeld
  // ausgewählte Datei zurücksetzen.
  // Dadurch wird kein veralteter Dateiname angezeigt.
  eingabe.value = "";


  // ----------------------------------------------------------
  // Auf die abgelegten Dateien zugreifen
  // ----------------------------------------------------------

  /*
   * Die Eigenschaft files des DataTransfer-Objekts enthält
   * ein FileList-Objekt mit den abgelegten Dateien.
   *
   * Diesen Objekttyp kennen wir bereits aus dem vorherigen
   * Beispiel mit dem Dateiauswahlfeld.
   *
   * eingabe.files            - Dateien aus dem Eingabefeld
   * event.dataTransfer.files - Dateien aus dem Drop-Vorgang
   *
   * Auf die abgelegten Dateien können wir beim drop-Ereignis
   * zugreifen. Während des dragover-Ereignisses ist diese
   * Dateiliste aus Sicherheitsgründen noch leer.
   */

  const dateien = event.dataTransfer.files;


  // ----------------------------------------------------------
  // Anzahl der abgelegten Dateien überprüfen
  // ----------------------------------------------------------

  /*
   * Beim Drag & Drop kann der Benutzer auch mehrere Dateien
   * gleichzeitig auswählen und ablegen.
   *
   * Da wir in unserem Beispiel nur ein einzelnes Bild
   * anzeigen möchten, überprüfen wir die Anzahl der Dateien
   * mithilfe der Eigenschaft length.
   */

  if (dateien.length !== 1) {
    meldung.textContent = "Bitte genau eine Datei ablegen.";
    return;
  }


  // ----------------------------------------------------------
  // Bildvorschau erstellen
  // ----------------------------------------------------------

  // Über den Index 0 greifen wir auf die erste und in
  // unserem Fall einzige abgelegte Datei zu.
  const datei = dateien[0];

  // Das File-Objekt an die bereits bekannte Funktion
  // zur Prüfung und Anzeige der Bilddatei übergeben.
  vorschau(datei);
});
