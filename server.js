const express = require("express");
const Chance = require("chance");

const app = express();
const chance = new Chance();

// Exercise 3 data
const collectibles = [
  { name: "shiny ball", price: 5.95 },
  { name: "autographed picture of a dog", price: 10 },
  { name: "vintage 1970s yogurt SOLD AS-IS", price: 0.99 },
];

// Exercise 4 data
const shoes = [
  { name: "Birkenstocks", price: 50, type: "sandal" },
  { name: "Air Jordans", price: 500, type: "sneaker" },
  { name: "Air Mahomeses", price: 501, type: "sneaker" },
  { name: "Utility Boots", price: 20, type: "boot" },
  { name: "Velcro Sandals", price: 15, type: "sandal" },
  { name: "Jet Boots", price: 1000, type: "boot" },
  { name: "Fifty-Inch Heels", price: 175, type: "heel" },
];

// Exercise 1 Greeting
app.get("/greetings/:username", (req, res) => {
  const username = req.params.username;
  res.send(`Hello there, ${username}!`);
});

// Exercise 2 Roll Dice
app.get("/roll/:number", (req, res) => {
  const maxNumber = Number(req.params.number);

  if (isNaN(maxNumber)) {
    res.send("You must specify a number.");
    return;
  }

  const roll = chance.integer({ min: 0, max: maxNumber });
  res.send(`You rolled a ${roll}.`);
});

// Exercise 3 Collectibles
app.get("/collectibles/:index", (req, res) => {
  const index = Number(req.params.index);

  if (isNaN(index) || !collectibles[index]) {
    res.send("This item is not in stock yet. Check back soon!");
    return;
  }
  const item = collectibles[index];
  res.send(
    `So, you want the ${item.name}? For only ${item.price}, it can be yours!`
  );
});

// Exercise 4 filtering shoes
app.get("/shoes", (req, res) => {
  let filteredShoes = shoes;

  const minPrice = Number(req.query["min-price"]);
  const maxPrice = Number(req.query["max-price"]);
  const type = req.query.type;

  if (!isNaN(minPrice)) {
    filteredShoes = filteredShoes.filter((shoe) => shoe.price >= minPrice);
  }

  if (!isNaN(maxPrice)) {
    filteredShoes = filteredShoes.filter((shoe) => shoe.price <= maxPrice);
  }

  if (type) {
    filteredShoes = filteredShoes.filter((shoe) => shoe.type === type);
  }

  res.send(filteredShoes);
});

// Start server
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
