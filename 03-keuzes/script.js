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

// 🖥️ Op de pagina (goud): document.querySelector("#uitvoer").textContent = ...
