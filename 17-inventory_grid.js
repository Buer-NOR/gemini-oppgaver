// Her skal du bygge et inventarsystem og et kisterutenett for en eventyrer. Målet er å øve på å slå sammen og søke i arrays (.concat(), .includes(), .indexOf()), hente ut og snu lister (.slice(), .reverse()), redigere midt inni en array med .splice(), og jobbe med nøstede arrays (2D-rutenett).

const mainBag = ["Torch", "Health Potion", "Iron Sword", "Rope"];
const lootBag = ["Gold Coin", "Magic Ring", "Lockpick"];

const allItems = mainBag.concat(lootBag);

console.log(allItems);

const searchItem = prompt("Which item do you want to search for?").trim();

if (allItems.includes(searchItem)) {
  console.log(`Item was found at index ${allItems.indexOf(searchItem)}`);
} else {
  console.warn("Item is not in the bag");
}

const quickBar = allItems.slice(0, 3);

console.log(quickBar);

const newestLoot = allItems.slice(-2);

console.log(newestLoot);

quickBar.reverse();

console.log(quickBar);

allItems.splice(3, 1);

allItems.splice(2, 0, "Mana Potion");

allItems.splice(4, 1, "Ruby");

console.log(allItems);

const chestGrid = [
  ["Helmet", "Empty", "Shield"],
  ["Empty", "Dragon Egg", "Empty"],
  ["Boots", "Map", "Empty"],
];

console.log(chestGrid[1][1]);

chestGrid[1][1] = "Empty";
chestGrid[2][2] = "Key";

console.log(chestGrid);

const gridRef = chestGrid;

const arr1 = [1, 2];
const arr2 = [1, 2];

console.log(chestGrid === gridRef); // Denne blir true siden grindRef refererer til chestGrid. Begge refererer til samme array
console.log(arr1 === arr2); // Selv om innholdet i arrayet er likt så refereres det til to forskjellige arrays. Så denne blir false.
