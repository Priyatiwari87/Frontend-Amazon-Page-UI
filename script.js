// script.js

const products = [
  {id:1, title:"iPhone 15", category:"Electronics", price:69999, image:"https://m.media-amazon.com/images/I/61cwywLZR-L._SX679_.jpg", desc:"Apple iPhone 15 with A16 Bionic chip"},
  {id:2, title:"Samsung Galaxy S24", category:"Electronics", price:74999, image:"https://m.media-amazon.com/images/I/71P85R392uL._SX679_.jpg", desc:"Samsung flagship smartphone"},
  {id:3, title:"Sony Headphones", category:"Electronics", price:19999, image:"https://m.media-amazon.com/images/I/61vJtKbAssL._SX679_.jpg", desc:"Noise cancelling headphones"},
  {id:4, title:"Men's Jacket", category:"Fashion", price:2499, image:"https://m.media-amazon.com/images/I/71bwsM8fDgL._UY741_.jpg", desc:"Stylish winter jacket"},
  {id:5, title:"Women's Handbag", category:"Fashion", price:1999, image:"https://m.media-amazon.com/images/I/71H5A4Cj5YL._UY695_.jpg", desc:"Premium handbag"},
  {id:6, title:"Air Fryer", category:"Home", price:5999, image:"https://m.media-amazon.com/images/I/71QxZ8M3RSL._SX679_.jpg", desc:"Healthy cooking appliance"}
];

let cart = [];
let wishlist = [];

const productsContainer = document.getElementById("productsContainer");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

// Display Products
function displayProducts(productList) {
  productsContainer.innerHTML = "";

  productList.forEach(product => {
    productsContainer.innerHTML += `
      <div class="product-card" onclick="openModal(${product.id})">
        <img src="${product.image}" alt="">
        <h3>${product.title}</h3>
        <p>₹${product.price.toLocaleString()}</p>

        <div class="buttons">
          <button class="cart-add" onclick="addToCart(event, ${product.id})">🛒 Add</button>
          <button class="wishlist-add" onclick="addToWishlist(event, ${product.id})">❤️ Save</button>
        </div>
      </div>
    `;
  });
}

// Cart
function addToCart(event, id) {
  event.stopPropagation();
  cart.push(id);
  document.getElementById("cartCount").innerText = cart.length;
  alert("Product added to cart!");
}

// Wishlist
function addToWishlist(event, id) {
  event.stopPropagation();

  if(!wishlist.includes(id)) {
    wishlist.push(id);
  } else {
    wishlist = wishlist.filter(item => item !== id);
  }

  document.getElementById("wishlistCount").innerText = wishlist.length;
  alert("Wishlist updated!");
}

// Search
searchBtn.addEventListener("click", searchProducts);

searchInput.addEventListener("keyup", e => {
  if(e.key === "Enter") {
    searchProducts();
  }
});

function searchProducts() {
  const value = searchInput.value.toLowerCase();

  const filtered = products.filter(product =>
    product.title.toLowerCase().includes(value)
  );

  displayProducts(filtered);
}

// Filter
function filterProducts(category) {
  if(category === "All") {
    displayProducts(products);
  } else {
    const filtered = products.filter(product => product.category === category);
    displayProducts(filtered);
  }
}

// Modal
function openModal(id) {
  const product = products.find(p => p.id === id);

  document.getElementById("modalImg").src = product.image;
  document.getElementById("modalTitle").innerText = product.title;
  document.getElementById("modalPrice").innerText = `₹${product.price.toLocaleString()}`;
  document.getElementById("modalDesc").innerText = product.desc;

  document.getElementById("productModal").style.display = "block";
}

function closeModal() {
  document.getElementById("productModal").style.display = "none";
}

// Initial
displayProducts(products);