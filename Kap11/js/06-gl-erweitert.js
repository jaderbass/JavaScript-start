"use strict";

/*
 * ============================================================
 * Die Geolocation API – Standortbestimmung mit JavaScript
 * ============================================================
 *
 * Mit der Geolocation API können wir den geografischen
 * Standort des Gerätes eines Benutzers ermitteln.
 *
 * Mögliche Anwendungsgebiete sind beispielsweise:
 *
 * - Standortanzeige auf einer Landkarte
 * - Suche nach Geschäften in der Umgebung
 * - Navigation und Routenplanung
 * - Lokale Wetterinformationen
 *
 * Für die Standortbestimmung können je nach Gerät und
 * Betriebssystem unterschiedliche Informationsquellen
 * verwendet werden, beispielsweise GPS, WLAN-Netzwerke
 * oder die IP-Adresse.
 *
 * Die Genauigkeit der Standortbestimmung kann deshalb
 * von Gerät zu Gerät unterschiedlich sein.
 *
 * Aus Gründen des Datenschutzes darf eine Webseite nur mit
 * entsprechender Berechtigung auf den Standort zugreifen.
 *
 * Außerdem steht die Geolocation API nur in einem sicheren
 * Kontext zur Verfügung, beispielsweise über HTTPS oder
 * auf einem lokalen Webserver (localhost).
 *
 * Der Zugriff auf die Geolocation API erfolgt über die
 * Eigenschaft geolocation des navigator-Objekts.
 *
 * navigator.geolocation
 *
 * Wichtige Methoden:
 *
 * getCurrentPosition() - Einmalige Standortbestimmung
 * watchPosition()      - Fortlaufende Standortüberwachung
 * clearWatch()         - Standortüberwachung beenden
 *
 * In unserem Beispiel verwenden wir getCurrentPosition().
 */


// ============================================================
// Benötigte HTML-Elemente ermitteln
// ============================================================

const ausgabe = document.querySelector("#ausgabe");

// Alle Buttons innerhalb des main-Elements ermitteln.
// querySelectorAll() liefert eine statische NodeList zurück.
const knoepfe = document.querySelectorAll("main button");


// ============================================================
// Buttons aktivieren bzw. deaktivieren
// ============================================================

/*
 * Die Standortbestimmung kann einige Sekunden dauern.
 *
 * Damit der Benutzer während dieser Zeit keine weiteren
 * Abfragen starten kann, deaktivieren wir vorübergehend
 * alle Buttons innerhalb des main-Elements.
 *
 * Der Parameter aktiv gibt an, ob der Wartezustand
 * eingeschaltet oder ausgeschaltet werden soll.
 *
 * warten(true)  - Buttons deaktivieren
 * warten(false) - Buttons aktivieren
 */

function warten(aktiv) {

  // Alle Elemente der NodeList mit einer for...of-Schleife
  // durchlaufen und die Eigenschaft disabled setzen.
  for (const knopf of knoepfe) {
    knopf.disabled = aktiv;
  }
}


// ============================================================
// Standortdaten ausgeben
// ============================================================

/*
 * Diese Funktion erhält zwei Parameter:
 *
 * position - Objekt mit den ermittelten Standortdaten
 * quelle   - Zeichenkette mit der Herkunft der Daten
 *
 * Die Standortdaten können entweder vom Browser stammen
 * oder durch selbst erstellte Testdaten bereitgestellt werden.
 */

function anzeigen(position, quelle) {

  /*
   * Bei einer erfolgreichen Standortbestimmung liefert
   * der Browser ein GeolocationPosition-Objekt.
   *
   * Dieses besitzt unter anderem die Eigenschaft coords,
   * welche wiederum ein Objekt mit den geografischen
   * Koordinaten enthält.
   *
   * Wichtige Eigenschaften von coords:
   *
   * latitude         - Breitengrad in Grad
   * longitude        - Längengrad in Grad
   * accuracy         - Genauigkeitsradius in Metern
   * altitude         - Höhe in Metern
   * altitudeAccuracy - Genauigkeit der Höhenangabe in Metern
   * heading          - Bewegungsrichtung in Grad
   * speed            - Geschwindigkeit in Metern pro Sekunde
   *
   * Nicht alle Angaben stehen auf jedem Gerät zur Verfügung.
   * In diesem Fall können optionale Eigenschaften den
   * Wert null enthalten.
   */

  // Das Koordinatenobjekt in einer Konstanten speichern,
  // um den weiteren Zugriff auf die Eigenschaften zu vereinfachen.
  const daten = position.coords;


  /*
   * Die ermittelten Daten im HTML-Dokument ausgeben.
   *
   * \n          - Zeilenumbruch innerhalb der Zeichenkette
   * toFixed(4)  - Formatierung mit vier Nachkommastellen
   * Math.round() - Rundung auf eine ganze Zahl
   *
   * Die Methode toFixed() liefert eine Zeichenkette zurück.
   *
   * Die Anzahl der angezeigten Nachkommastellen hat keinen
   * Einfluss auf die tatsächliche Genauigkeit der Messung.
   */

  ausgabe.textContent = quelle
    + "\nBreitengrad → " + daten.latitude.toFixed(4) + "°"
    + "\nLängengrad → " + daten.longitude.toFixed(4) + "°"
    + "\nGenauigkeit → " + Math.round(daten.accuracy) + " m";

  // Die Standortbestimmung ist abgeschlossen.
  // Alle Buttons wieder aktivieren.
  warten(false);
}


