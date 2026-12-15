// 1 | Variabelen: je gamerprofiel
// Lees de opdracht op Canvas. Brons, zilver en goud bouwen op elkaar verder,
// dus je werkt de hele tijd in dit ene bestand.

// 🥉 Brons
const tag = "ShadowFox";
let level = 12;
let isOnline = true;

console.log(
  "Gamertag:" +
    tag +
    "," +
    " level:" +
    level +
    "," +
    " online:" +
    isOnline +
    ", " +
    typeof "ShadowFox" +
    " " +
    typeof 12 +
    " " +
    typeof true,
);
// 🥈 Zilver
function levelUp() {
  level = level + 1;
  return console.log("Level up! Nu level " + level);
}
console.log(levelUp());

let xp = 0;
let xptekst = "250";
console.log("Zonder Number(): " + (xp + xptekst));

console.log("XP: " + (Number(xptekst) + xp));
// 🥇 Goud

// 🖥️ Op de pagina (goud): document.querySelector("#uitvoer").textContent = ...
