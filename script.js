// BIGGOALS WEBSITE

document.addEventListener("DOMContentLoaded", () => {

  // Smooth navigation
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const target = document.querySelector(link.getAttribute("href"));

      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  });

  // Reveal sections on scroll
  const sections = document.querySelectorAll(
    ".hero-content, .collection, .about"
  );

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, {
    threshold: 0.15
  });

  sections.forEach(section => observer.observe(section));

  console.log("BIGGOALS website loaded successfully!");
});
// BIGGOALS SHOPPING BAG

let cart = [];

const addButtons = document.querySelectorAll(".add-btn");

addButtons.forEach(button => {
  button.addEventListener("click", () => {

    const product = button.dataset.product;
    const price = Number(button.dataset.price);
    const sizeId = button.dataset.size;

    const size = document.getElementById(sizeId).value;

    if (!size) {
      alert("Please select your size first!");
      return;
    }

    cart.push({
      product: product,
      price: price,
      size: size
    });

    updateCart();

    button.textContent = "ADDED ✓";

    setTimeout(() => {
      button.textContent = "ADD TO BAG +";
    }, 1200);

  });
});

function updateCart() {

  const cartCount = document.getElementById("cartCount");
  const cartItems = document.getElementById("cartItems");
  const cartMessage = document.getElementById("cartMessage");
  const cartTotal = document.getElementById("cartTotal");

  cartCount.textContent = `YOUR BAG (${cart.length})`;

  cartMessage.textContent = cart.length
    ? "YOUR SELECTED PRODUCTS"
    : "YOUR BAG IS EMPTY";

  cartItems.innerHTML = "";

  let total = 0;

  cart.forEach(item => {

    total += item.price;

    const row = document.createElement("div");
    row.className = "cart-item";

    const name = document.createElement("span");
    name.textContent = `${item.product} / SIZE ${item.size}`;

    const price = document.createElement("strong");
    price.textContent = `₹${item.price}`;

    row.append(name, price);
    cartItems.appendChild(row);

  });

  cartTotal.textContent = `TOTAL: ₹${total}`;
}

updateCart();