// I denne oppgaven skal du øve på å planlegge kode som kjører senere eller gjentatte ganger ved hjelp av setTimeout, setInterval og clearInterval. Du skal se hvordan JavaScript fortsetter å kjøre koden under en setTimeout uten å vente, bygge en boss-nedtelling som stopper seg selv når den når null, og kombinere et intervall med en tidsstyrt avslutning for mana-regenerering.

console.log("Searching for dungeon group...");

setTimeout(
  () => console.log("Dungeon group found! Entering instance..."),
  3000,
);

console.log("Browsing auction house while waiting...");

let secondsLeft = 5;

const countdownId = setInterval(() => {
  if (secondsLeft > 0) {
    console.log(`Pulling boss in ${secondsLeft}...`);
    secondsLeft--;
  } else {
    console.log("PULL NOW!");
    clearInterval(countdownId);
  }
}, 1000);

let mana = 20;

const regenId = setInterval(() => {
  mana += 15;
  console.log(`Current mana: ${mana}`);
}, 1000);

setTimeout(() => {
  clearInterval(regenId);
  console.log("Mana Regeneration stopped.");
}, 4500);
