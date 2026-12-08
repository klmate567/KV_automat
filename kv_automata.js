function kaveKeres() {

    // Adatok bekérése a mezőkből
    let kod = document.getElementById("kod").value.toUpperCase();
    let penz = Number(document.getElementById("penz").value);

    let ar = 0;
    let ital = "";

    // Ital kiválasztása kód alapján
    switch (kod) {
        case "K1":
            ital = "Espresso";
            ar = 450;
            break;

        case "K2":
            ital = "Cappuccino";
            ar = 650;
            break;

        case "T1":
            ital = "Zöld tea";
            ar = 400;
            break;

        default:
            document.getElementById("kiado").innerHTML =
                "❌ Hibás kód!";
            return;
    }

    // Van-e elég pénz?
    if (penz >= ar) {

        // Visszajáró kiszámítása
        let visszajaro = penz - ar;

        document.getElementById("kiado").innerHTML =
            "☕ " + ital + " elkészült!<br>" +
            "Ár: " + ar + " Ft<br>" +
            "Bedobott összeg: " + penz + " Ft<br>" +
            "Visszajáró: " + visszajaro + " Ft";

    } else {

        // Ha nincs elég pénz
        document.getElementById("kiado").innerHTML =
            "❌ Nincs elég pénz!<br>" +
            "Hiányzik: " + (ar - penz) + " Ft";
    }
}