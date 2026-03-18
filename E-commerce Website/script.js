let products = [];
let cart = [];

// elements
const container = document.getElementById("productContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");
const loader = document.getElementById("loader");
const errorMsg = document.getElementById("error");

// fetch products
function fetchProducts() {
  loader.style.display = "block";

  fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    .then(data => {
      products = data;
      displayProducts(products);
      loader.style.display = "none";
    })
    .catch(() => {
      loader.style.display = "none";
      errorMsg.innerText = "Failed to load products 😢";
    });
}

// display products
function displayProducts(list) {
  container.innerHTML = "";

  list.map(product => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${product.image}">
      <h3>${product.title.slice(0, 50)}</h3>
      <p>₹ ${product.price}</p>
      <p>${product.category}</p>
      <p>⭐ ${product.rating.rate}</p>
      <button>Add to Cart</button>
    `;

    card.querySelector("button").addEventListener("click", () => {
      addToCart(product);
    });

    container.appendChild(card);
  });
}

// search + filter
function filterProducts() {
  let value = searchInput.value.toLowerCase();
  let category = categoryFilter.value;

  let filtered = products.filter(p => {
    let matchText =
      p.title.toLowerCase().includes(value) ||
      p.category.toLowerCase().includes(value);

    let matchCategory =
      category === "all" || p.category === category;

    return matchText && matchCategory;
  });

  displayProducts(filtered);
}

// sorting
document.getElementById("lowToHigh").onclick = () => {
  let sorted = [...products].sort((a, b) => a.price - b.price);
  displayProducts(sorted);
};

document.getElementById("highToLow").onclick = () => {
  let sorted = [...products].sort((a, b) => b.price - a.price);
  displayProducts(sorted);
};

// cart
function addToCart(product) {
  let item = cart.find(p => p.id === product.id);

  if (item) {
    item.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCart();
}

function updateCart() {
  cartCount.innerText = cart.length;

  cartItems.innerHTML = "";

  cart.map(item => {
    let div = document.createElement("div");
    div.className = "cart-item";

    div.innerHTML = `
      ${item.title} (x${item.qty}) - ₹${item.price}
      <button>Remove</button>
    `;

    div.querySelector("button").onclick = () => {
      removeFromCart(item.id);
    };

    cartItems.appendChild(div);
  });

  // total using reduce
  let total = cart.reduce((sum, item) => {
    return sum + item.price * item.qty;
  }, 0);

  totalPrice.innerText = "Total: ₹ " + total.toFixed(2);
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

// events
searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);

// init
fetchProducts();