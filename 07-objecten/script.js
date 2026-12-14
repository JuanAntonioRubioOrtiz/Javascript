// 7 | Objecten: je game-personage

// 🥉 Brons


// 🥈 Zilver
function neemSchade(personage, schade) {
  // jouw code
}

// 🥇 Goud
function sterksteSpeler(team) {
  // jouw code
}

function aantalLevend(team) {
  // jouw code
}

// 🖥️ Op de pagina (goud): maak een klik-event op de knop #knop en zet de uitkomst in #uitvoer

// --- checks (niet aanpassen) ---
// 🥈 Zilver
let testHeld = { naam: "Test", levens: 3, isLevend: true };
neemSchade(testHeld, 1);
check("levens na 1 schade", testHeld.levens, 2);
check("nog levend?", testHeld.isLevend, true);
neemSchade(testHeld, 5);
check("levens na 5 schade", testHeld.levens, 0);
check("nog levend?", testHeld.isLevend, false);
// 🥇 Goud
let testTeam = [
  { naam: "Nova", kracht: 7, isLevend: true },
  { naam: "Bram", kracht: 9, isLevend: false },
  { naam: "Yara", kracht: 8, isLevend: true }
];
check("sterksteSpeler(testTeam)", sterksteSpeler(testTeam), "Bram");
check("aantalLevend(testTeam)", aantalLevend(testTeam), 2);
