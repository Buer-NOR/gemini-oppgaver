const gamerTag = prompt("Hva er ditt nickname?");

if (gamerTag === "" || null) {
  console.error("You have to enter your nickname!");
} else {
  const trimmedGamerTag = gamerTag.trim();
  const itemLevel = parseInt(prompt("What is your item level?"));

  if (itemLevel >= 100 && itemLevel <= 500) {
    console.log("You item level is OK!");
  } else {
    console.error("Your item level has to be between 100 and 500.");
  }

  const playerRole = prompt(
    "which role do you want to play? tank, healer or dps",
  )
    .trim()
    .toLowerCase();

  if (playerRole !== ("tank" || "healer" || "dps")) {
    console.warn("Your role is unknown");
  } else if (playerRole === ("tank" || "healer") && itemLevel >= 350) {
    alert("You are in the priority queue");
  } else {
    console.log("You are in the standard queue");
  }

  const raids = ["Shadow Vault", "Molten Core", "Frost Citadel"];

  console.log(`
    GamerTag = ${trimmedGamerTag}
    Role = ${playerRole}
    Raid = ${raids[Math.floor(Math.random) * raids.length]}
    `);

  if (playerRole !== "dps" && itemLevel >= 300) {
    console.log("You qualify for 'Veteran Bonus Loot'!");
  }
}
