const products = [
  { name: "Laptop", category: "electronics", price: 600, image: "https://cdn-icons-png.flaticon.com/512/3255/3255730.png" },
  { name: "Smartphone", category: "electronics", price: 300, image: "https://cdn-icons-png.flaticon.com/512/1069/1069685.png" },
  { name: "T-Shirt", category: "fashion", price: 20, image: "https://cdn-icons-png.flaticon.com/512/892/892458.png" },
  { name: "Shoes", category: "fashion", price: 50, image: "https://cdn-icons-png.flaticon.com/512/25/25424.png" }
];

const productList = document.getElementById("productList");

function displayProducts(items) {
  productList.innerHTML = "";
  items.forEach(p => {
    const div = document.createElement("div");
    div.classList.add("card");
    div.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>Category: ${p.category}</p>
      <p><b>Price: $${p.price}</b></p>`;
    productList.appendChild(div);
  });
}

function filterProducts() {
  const category = document.getElementById("categoryFilter").value;
  let filtered = products;
  if (category !== "all") {
    filtered = products.filter(p => p.category === category);
  }
  displayProducts(filtered);
}

function sortProducts() {
  const sort = document.getElementById("sortFilter").value;
  let sorted = [...products];

  if (sort === "priceLow") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (sort === "priceHigh") {
    sorted.sort((a, b) => b.price - a.price);
  }

  displayProducts(sorted);
}

// Initial display
displayProducts(products);
