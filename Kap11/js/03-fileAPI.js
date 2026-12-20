"use strict";

/*
 * ============================================================
 * Das FileReader-Objekt
 * ============================================================
 *
 * Mit dem FileReader-Objekt können wir den Inhalt einer lokalen
 * Datei mithilfe von JavaScript auslesen.
 *
 * Aus Sicherheitsgründen darf JavaScript nicht beliebig auf
 * Dateien im Dateisystem des Benutzers zugreifen.
 *
 * Der Benutzer muss die gewünschte Datei zunächst selbst
 * auswählen, beispielsweise über ein Eingabefeld vom Typ file.
 *
 * Das FileReader-Objekt stellt verschiedene Methoden zum
 * Auslesen einer Datei zur Verfügung.
 *
 * readAsText()        - Lesen einer Datei als Text
 * readAsDataURL()     - Lesen einer Datei als Data-URL
 * readAsArrayBuffer() - Lesen einer Datei als Binärdaten
 *
 * In unserem Beispiel verwenden wir readAsDataURL(), um eine
 * Vorschau einer ausgewählten Bilddatei anzuzeigen.
 *
 * Die Datei wird dabei ausschließlich im Browser verarbeitet.
 * Eine Übertragung an einen Webserver findet nicht statt.
 *
 * Das Auslesen der Datei erfolgt asynchron. Das bedeutet,
 * dass JavaScript während des Lesevorgangs weitere Anweisungen
 * ausführen kann.
 *
 * Über entsprechende Ereignisse (Events) erfahren wir, wann
 * der Lesevorgang abgeschlossen ist oder ein Fehler auftritt.
 */


// ============================================================
// Benötigte HTML-Elemente ermitteln
// ============================================================

const eingabe = document.querySelector("#datei");
const bild = document.querySelector("#vorschau");
const meldung = document.querySelector("#status");


// ============================================================
// Einstellungen für die Dateiprüfung
// ============================================================

// Array mit den erlaubten MIME-Typen der Bilddateien
const typen = ["image/jpeg", "image/png", "image/webp"];

// Maximale Dateigröße in Byte
// 1 KiB = 1024 Byte
// 1 MiB = 1024 KiB
const maxGroesse = 5 * 1024 * 1024;

// Variable für das FileReader-Objekt.
// Die Deklaration erfolgt außerhalb der Funktion, damit wir
// bei einer erneuten Dateiauswahl auf einen eventuell noch
// laufenden Lesevorgang zugreifen können.
let leser;


// ============================================================
// Funktion zum Erstellen der Bildvorschau
// ============================================================

