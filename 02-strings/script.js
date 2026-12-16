// 2 | Strings: gamertag-generator
let voornaam = "Juan Antonio";
let achternaam = "Rubio Ortiz";
let getal = 27;

// 🥉 Brons
console.log(voornaam + "_" + getal);
console.log(`${voornaam}_${getal}`);
console.log(`${voornaam}_${getal}`.length);
console.log(`${voornaam}_${getal}`[0] + `${voornaam}_${getal}`.at(-1));
// 🥈 Zilver
function korteTag() {
  return (
    voornaam.slice(0, 3).toUpperCase() + achternaam.slice(0, 3).toUpperCase()
  );
}
console.log(korteTag());
console.log(`${korteTag()}_${getal}`);
// 🥇 Goud
function klinkers() {
  let naam = voornaam + " " + achternaam;
  let klinker = 0;

  naam = naam.toLowerCase();

  for (let i = 0; i < naam.length; i++) {
    if (
      naam[i] === "a" ||
      naam[i] === "e" ||
      naam[i] === "i" ||
      naam[i] === "o" ||
      naam[i] === "u"
    ) {
      klinker++;
    }
  }
  return klinker;
}
console.log(`Klinkers in ${voornaam} ${achternaam}: ${klinkers()}`);

// 🖥️ Op de pagina (goud): document.querySelector("#uitvoer").textContent = ...
document.querySelector("#uitvoer").textContent =
  `${korteTag()}_${getal} heeft ${klinkers()} klinkers in de naam`;
