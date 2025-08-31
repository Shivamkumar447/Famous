const products = [
  {
    name: "Java Chip Frappuccino",
    price: "₹250",
    image: "images/drink1.jpg",
  },
  {
    name: "Iced Coffee Combo",
    price: "₹180",
    image: "images/drink2.jpg",
  },
  {
    name: "Strawberry & Cream Frappuccino",
    price: "₹220",
    image: "images/drink3.jpg",
  },
  {
    name: "Vanilla Bean Frappuccino",
    price: "₹260",
    image: "images/drink4.jpg",
  },
  {
    name: "Mocha Frappuccino",
    price: "₹280",
    image: "images/drink5.jpg",
  },
  {
    name: "Caramel Ribbon Crunch Frappuccino",
    price: "₹300",
    image: "images/drink6.jpg",
  },
  {
    name: "Very Berry Hibiscus Refresher",
    price: "₹270",
    image: "images/drink7.jpg",
  },
  {
    name: "Toasted White Chocolate Mocha",
    price: "₹190",
    image: "images/drink8.jpg",
  },
  {
    name: " Iced Black Coffee",
    price: "₹310",
    image: "images/drink9.jpg",
  },
  {
    name: "Hazelnut Macchiato",
    price: "₹290",
    image: "images/drink10.jpg",
  },
];

const container = document.getElementById("products");

products.forEach((product) => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <img src="${product.image}" alt="${product.name}" />
    <h2>${product.name}</h2>
    <p>${product.price}</p>
  `;
  container.appendChild(card);
});