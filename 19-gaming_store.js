// Her skal du bygge handlekurven og kundekontoen til en nettbutikk for gamingutstyr. Målet er å øve på forskjellen mellom punktnotasjon (.) og dynamiske klammeparenteser ([]), å oppdatere og legge til nye egenskaper på et const-objekt, og å kombinere arrays og objekter på flere nivåer.

const gpuPrices = {
  rtx5070: 7490,
  rx9070: 6890,
  rtx5080: 13990,
  2026: "Current Model Year",
};

const selectedModel = prompt("For which model do you want to check the price?")
  .trim()
  .toLowerCase();

if (gpuPrices[selectedModel]) {
  console.log(`${selectedModel} price is ${gpuPrices[selectedModel]}`);
} else {
  console.warn("Model is out of stock");
}

console.log(gpuPrices[2026]);
console.log(gpuPrices["2026"]);

const customerAccount = {
  username: "PixelKnight",
  balance: 500,
  isVip: false,
  wishlist: ["Mechanical Keyboard", "27-inch Monitor"],
  membership: {
    tier: "Bronze",
    points: 120,
  },
};

customerAccount.isVip = true;
customerAccount.balance += 300;
customerAccount.membership.tier = "Gold";
customerAccount.favoriteGenre = "RPG";
customerAccount.wishlist.push("Wireless Mouse");

console.log(customerAccount);

const shoppingCart = [
  {
    product: "Gaming Headset",
    price: 899,
    quantity: 1,
  },
  {
    product: "Mousepad XL",
    price: 249,
    quantity: 2,
  },
  {
    product: "USB-C Cable",
    price: 129,
    quantity: 3,
  },
];

console.log(shoppingCart[1].product);
console.log(shoppingCart[1].price);

shoppingCart[0].quantity++;

console.log(shoppingCart);

let totalPrice = 0;

for (const item of shoppingCart) {
  totalPrice += item.price * item.quantity;
}

console.log(totalPrice);
