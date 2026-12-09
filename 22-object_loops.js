// Her skal du øve på alle teknikkene for å iterere gjennom vanlige objekter: for...in kombinert med klammeparenteser, utregning av sum og gjennomsnitt via Object.values(), og uthenting av nøkler og par med Object.keys() og Object.entries().

const raidDamage = {
  Kael: 14200,
  Lyra: 18500,
  Bram: 9800,
  Aria: 16400,
  Vex: 12100,
};

for (const player in raidDamage) {
  console.log(`${player} dealt ${raidDamage[player]} damage`);
}

const damageList = Object.values(raidDamage);

let totalDamage = 0;

for (const damage of damageList) {
  totalDamage += damage;
}

const averageDamage = totalDamage / damageList.length;

const players = Object.keys(raidDamage);

console.log(`
    Number of players: ${players.length}
    Total damage: ${totalDamage}
    Average damage: ${averageDamage}
    `);

for (const entry of Object.entries(raidDamage)) {
  if (entry[1] > 15000) {
    console.log(`MVP candidate: ${entry[0]} (${entry[1]})`);
  }
}
