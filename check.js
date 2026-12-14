// Hulpfuncties voor de challenges. Je hoeft hier niets aan te veranderen.

// check(omschrijving, uitkomst, verwacht)
// Vergelijkt jouw uitkomst met de verwachte uitkomst en laat ✅ of ❌ zien,
// in de console én op de pagina.
function check(omschrijving, uitkomst, verwacht) {
  const goed = JSON.stringify(uitkomst) === JSON.stringify(verwacht);
  let tekst = (goed ? "✅ " : "❌ ") + omschrijving + " → kreeg " + JSON.stringify(uitkomst);
  if (!goed) {
    tekst = tekst + ", maar verwacht was " + JSON.stringify(verwacht);
  }
  if (goed) {
    console.log(tekst);
  } else {
    console.warn(tekst);
  }
  if (typeof document !== "undefined" && document.getElementById("checks")) {
    const li = document.createElement("li");
    li.textContent = tekst;
    li.className = goed ? "goed" : "fout";
    document.getElementById("checks").appendChild(li);
  }
}
