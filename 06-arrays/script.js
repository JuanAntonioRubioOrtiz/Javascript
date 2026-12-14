// 6 | Arrays: highscores
let scores = [12, 45, 7, 88];

// 🥉 Brons


// 🥈 Zilver: gebruik een for-loop (geen Math.max!)
function som(getallen) {
  // jouw code
}

function gemiddelde(getallen) {
  // jouw code (tip: gebruik som)
}

function hoogste(getallen) {
  // jouw code
}

// 🥇 Goud
function telAantal(getallen, waarde) {
  // jouw code
}

function heeftDrieDezelfde(worp) {
  // jouw code (tip: gebruik telAantal)
}

// 🖥️ Op de pagina (goud): document.querySelector("#uitvoer").textContent = ...

// --- checks (niet aanpassen) ---
// 🥈 Zilver
check("som(scores)", som(scores), 175);
check("gemiddelde(scores)", gemiddelde(scores), 35);
check("hoogste(scores)", hoogste(scores), 88);
check("hoogste([-5, -2, -9])", hoogste([-5, -2, -9]), -2);
// 🥇 Goud
check("telAantal([1,5,4,4,2], 4)", telAantal([1, 5, 4, 4, 2], 4), 2);
check("telAantal(scores, 88)", telAantal(scores, 88), 1);
check("heeftDrieDezelfde([3,3,5,3,1])", heeftDrieDezelfde([3, 3, 5, 3, 1]), true);
check("heeftDrieDezelfde([1,2,3,4,5])", heeftDrieDezelfde([1, 2, 3, 4, 5]), false);
check("heeftDrieDezelfde([6,6,6,6,2])", heeftDrieDezelfde([6, 6, 6, 6, 2]), true);
