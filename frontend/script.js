
// Display if the student is logged in or not
let isLoggedIn = !!localStorage.getItem("token");;

document.body.addEventListener('click', function(event) {
  if (event.target.classList.contains('add-to-cart')) {
    if (!isLoggedIn) {
      showMessage('You need to login', 'error');
    } else {
      showMessage('Item added to cart', 'success');
    }
  }
});
// fetching the books


function showMessage(message, type) {
  // Remove existing message if any
  let existingMessage = document.querySelector('.temp-message');
  if (existingMessage) {
    existingMessage.remove();
  }

  // Create a new message element
  let messageDiv = document.createElement('div');
  messageDiv.classList.add('temp-message', type);
  messageDiv.innerText = message;

  // Style the message
  messageDiv.style.position = 'fixed';
  messageDiv.style.top = '20%';
  messageDiv.style.left = '50%';
  messageDiv.style.transform = 'translateX(-50%)';
  messageDiv.style.backgroundColor = '#000';  // Black background
  messageDiv.style.color = '#fff';  // White text
  messageDiv.style.padding = '10px 20px';
  messageDiv.style.borderRadius = '5px';
  messageDiv.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
  messageDiv.style.zIndex = '1000';
  messageDiv.style.fontSize = '16px';
  messageDiv.style.fontWeight = 'bold';
  messageDiv.style.textAlign = 'center';
  messageDiv.style.minWidth = '200px';

  document.body.appendChild(messageDiv);

  // Remove the message after 2 seconds
  setTimeout(() => {
    messageDiv.remove();
  }, 2000);
}

// navigation list
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function pay(){
  
    const token = localStorage.getItem("token");

    if (!token) {
        alert("Please login before placing an order.");
        window.location.href = "index.html";
        return;
    }

    window.location.href = "checkout.html";

}

// Student login form
var flex = 1;

function log() {
  if (flex === 1) {
    document.getElementById('container2').style.display = 'flex';
    

    flex = 2;
    document.getElementById('container').style.opacity = '0.5';
    document.getElementById('nav').style.opacity = '0.5';
    document.getElementById('carousle').style.opacity = '0.5';
    document.getElementById('btns').style.opacity = '0.5';
    } else if (flex === 2) {
    document.getElementById('container2').style.display = 'none';
    document.getElementById('container').style.opacity = '';
    document.getElementById('nav').style.opacity = '';
    document.getElementById('carousle').style.opacity = '';
    document.getElementById('btns').style.opacity = '';
    flex = 1;
  }
}


function sell() {
  if (flex === 1) {
    document.getElementById('sellercontainer').style.display = 'flex';
    flex = 2;
    document.getElementById('container').style.opacity = '0.5';
    document.getElementById('nav').style.opacity = '0.5';
    document.getElementById('carousle').style.opacity = '0.5';
  } else if (flex === 2) {
    document.getElementById('sellercontainer').style.display = 'none';
    document.getElementById('container').style.opacity = '';
    document.getElementById('nav').style.opacity = '';
    document.getElementById('carousle').style.opacity = '';
    flex = 1;
  }
}

async function registerSeller() {
const name = document.getElementById("signup-name").value;
const email = document.getElementById("signup-email").value;
const password = document.getElementById("signup-password").value;

const response = await fetch('/seller/signup', {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify({ name, email, password })
});

const data = await response.json();
alert(data.message);
}


async function loginSeller() {
const email = document.getElementById("login-email").value;
const password = document.getElementById("login-password").value;

const response = await fetch("/seller/login", {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify({ email, password })
});

const data = await response.json();
if (response.ok) {
alert("Login successful!");
localStorage.setItem("sellerId", data.seller.id);
localStorage.setItem("token", data.token);
window.location.href = "admin.html";
} else {
alert(data.error);
}
}


function sella(){
  window.location.href="admin.html";
}

// latest
function switchForm(type) {
  if (type === "login") {
      document.getElementById("loginBlock").classList.add("active");
      document.getElementById("signupBlock").classList.remove("active");
  } else {
      document.getElementById("signupBlock").classList.add("active");
      document.getElementById("loginBlock").classList.remove("active");
  }
}

function swiftForm(type) {
  if (type === "login") {
      document.getElementById("loginseller").classList.add("active");
      document.getElementById("signupseller").classList.remove("active");
  } else {
      document.getElementById("signupseller").classList.add("active");
      document.getElementById("loginseller").classList.remove("active");
  }
}

// Restrict phone number input to 10 digits
function validatePhone(input) {
  input.value = input.value.replace(/\D/g, "").slice(0, 10);
}

// Handle Seller Signup
async function sellerSignup(event) {
  event.preventDefault();
  const name = document.getElementById("sellerName").value;
  const contact = document.getElementById("sellerSignupContact").value;
  const password = document.getElementById("sellerSignupPassword").value;

  const response = await fetch("/api/seller/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: name, contact, password })
  });

  const data = await response.json();
  if (response.ok) {
      alert("Signup successful! Please log in.");
      switchForm("login");
  } else {
      alert(data.error);
  }
}

// Handle Seller Login
async function sellerLogin(event) {
  event.preventDefault();
  const contact = document.getElementById("sellerLoginContact").value;
  const password = document.getElementById("sellerPassword").value;

  const response = await fetch("/api/seller/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contact, password })
  });

  const data = await response.json();
  if (response.ok) {
      alert("Login successful!");
      localStorage.setItem("sellerToken", data.token);
      window.location.href = "admin.html";
  } else {
      alert(data.error);
  }
}


