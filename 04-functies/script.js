// 4 | Functies: sneaker-shop
// Maak de functies af. Onderaan staan de checks: maak ze één voor één ✅.

// 🥉 Brons
function begroet(naam) {
  // jouw code
}

function prijsMetKorting(prijs, kortingProcent) {
  // jouw code
}

// 🥈 Zilver
function verzendkosten(totaal) {
  // jouw code
}

function totaalTeBetalen(prijs, aantal, kortingProcent) {
  // jouw code (gebruik prijsMetKorting en verzendkosten!)
}

// 🥇 Goud
function totaalMetCode(prijs, aantal, code) {
  // jouw code (gebruik totaalTeBetalen!)
}

// 🖥️ Op de pagina (goud): document.querySelector("#uitvoer").textContent = ...

// --- checks (niet aanpassen) ---
// 🥉 Brons
check("begroet('Mo')", begroet("Mo"), "Hoi Mo!");
check("prijsMetKorting(120, 25)", prijsMetKorting(120, 25), 90);
check("prijsMetKorting(80, 0)", prijsMetKorting(80, 0), 80);
// 🥈 Zilver
check("verzendkosten(30)", verzendkosten(30), 5);
check("verzendkosten(50)", verzendkosten(50), 0);
check("totaalTeBetalen(20, 2, 0)", totaalTeBetalen(20, 2, 0), 45);
check("totaalTeBetalen(60, 1, 25)", totaalTeBetalen(60, 1, 25), 50);
check("totaalTeBetalen(60, 2, 25)", totaalTeBetalen(60, 2, 25), 90);
// 🥇 Goud
check("totaalMetCode(60, 2, 'STUDENT')", totaalMetCode(60, 2, "STUDENT"), 90);
check("totaalMetCode(20, 2, 'WELKOM10')", totaalMetCode(20, 2, "WELKOM10"), 41);
check("totaalMetCode(20, 2, 'BESTAATNIET')", totaalMetCode(20, 2, "BESTAATNIET"), 45);
check("totaalMetCode(60, 2, 'student')", totaalMetCode(60, 2, "student"), 90);
