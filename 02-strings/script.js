// 2 | Strings: gamertag-generator
let voornaam = "Sanne";
let achternaam = "Bakker";
let getal = 27;

// 🥉 Brons
console.log(voornaam + "_" + getal);
console.log(`${voornaam}_${getal}`);
console.log(`${voornaam}_${getal}`.length);
console.log(`${voornaam}_${getal}`[0] + `${voornaam}_${getal}`[7]);
// 🥈 Zilver
function korteTag() {
  voornaam = voornaam.slice(0, 3).toUpperCase();
  achternaam = achternaam.slice(0, 3).toUpperCase();
  return voornaam + achternaam;
}
console.log(korteTag());
console.log(`${korteTag()}_${getal}`);
// 🥇 Goud

// 🖥️ Op de pagina (goud): document.querySelector("#uitvoer").textContent = ...