// Function to close the login/signup modal
function closeForm() {
  document.getElementById("container2").style.display = "none";
}

function buy(){
  window.location.href="cart.html";
}

///////////////////////////
function addToCart(productName, productImage, productPrices) {
  // Ensure price is a valid number
  let price = parseFloat(productPrices);
  if (isNaN(price) || price <= 0) {
    alert("Invalid price. Please try again.");
    return;
  }

  // Retrieve existing cart items or initialize an empty array
  let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

  // Create a new cart item object
  const cartItem = {
    name: productName,
    image: productImage,
    price: price // Store price as a number
  };

  // Add item to cart
  cartItems.push(cartItem);
  localStorage.setItem("cartItems", JSON.stringify(cartItems));

  // Update total amount and cart count
  updateTotalAmount();
  updateCartCount();
}
// Function to update cart count
function updateCartCount() {
    let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
    let cartCountElement = document.getElementById("cartcount");

    if (cartCountElement) {
        cartCountElement.innerText = cartItems.length;
    }
}
// Function to calculate and store total amount
function updateTotalAmount() {
    let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
    let totalAmount = cartItems.reduce((total, item) => total + item.price, 0);
    localStorage.setItem("totalAmount", totalAmount.toFixed(2));
}

// Ensure cart count is updated when the page loads
document.addEventListener("DOMContentLoaded", updateCartCount);

function loop() {
  const container10 = document.getElementById("container10");
  const container11 = document.getElementById("container11");
  const container12 = document.getElementById("container12");

  if (!container10 || !container11 || !container12) return;

  var proNames = ['Artificial Intelligence', 'C language', 'Computer Architecture', 'Database Design'];
  var images = ["img/pro-1.jpeg", "img/1-removebg-preview.png", "img/3.jpeg", "img/design.jpeg"];
  var prices = new Array(100, 110, 130, 100);
  var html = '';

  for (var i = 0; i < proNames.length; i++) {
    html += `
      <div class="container">
        <img src="${images[i]}" alt="Product Image ${i + 1}" class="product-image" />
        <div class="details">
          <p id="proName">${proNames[i]}</p>
          <p class="price"><span>₹ ${prices[i]}</span></p>
          <button class="add-to-cart" onclick="addToCart('${proNames[i]}', '${images[i]}', ${prices[i]})">Add to Cart</button>
        </div>
      </div>
    `;
  }
  container10.innerHTML = html;

  proNames = ['Statistics', 'Math', 'Science', 'Finance'];
  images = ["img/b.com-1.jpeg", "img/b.com-2.jpeg", "img/b.com-3.jpeg", "img/b.com-4.jpeg"];
  prices = new Array(100, 120, 110, 100);
  html = '';

  for (i = 0; i < proNames.length; i++) {
    html += `
      <div class="container">
        <img src="${images[i]}" alt="Product Image ${i + 1}" class="product-image" />
        <div class="details">
          <p id="proName">${proNames[i]}</p>
          <p class="price"><span>₹ ${prices[i]}</span></p>
          <button class="add-to-cart" onclick="addToCart('${proNames[i]}', '${images[i]}', ${prices[i]})">Add to Cart</button>
        </div>
      </div>
    `;
  }
  container11.innerHTML = html;

  proNames = ['Marketing Research', 'Bussiness Economics', 'Principles of Management', 'Finance'];
  images = ["img/marketresearch.jpeg", "img/buseconomics.jpeg", "img/prin-of-mgnt.jpeg", "img/pro-1.jpeg"];
  prices = new Array(100, 120, 110, 100);
  html = '';

  for (i = 0; i < proNames.length; i++) {
    html += `
      <div class="container">
        <img src="${images[i]}" alt="Product Image ${i + 1}" class="product-image" />
        <div class="details">
          <p id="proName">${proNames[i]}</p>
          <p class="price"><span>₹ ${prices[i]}</span></p>
          <button class="add-to-cart" onclick="addToCart('${proNames[i]}', '${images[i]}', ${prices[i]})">Add to Cart</button>
        </div>
      </div>
    `;
  }
  container12.innerHTML = html;
}

loop();

function view() {
  window.location.href = "cart.html";
}

// User icon dropdown
function toggleDropdown() {
  const dropdown = document.querySelector(".user-dropdown");
  if (dropdown) {
    dropdown.classList.toggle("active");
  }
}

// Close dropdown when clicking outside
document.addEventListener("click", function (event) {
  let dropdown = document.querySelector(".user-dropdown");
  if (dropdown && !dropdown.contains(event.target)) {
    dropdown.classList.remove("active");
  }
});

// User Signup Form
const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const username = document.getElementById("username").value;
    const contact = document.getElementById("signupContact").value;
    const password = document.getElementById("signupPassword").value;

    try {
      const response = await fetch('/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, contact, password }),
      });

      const data = await response.json();
      if (response.ok) {
        alert(data.message || "User created successfully!");
      } else {
        alert(data.error || "Signup failed");
      }
    } catch (error) {
      console.error("Signup error:", error);
      alert("Failed to signup. Check console for details.");
    }
  });
}

// User Login Form
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const contact = document.getElementById("loginContact").value;
    const password = document.getElementById("password").value;

    if (!contact || !password) {
      alert("Please enter both contact and password!");
      return;
    }

    try {
      const response = await fetch('/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contact, password }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Login successful!");
        localStorage.setItem("token", data.token);
        window.location.href = "index.html";
      } else {
        alert(data.error);
      }
    } catch (error) {
      console.error("Login Error:", error);
      alert("Something went wrong. Please try again.");
    }
  });
}
