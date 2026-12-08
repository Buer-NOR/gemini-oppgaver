// Her skal du bygge en bestillingsmeny for en alkymist-butikk i et rollespill. Målet er å øve på switch-setninger – både med tekst og tall, sammenslåtte case-blokker, break og default – kombinert med det du allerede kan om truthy/falsy, input-rydding og tilfeldige trekk fra lister.

const userName = prompt("Input your name:");

const mysteryBox = ["Invis Cape", "Dragon Scale", "Empty Bottle"];

if (!userName) {
  console.error("Input a valid username!");
} else {
  const trimmedUserName = userName.trim();

  console.log(`Welcome ${trimmedUserName}`);

  const buy = prompt(
    "Do you want to buy health, mana, stamina, elixir or mystery",
  )
    .trim()
    .toLowerCase();

  switch (buy) {
    case "health":
      if (trimmedUserName.toLowerCase() === "leeroy") {
        alert("Leeroy Jenkins get health potions for free!");
      } else {
        console.log("Health Potion: 50 Gold");
      }
      break;
    case "mana":
      console.log("Mana Potion: 60 Gold");
      break;
    case "stamina":
    case "elixir":
      console.log("Special Potion: 100 Gold");
      break;
    case "mystery":
      alert(mysteryBox[Math.floor(Math.random() * mysteryBox.length)]);
      break;
    default:
      console.warn("Item not in stock");
  }

  const luckyNum = parseInt(prompt("Choose a number between 1 and 5"));

  switch (luckyNum) {
    case 1:
      console.error("Unlucky, double price!");
      break;
    case 2:
    case 3:
      console.log("No discount");
      break;
    case 4:
    case 5:
      console.log("Congratulations! 20% discount");
      break;
    default:
      console.warn("Number has to be between 1 and 5");
  }
}
