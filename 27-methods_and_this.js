// I denne oppgaven (27-methods_and_this.js) skal du legge metoder inn i et objekt, bruke nøkkelordet this til å både lese og oppdatere objektets egne egenskaper, og teste i praksis hva som skjer når en metode mister objektet til venstre for punktumet.

const hero = {
  name: "Thrall",
  role: "Shaman",
  level: 60,
  gold: 150,
  introduce() {
    console.log(`I am ${this.name}, a level ${this.level} ${this.role}`);
  },
  earnGold(amount) {
    if (typeof amount !== "number" || amount <= 0) {
      return;
    }

    this.gold += amount;
    console.log(`${this.name} earned ${amount} gold. Total gold: ${this.gold}`);
  },
  spendGold(amount) {
    if (typeof amount !== "number" || amount <= 0) {
      return false;
    }

    if (amount > this.gold) {
      console.log(`Not enough gold! (${this.gold} available)`);
      return false;
    }

    this.gold -= amount;
    console.log(
      `${this.name} spent ${amount} gold. Remaining: ${this.gold} gold`,
    );
    return true;
  },
};

hero.introduce();

hero.earnGold(75);

hero.spendGold(100);

hero.spendGold(500);

const standaloneIntro = hero.introduce;

standaloneIntro();
