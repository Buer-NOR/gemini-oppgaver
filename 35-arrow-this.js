// I denne oppgaven skal du øve på hvordan nøkkelordet this oppfører seg i vanlige funksjoner sammenlignet med arrow functions. Du skal se hvorfor metoder på objekter må skrives som vanlige funksjoner for å finne egenskapene til objektet, og hvordan en arrow function inne i setTimeout sørger for at this ikke mister koblingen til objektet når koden kjører forsinket.

const character = {
  name: "Thrall",
  spec: "Enhancement Shaman",
  level: 60,
  getSummary: function () {
    return `${this.name} (Level ${this.level} ${this.spec})`;
  },
  brokenSummary: () => {
    return `${this.name} (Level ${this.level} ${this.spec})`;
  },
  announceDelayed: function () {
    console.log("Preparing announcement...");
    setTimeout(
      () =>
        console.log(`For the Horde! ${this.getSummary()} is ready for battle!`),
      2000,
    );
  },
};

console.log(character.getSummary());

console.log(character.brokenSummary());

character.announceDelayed();

const trinket = {
  name: "Talisman of Ephemeral Power",
  isActive: false,
  activate: function () {
    this.isActive = true;
    console.log(`${this.name} activated! Active: ${this.isActive}`);
    setTimeout(() => {
      this.isActive = false;
      console.log(`${this.name} faded. Active: ${this.isActive}`);
    }, 3000);
  },
};

trinket.activate();
