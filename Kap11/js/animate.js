

/** 
 * function animate()
 * 
 * @param cvs     canvas-Element
 * @param context drawing context on the canvas
 * @param ax      x-axis coordinate rectangle a
 * @param ay      y-axis coordinate rectangle a
 * @param adh     horizontal movement direction rectangle a (1 - l2r, -1 - r2l)
 * @param adv     vertical movement direction rectangle a (1 - t2b, -1 - b2t)
 * @param bx      x-axis coordinate rectangle b
 * @param by      y-axis coordinate rectangle b
 * @param bdh     horizontal movement direction rectangle b (1 - l2r, -1 - r2l)
 * @param bdv     vertical movement direction rectangle b (1 - t2b, -1 - b2t)
 * 
 * @return void
 * 
 * */
function animate(cvs, context, ax, ay, adh, adv, bx, by, bdh, bdv) {
  const aw = 50;
  const ah = 50;
  const bw = 50;
  const bh = 50;

  setTimeout(() => {

    // Abprallpunkt für x-Achse bestimmen und Bewegungsrichtung umkehren
    if (ax == (cvs.width - aw)) adh = -1;
    else if (ax == 0) adh = 1;

    // Abprallpunkt für y-Achse bestimmen und Bewegungsrichtung umkehren
    if (ay == (cvs.height - ah)) adv = -1;
    else if (ay == 0) adv = 1;

    // Koordinaten neu berechnen
    ax = ax + (adh);
    ay = ay + (adv);

    // Abprallpunkt für x-Achse bestimmen und Bewegungsrichtung umkehren
    if (bx == (cvs.width - bw)) bdh = -1;
    else if (bx == 0) bdh = 1;

    // Abprallpunkt für y-Achse bestimmen und Bewegungsrichtung umkehren
    if (by == (cvs.height - bh)) bdv = -1;
    else if (by == 0) bdv = 1;

    // Koordinaten neu berechnen
    bx = bx + bdh;
    by = by + bdv;

    // alles neu zeichnen
    context.clearRect(0, 0, 300, 200);
    context.fillStyle = "rgba(0,0,255,0.5)";
    context.fillRect(ax, ay, aw, ah);
    context.fillStyle = "rgba(0,255,0,0.5)";
    context.fillRect(bx, by, bw, bh);

    // selbstaufruf der Funktion animate
    self.animate(cvs, context, ax, ay, adh, adv, bx, by, bdh, bdv);
  }, 0);
}