// ============================================================
// Fehler bei der Standortbestimmung behandeln
// ============================================================

/*
 * Kann der Standort nicht ermittelt werden, erhalten wir
 * vom Browser ein GeolocationPositionError-Objekt.
 *
 * Dieses besitzt unter anderem folgende Eigenschaften:
 *
 * code    - Numerischer Fehlercode
 * message - Technische Beschreibung des Fehlers
 *
 * Für die Standortbestimmung sind drei Fehlercodes definiert.
 *
 * 1 - PERMISSION_DENIED
 *     Der Zugriff auf den Standort wurde verweigert
 *     oder ist durch eine Berechtigung eingeschränkt.
 *
 * 2 - POSITION_UNAVAILABLE
 *     Der Standort konnte nicht ermittelt werden.
 *
 * 3 - TIMEOUT
 *     Die festgelegte Zeit für die Standortbestimmung
 *     wurde überschritten.
 */

function fehler(error) {

  // Objekt mit eigenen, benutzerfreundlichen Fehlermeldungen.
  // Die Fehlercodes dienen als Eigenschaftsnamen.
  const texte = {
    1: "Freigabe verweigert.",
    2: "Standort nicht verfügbar.",
    3: "Zeitüberschreitung."
  };

  /*
   * Über die Klammernotation greifen wir dynamisch auf
   * die zum Fehlercode gehörende Fehlermeldung zu.
   *
   * Beispiel:
   *
   * error.code = 2
   * texte[2]   = "Standort nicht verfügbar."
   *
   * Sollte für einen Fehlercode keine Meldung vorhanden
   * sein, liefert der Zugriff den Wert undefined.
   *
   * Mithilfe des logischen ODER-Operators (||) wird in
   * diesem Fall eine allgemeine Fehlermeldung ausgegeben.
   */

  ausgabe.textContent = texte[error.code]
    || "Standortabfrage fehlgeschlagen.";

  // Auch im Fehlerfall müssen die Buttons wieder
  // aktiviert werden.
  warten(false);
}


// ============================================================
// Simulation einer erfolgreichen Standortbestimmung
// ============================================================

/*
 * Um unsere Anwendung testen zu können, benötigen wir
 * nicht zwingend eine echte Standortbestimmung.
 *
 * Wir erstellen deshalb selbst ein Objekt, welches die
 * gleiche Struktur wie der von uns benötigte Teil des
 * GeolocationPosition-Objekts besitzt.
 *
 * Dadurch können wir die Funktion anzeigen() unabhängig
 * von der Standortfreigabe und der technischen Ausstattung
 * des Gerätes testen.
 */

document.querySelector("#demo").addEventListener("click", () => {

  // Verschachteltes Objekt mit fiktiven Standortdaten
  // für einen Standort im Bereich Erfurt erstellen.
  const beispiel = {
    coords: {
      latitude: 50.98,
      longitude: 11.03,
      accuracy: 500
    }
  };

  // Das selbst erstellte Objekt an die Funktion
  // zur Ausgabe der Standortdaten übergeben.
  anzeigen(beispiel, "Testdaten");
});


// ============================================================
// Simulation einer verweigerten Standortfreigabe
// ============================================================

document.querySelector("#ablehnen").addEventListener("click", () => {

  /*
   * Auch einen Fehler können wir simulieren, indem wir
   * selbst ein Objekt mit der Eigenschaft code erstellen.
   *
   * Der Fehlercode 1 steht für eine verweigerte
   * Standortfreigabe (PERMISSION_DENIED).
   *
   * Die tatsächlichen Berechtigungen des Browsers
   * werden dadurch nicht verändert.
   */

  const testfehler = {
    code: 1
  };

  // Fehlerobjekt an die Funktion zur Fehlerbehandlung übergeben
  fehler(testfehler);
});


