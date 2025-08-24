const products = [
  { name: "Laptop", price: 800, category: "electronics" },
  { name: "Headphones", price: 50, category: "electronics" },
  { name: "T-Shirt", price: 20, category: "clothing" },
  { name: "Smartphone", price: 600, category: "electronics" },
  { name: "Jeans", price: 40, category: "clothing" }
];

const productContainer = document.getElementById("productContainer");

function displayProducts(list) {
  productContainer.innerHTML = "";
  list.forEach(p => {
    let div = document.createElement("div");
    div.innerHTML = `<h3>${p.name}</h3><p>$${p.price}</p><small>${p.category}</small>`;
    productContainer.appendChild(div);
  });
}

function filterProducts() {
  let category = document.getElementById("categoryFilter").value;
  let filtered = category === "all" ? products : products.filter(p => p.category === category);
  displayProducts(filtered);
}

function sortProducts() {
  let sortType = document.getElementById("sortPrice").value;
  let sorted = [...products].sort((a, b) => sortType === "asc" ? a.price - b.price : b.price - a.price);
  displayProducts(sorted);
}

window.onload = () => displayProducts(products);
