let counter = 0;

/* === Speichern von Informationen === */
document.addEventListener("DOMContentLoaded", _ => {
  document.querySelector("#b1").addEventListener("click", _ => {
    // fortlaufend nummerierten Eintrag mit einer Zufallszahl im lokalen Speicher ablegen
    localStorage.setItem("key" + counter++, Math.random());
  });

  /* === Lesen von Informationen === */
  document.querySelector("#b2").addEventListener("click", _ => {
    // Variablen deklarieren
    let ausg = document.querySelector("#ausgabe");
    let j = 0;
    

    ausg.innerHTML = "";

    // zeilenweise den Speicherinhalt durchlaufen
    for( let i = 0; i < localStorage.length; i++ ) {
      console.log(localStorage.key(i));
      
      // Prüfen, ob der Inhalt nicht NULL ist
      if(localStorage.key(i) !== null ) {
        // Schlüssel und Wert ausgeben
        let k = localStorage.key(i);
        let v = localStorage.getItem(k);
        ausg.innerHTML += k + ": " + v + "<br>";
      } else {
        ausg.innerHTML = "noch nichts gespeichert";
      }
    }
  });

  /* === Löschen von Informationen === */
  document.querySelector("#b3").addEventListener("click", _ => {
    localStorage.clear();
    document.querySelector("#ausgabe").innerHTML = "";
  });
});
