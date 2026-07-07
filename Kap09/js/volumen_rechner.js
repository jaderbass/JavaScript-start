window.onload = function () {
	const volumenElement 	= document.getElementById("Volumen");
	const eingabe 				= volumenElement.eingabewert;
	const einheitSelect 	= volumenElement.einheit;

	eingabe.addEventListener("input", umrechnen);
	einheitSelect.addEventListener("change", umrechnen);

	umrechnen();
};

function umrechnen() {
	const volumenElement 	= document.getElementById("Volumen");
	const eingabe 				= volumenElement.eingabewert;
	const einheitSelect 	= volumenElement.einheit;

	// Faktor für die Umrechnung basierend auf der Einheit
	let tausender;
	switch (einheitSelect.selectedIndex) {
		case 0:  tausender = 1; break;
		case 1:  tausender = 1e3; break; // 1.000
		case 2:  tausender = 1e6; break; // 1.000 * 1.000
		case 3:  tausender = 1e9; break; // 1.000 * 1.000 * 1000
		case 4:  tausender = 1e6; break; // 1.000 * 1.000
		case 5:  tausender = 1e8; break; // 1.000 * 1.000 * 100
		default: tausender = 1;
	}

	const menge = parseFloat(eingabe.value.replace(',','.'));
	if (isNaN(menge)) {
		// Falls kein gültiger Wert eingegeben wurde, alle Felder leeren
		["cmm", "ccm", "cdm", "cm", "liter", "hektoliter"].forEach((name) => {
			volumenElement.querySelector(`input[name="${name}"]`).value = "";
		});
		return;
	}

	// Berechnung der Werte in der Basiseinheit (z.B. Kubikmillimeter)
	const basiswert = menge * tausender;

	// Konstanten für Umrechnungen
	const THOUSAND = 1e3; // 1.000
	const MILLION  = 1e6; // 1.000 * 1.000
	const BILLION  = 1e9; // 1.000 * 1.000 * 1000
	const HUNDRED  = 100;

	volumenElement.cmm.value 				= basiswert;                        // Kubikmillimeter
	volumenElement.ccm.value 				= basiswert / THOUSAND;             // Kubikzentimeter
	volumenElement.cdm.value 				= basiswert / MILLION;              // Kubikdezimeter
	volumenElement.cm.value 				= basiswert / BILLION;              // Kubikmeter
	volumenElement.liter.value 			= basiswert / MILLION;            	// Liter (1 dm³ = 1 Liter)
	volumenElement.hektoliter.value = basiswert / (MILLION * HUNDRED); 	// Hektoliter (100 Liter)
}

