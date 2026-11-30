// Du skal bygge et lite innsjekkingssystem for en arkade- og gamingkafé. Programmet tar imot informasjon fra gjesten via popup-bokser, beregner riktig billettpris, sjekker ønsket spillstasjon og kjører et enkelt lykkehjul.

const username = prompt("Hva er ditt brukernavn?").trim();
const userAge = parseInt(prompt("Hva er din alder?"));

console.log(`Velkommen ${username}! Du er ${userAge} år`);

if (userAge < 0) {
  console.error("Ugyldig alder!");
} else if (userAge < 13) {
  console.log("Barnebillett: 50kr");
} else if (userAge < 18) {
  console.log("Ungdomsbillett: 100kr");
} else if (userAge < 65) {
  console.log("Voksenbillett: 150kr");
} else {
  console.log("Honnørbillett: 80kr");
}

const userConsole = prompt(
  "Hvilken konsoll vil du spille? Du kan velge mellom pc, konsoll og vr",
)
  .trim()
  .toLowerCase();

if (userConsole === "pc") {
  console.log("En gaming-PC er reservert");
} else if (userConsole === "konsoll") {
  console.log("En konsoll er reservert");
} else if (userConsole === "vr" && userAge < 13) {
  console.error("Du må være over 13 år for å bruke våre VR headset");
} else if (userConsole === "vr") {
  console.log("Et VR headset er reservert");
} else {
  console.warn("Konsollen finnes ikke, sjekk stavemåten!");
}

const lootBag = [
  "Gratis energidrikk",
  "30 min ekstra spilletid",
  "Arcade-klistremerke",
];

const randomNumber = Math.random();

if (randomNumber < 0.5) {
  alert(
    `Du har vunnet "${lootBag[Math.floor(Math.random() * lootBag.length)]}". Gratulerer ${username}!`,
  );
} else {
  console.log("Desverre ingen premie denne gang :(");
}