function vorschau(datei) {

  // Prüfen, ob überhaupt eine Datei übergeben wurde.
  // Falls nicht, wird die Funktion vorzeitig beendet.
  if (!datei) {
    return;
  }

  /*
   * Prüfen, ob bereits ein FileReader-Objekt existiert
   * und gerade eine Datei gelesen wird.
   *
   * Die Eigenschaft readyState liefert den aktuellen Zustand
   * des FileReader-Objekts.
   *
   * FileReader.EMPTY   (0) - Noch keine Datei gelesen
   * FileReader.LOADING (1) - Datei wird gerade gelesen
   * FileReader.DONE    (2) - Lesevorgang beendet
   *
   * Mit abort() wird ein laufender Lesevorgang abgebrochen.
   * Dies kann notwendig sein, wenn der Benutzer unmittelbar
   * hintereinander verschiedene Dateien auswählt.
   */

  if (leser && leser.readyState === FileReader.LOADING) {
    leser.abort();
  }

  // Eine eventuell vorhandene Bildvorschau ausblenden
  bild.hidden = true;


  // ----------------------------------------------------------
  // Dateityp und Dateigröße überprüfen
  // ----------------------------------------------------------

  /*
   * Das übergebene File-Objekt besitzt unter anderem
   * folgende Eigenschaften:
   *
   * name - Name der Datei
   * type - MIME-Typ der Datei
   * size - Größe der Datei in Byte
   *
   * Die Array-Methode includes() prüft, ob der übergebene
   * Wert im Array enthalten ist.
   */

  // Ist der Dateityp nicht erlaubt ODER die Datei zu groß?
  if (!typen.includes(datei.type) || datei.size > maxGroesse) {
    meldung.textContent =
      "Bitte PNG, JPEG oder WebP bis 5 MiB auswählen.";

    return;
  }


  // ----------------------------------------------------------
  // FileReader-Objekt erzeugen
  // ----------------------------------------------------------

  // Mit dem Konstruktor FileReader() wird eine neue Instanz
  // des FileReader-Objekts erzeugt.
  leser = new FileReader();

  meldung.textContent = "Lese Datei …";


  // ----------------------------------------------------------
  // Erfolgreiches Einlesen der Datei
  // ----------------------------------------------------------

  // Das load-Ereignis wird ausgelöst, sobald die Datei
  // erfolgreich und vollständig eingelesen wurde.
  leser.addEventListener("load", () => {

    console.log("3. Datei wurde vollständig gelesen.");

    // Alternativtext für das Bild festlegen
    bild.alt = "Vorschau von " + datei.name;

    /*
     * Die Eigenschaft result enthält das Ergebnis
     * des Lesevorgangs.
     *
     * Da wir die Methode readAsDataURL() verwenden,
     * erhalten wir eine Zeichenkette, welche die Bilddaten
     * in Base64-codierter Form enthält.
     *
     * Beispiel für den Anfang einer solchen Zeichenkette:
     *
     * data:image/png;base64,iVBORw0KGgoAAAANSUhEUg...
     *
     * Diese Data-URL kann direkt der src-Eigenschaft
     * eines img-Elements zugewiesen werden.
     */

    bild.src = leser.result;

    // Dateinamen und Dateigröße ausgeben
    meldung.textContent =
      datei.name + " · " + datei.size + " Byte";
  });


  // ----------------------------------------------------------
  // Fehler beim Einlesen der Datei
  // ----------------------------------------------------------

  // Das error-Ereignis wird ausgelöst, wenn die Datei
  // nicht erfolgreich eingelesen werden konnte.
  leser.addEventListener("error", () => {
    meldung.textContent = "Datei konnte nicht gelesen werden.";
  });


  // ----------------------------------------------------------
  // Lesevorgang starten
  // ----------------------------------------------------------

  /*
   * Erst mit diesem Methodenaufruf beginnt das eigentliche
   * Einlesen der Datei.
   *
   * Die EventListener wurden zuvor registriert, damit sie
   * auf den erfolgreichen Abschluss des Lesevorgangs oder
   * auf einen Fehler reagieren können.
   *
   * Da der Lesevorgang asynchron erfolgt, steht das Ergebnis
   * unmittelbar nach diesem Methodenaufruf noch nicht
   * zuverlässig zur Verfügung.
   */

  console.log("1. Lesevorgang wird gestartet.");

  leser.readAsDataURL(datei);

  console.log("2. Methodenaufruf beendet.");
}


// ============================================================
// Ereignisbehandlung für das img-Element
// ============================================================

/*
 * Auch das img-Element besitzt ein load-Ereignis.
 *
 * Dieses wird ausgelöst, sobald der Browser die Bilddaten
 * erfolgreich als Bild geladen hat.
 *
 * Erst jetzt wird das bisher ausgeblendete Bild angezeigt.
 */

bild.addEventListener("load", () => {
  console.log("4. Bild wurde erfolgreich geladen.");

  bild.hidden = false;
});


/*
 * Eine Datei kann erfolgreich vom FileReader eingelesen
 * worden sein und trotzdem keine gültigen Bilddaten enthalten.
 *
 * Beispielsweise könnte eine beschädigte Bilddatei vorliegen
 * oder eine Textdatei in eine PNG-Datei umbenannt worden sein.
 *
 * In diesem Fall löst das img-Element ein error-Ereignis aus.
 */

bild.addEventListener("error", () => {
  bild.hidden = true;
  meldung.textContent = "Die Datei enthält kein lesbares Bild.";
});


// ============================================================
// Ereignisbehandlung für das Dateiauswahlfeld
// ============================================================

/*
 * Das change-Ereignis wird ausgelöst, wenn der Benutzer
 * die Dateiauswahl ändert.
 *
 * Die Eigenschaft files enthält ein FileList-Objekt mit
 * den ausgewählten Dateien.
 *
 * Da in unserem Beispiel nur eine Datei ausgewählt werden
 * kann, greifen wir über den Index 0 auf die erste Datei zu.
 *
 * Das entsprechende File-Objekt wird anschließend an die
 * Funktion vorschau() übergeben.
 */

eingabe.addEventListener("change", () => {
  const datei = eingabe.files[0];

  vorschau(datei);
});