// ============================================================
// Tatsächlichen Standort des Gerätes ermitteln
// ============================================================

document.querySelector("#ort").addEventListener("click", () => {

  /*
   * Zunächst prüfen wir, ob die technischen Voraussetzungen
   * für eine Standortbestimmung vorhanden sind.
   *
   * navigator.geolocation
   * Prüft durch den Zugriff auf die Eigenschaft, ob die
   * Geolocation API zur Verfügung steht.
   *
   * window.isSecureContext
   * Liefert einen booleschen Wert, der angibt, ob die
   * Webseite in einem sicheren Kontext ausgeführt wird.
   *
   * Ist eine der beiden Voraussetzungen nicht erfüllt,
   * wird die Funktion vorzeitig beendet.
   */

  if (!navigator.geolocation || !window.isSecureContext) {
    ausgabe.textContent =
      "Abfrage hier nicht verfügbar. Verwende localhost oder HTTPS.";

    return;
  }

  // Buttons während der Standortbestimmung deaktivieren
  warten(true);

  // Benutzer über den laufenden Vorgang informieren
  ausgabe.textContent = "Standort wird ermittelt …";


  // ----------------------------------------------------------
  // Standortbestimmung starten
  // ----------------------------------------------------------

  /*
   * Die Methode getCurrentPosition() arbeitet asynchron.
   *
   * Das bedeutet, dass JavaScript nicht auf das Ergebnis
   * der Standortbestimmung wartet, sondern weitere
   * Anweisungen ausführen kann.
   *
   * Das Ergebnis wird uns später über eine sogenannte
   * Callback-Funktion zur Verfügung gestellt.
   *
   * Eine Callback-Funktion ist eine Funktion, die einer
   * anderen Funktion bzw. Methode als Argument übergeben
   * wird, damit diese sie bei Bedarf aufrufen kann.
   *
   * Die Methode getCurrentPosition() kann drei Argumente
   * entgegennehmen:
   *
   * 1. Callback-Funktion bei erfolgreicher Standortbestimmung
   * 2. Callback-Funktion bei einem Fehler (optional)
   * 3. Objekt mit zusätzlichen Einstellungen (optional)
   */

  navigator.geolocation.getCurrentPosition(

    // --------------------------------------------------------
    // 1. Argument - Erfolgreiche Standortbestimmung
    // --------------------------------------------------------

    // Der Browser übergibt das ermittelte Positionsobjekt
    // automatisch an diese Callback-Funktion.
    //
    // Wir übergeben dieses Objekt anschließend zusammen
    // mit der Herkunft der Daten an unsere Funktion anzeigen().

    position => {
      anzeigen(position, "Browserangabe");
    },

    // --------------------------------------------------------
    // 2. Argument - Fehlerbehandlung
    // --------------------------------------------------------

    // Hier übergeben wir die bereits definierte Funktion
    // fehler als Funktionsreferenz.
    //
    // Wichtig: Der Funktionsname wird ohne runde Klammern
    // angegeben, da die Funktion erst im Fehlerfall durch
    // den Browser aufgerufen werden soll.
    // ! zunächst ausführlich angeben

    error => {
      fehler(error);
    },


    // ! dann die verkürzte Version
    // Das Fehlerobjekt wird dabei automatisch übergeben.

    // fehler,


    // --------------------------------------------------------
    // 3. Argument - Einstellungen zur Standortbestimmung
    // --------------------------------------------------------

    {
      // Maximale Dauer der eigentlichen Standortermittlung
      // in Millisekunden.
      // 10000 Millisekunden entsprechen 10 Sekunden.
      // Die eingestellten zehn Sekunden beziehen sich 
      // auf die eigentliche Standortermittlung. 
      // Die Wartezeit auf die Entscheidung des Benutzers 
      // zur Standortfreigabe wird dabei nicht mitgerechnet.
      timeout: 10000,

      // false - Keine besonders hohe Genauigkeit anfordern.
      // true  - Möglichst hohe Genauigkeit anfordern.
      //
      // Eine höhere Genauigkeit kann mehr Zeit und
      // insbesondere bei mobilen Geräten mehr Energie
      // beanspruchen.
      enableHighAccuracy: false
    }
  );
});