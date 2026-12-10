<!DOCTYPE html>
<html lang="de">

<head>
  <meta charset="utf-8">
  <title>Ausnahmen werfen</title>
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <link rel="stylesheet" href="../css/style.min.css">
</head>

<body>
  <p>
    <?php $phpZahl = -5; ?>
    <script>
      const zahl = <?= $phpZahl; ?>;

      try {
        if(isNaN(zahl)) {
          throw "Keine gültige Zahl";
        }
        if(zahl <= 0) {
          throw "Zahl kleiner als 0!";
        }
        document.write(zahl);
      } catch(e) {
        console.log(e);
      }
    </script>
  </p>
  <script src="../js/kurs-navigation.js"></script>
</body>

</html>