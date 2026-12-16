// 3 | Keuzes: festival
let leeftijd = 16;

// 🥉 Brons
if (leeftijd >= 18) {
  console.log("Welkom! Je mag ook naar de afterparty.");
} else if (leeftijd === 16 || leeftijd === 17) {
  console.log("Welkom op het festival!");
} else if (leeftijd < 16) {
  console.log("Sorry, alleen met een volwassene.");
}

// 🥈 Zilver (zet de nieuwe variabelen hier, bij leeftijd mag ook)
let heeftTicket = true;
let metVolwassene = false;
if (heeftTicket === false) {
  console.log("Geen ticket, geen toegang");
} else if (leeftijd < 16 && metVolwassene === true) {
  console.log("Welkom op het festival!");
} else if (leeftijd < 16 && metVolwassene === false) {
  console.log("Sorry, alleen met een volwassene.");
}
// 🥇 Goud
let ticket = 60;
let isStudent = false;
let dag = "zaterdag";
if (leeftijd < 18 || isStudent === true) {
  let korting = ticket * (25 / 100);
  ticket = ticket - korting;
}
if (dag === "zaterdag" || dag === "zondag") {
  ticket = ticket + 10;
}
console.log(`Je betaalt ${ticket} euro`);
// 🖥️ Op de pagina (goud): document.querySelector("#uitvoer").textContent = ...
document.querySelector("#uitvoer").textContent = `Je betaalt ${ticket} euro`;
