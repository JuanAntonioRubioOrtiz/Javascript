// 4 | Functies: sneaker-shop
// Maak de functies af. Onderaan staan de checks: maak ze één voor één ✅.

// 🥉 Brons
function begroet(naam) {
  return `Hoi ${naam}!`
}

function prijsMetKorting(prijs, kortingProcent) {
  let korting = prijs * (kortingProcent/100);
  prijs = prijs - korting;
  return prijs;
}

// 🥈 Zilver
function verzendkosten(totaal) {
  if(totaal >= 50){
    return totaal = 0;
  }else{
    return totaal = 5;
  }
}

function totaalTeBetalen(prijs, aantal, kortingProcent) {
prijs  = prijs * aantal;
prijs = prijsMetKorting(prijs, kortingProcent);
let totaal = prijs;
prijs = prijs + verzendkosten(totaal)
return prijs;
}

// 🥇 Goud
function totaalMetCode(prijs, aantal, code) {
  let kortingProcent = 0;
  if(code === "STUDENT"||
     code === "student"
    ){
      kortingProcent = 25; 
    } else if(
      code === "WELKOM10"||
      code === "welkom10"
  ){
    kortingProcent = 10;
  }else{
    kortingProcent = 0;
  }
  prijs = totaalTeBetalen(prijs, aantal, kortingProcent);
  return prijs;
}

// 🖥️ Op de pagina (goud): document.querySelector("#uitvoer").textContent = ...
document.querySelector("#uitvoer").textContent = `2 sneakers van 60 euro met code STUDENT: ${totaalMetCode(60, 2, 'STUDENT')} euro`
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
