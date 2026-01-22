const books = [
  //english
  { title: "ENGLISH", price: 300, img: "https://imgs.search.brave.com/2EhTfqrdxx75owEV8xwP-Gp9cnOY45j44Bfwz_9AHQo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/c3VyYWJvb2tzLmNv/bS8vQ2FjaGUvQm9v/a3MvMTYwMDAwLzE1/OTE3Mi9pbWFnZXMv/TGFyZ2UvMjAyNTMx/NTYwNTYwc2c0NS5q/cGc" },
  { title: "TAMIL", price: 400, img: "https://imgs.search.brave.com/x1z0NdC2h9uUvyIQXfMXZmKwIYFyGIc6fM0w1D8HIms/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/c3VyYWJvb2tzLmNv/bS8vQ2FjaGUvQm9v/a3MvNjUwMDAvNjQ2/MTMvaW1hZ2VzL0xh/cmdlLzIwMjUzMTU2/MDQ4NnNnNDIuanBn" },
  { title: "SOCIAL SCIENCE", price: 330, img: "https://imgs.search.brave.com/j_Iwn4aaCu4wXIFmQuoUW04qyOG7btdPZ0SFxYXFKEs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/ODFmUnVUbEFTT0wu/anBn" },
  { title: "MATHS", price: 376, img: "https://imgs.search.brave.com/8o858RF_GcHvW3RNgsLvXGveuxd-p4z_5lPTkLBr5OA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NTEwRkdxRjZMaUwu/anBn" },
  { title: "TAMIL", price: 489, img: "https://imgs.search.brave.com/7JuxkhyUmr6TjO6UL9TnPVy75ehfSpv5ZiwUhm8atzs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9ydWtt/aW5pbTIuZmxpeGNh/cnQuY29tL2ltYWdl/LzQxNi80MTYva282/Mnh6azAvcmVnaW9u/YWxib29rcy85LzQv/ZS9rb25hci10YW1p/bC1ndWlkZS0xMC10/aC1zdGFuZGFyZC1v/cmlnaW5hbC1pbWFn/Mnp6OW5nZjJ0czl3/LmpwZWc_cT03MA" },
  { title: "SCIENCE", price: 345, img: "https://imgs.search.brave.com/GCM_-rBPS2d_6H0oJmcCJDjhxgXxHBo9MgL2LGGwo38/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/ODFRekIwYXVaQUwu/anBn" },
  { title: "MATHS", price: 250, img: "https://imgs.search.brave.com/1RKenfxGNH702hl_uBoD0MX4u4NvjRW9eq8X2vs-nwg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/c3VyYWJvb2tzLmNv/bS8vQ2FjaGUvQm9v/a3MvNjUwMDAvNjQ2/MTQvaW1hZ2VzL0xh/cmdlLzIwMjUzMTU2/MTIxOXNnNDkuanBn" },
  { title: "TAMIL", price: 350, img: "https://imgs.search.brave.com/mBd-dZ5cgx_4jOhn2v_WXCowr-N9aClt-KGO-vmOQfs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/OTFHOHFzZXp0Vkwu/anBn" },
  { title: "SCIENCE", price: 299, img: "https://imgs.search.brave.com/j5IwZZHyVRkPnDdRH29-GYDnmFON27Xvk67BVEgouxo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NjFGM2ZHR25mYkwu/anBn" },
  { title: "SCIENCE ", price: 399, img: "https://imgs.search.brave.com/JSiGDDJaxl2rk-PrqiwCOUn-2Hp1gD_Mi_3dMszMuZA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/ODFPTkp6N3lnbEwu/anBn" },  
  { title: "TNPSC", price: 789, img: "https://imgs.search.brave.com/mWSaNPyeFPJcIddCcjldlkrrMVdF-4LsnUV6hPe7jDY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/c3VyYWJvb2tzLmNv/bS8vQ2FjaGUvQm9v/a3MvMTcwMDAwLzE2/OTIwMi9pbWFnZXMv/TGFyZ2UvMjAyNTQy/NTUzNjc0YjEwMzUu/anBn" },
  { title: "TNPSC", price: 789, img: "https://imgs.search.brave.com/jpSUW67KFBc6CxDCQpatDz6wy4Aj8VEaXeU9ApMaSXE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NTFGbmVrTDA5dkwu/X0FDLl9TUjE4MCwy/MzAuanBn" }, 
  { title: "TNPSC", price: 789, img: "https://imgs.search.brave.com/PDQ8tYOQfz9saEFGZWJKMIq2VvDxJCcU1jRKORMprQw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/c3VyYWJvb2tzLmNv/bS8vQ2FjaGUvQm9v/a3MvMjg1MDAwLzI4/MTQyMC9pbWFnZXMv/TGFyZ2UvMjAyNTQx/NDYwNjNiMTA1NS5q/cGc" },
  { title: "TNPSC", price: 789, img: "https://imgs.search.brave.com/3qcsvF6gBagwvcLE2yhdrygL1wiVxT4Q2b9bs5EXGHo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/c3VyYWJvb2tzLmNv/bS8vQ2FjaGUvQm9v/a3MvMjA1MDAwLzIw/MDI1OS9pbWFnZXMv/TGFyZ2UvMjAyNTUx/OTM5NjM5c2cyNjIu/anBn" },
  { title: "TNPSC", price: 789, img: "https://imgs.search.brave.com/xvw9bAfIKW3EemHxJNHkblHYraE-QsG1QEUO6Iw43qk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NTFISkhMRy15N0wu/anBn" },
  { title: "TNPSC", price: 789, img: "https://imgs.search.brave.com/kHIwLJt27XC9yoHzUwNYL-VhI9YNWMPvvy5hM4arqpM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/ODFzTUwyZ0tQbUwu/anBn" },
  { title: "TNPSC", price: 789, img: "https://imgs.search.brave.com/9bYYa9CUcMzfWfyH5QCfezzg0Ij9wCxWkeoTqJbHHno/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9teWJv/b2tzZmFjdG9yeS5j/b20vd3AtY29udGVu/dC91cGxvYWRzLzIw/MjMvMDcvMTF0aC1E/b24tRW5nLUd1aWRl/LndlYnA" },
  { title: "TNPSC", price: 789, img: "https://imgs.search.brave.com/3Jq-ajonJhijaeMorfoGmT-NT160sWhY8GDx4mCpmWQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9yb3V0/ZW15Ym9vay5jb20v/dXBsb2Fkcy9wcm9k/dWN0SW1hZ2UvbWVk/aXVtL3Byb2R1Y3Qx/NjMwNzYxMTMyLmpw/Zw" },
  { title: "TNPSC", price: 789, img: "https://imgs.search.brave.com/qEb_cotHqnLYvbZI3IMa9h4kiEc6tAtHdA3t8kOOHXE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/ODFGRTh4UWM4V0wu/anBn" },
  { title: "TNPSC", price: 789, img: "https://imgs.search.brave.com/MDTwo54uSDp9JnpiJ1U6w-kTezj-kvOrvkt9PlZ9L1Q/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9yb3V0/ZW15Ym9vay5jb20v/dXBsb2Fkcy9wcm9k/dWN0SW1hZ2UvbWVk/aXVtL3Byb2R1Y3Qx/NjgzODg1Njk4Lmpw/Zw" },
  { title: "TNPSC", price: 789, img: "https://imgs.search.brave.com/altXSgIqG8guRoiUR1JTYwgEwAjubssN_hPyzfaPmrQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly81Lmlt/aW1nLmNvbS9kYXRh/NS9TRUxMRVIvRGVm/YXVsdC8yMDIxLzIv/WlQvVUEvTkcvNDk1/NTkxMDQvZnVsbC1t/YXJrcy1lbmdsaXNo/LWNvcmUtMTJ0aC1z/dGQtZ3VpZGUtMTAw/MHgxMDAwLmpwZw" },
  { title: "TNPSC", price: 789, img: "https://imgs.search.brave.com/_V0eec9UwwXMe_FwYjSxpyeFf4vZZczL-acTOFVVwco/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/ODFPK2dZc2EwcUwu/anBn" },
  { title: "TNPSC", price: 789, img: "https://imgs.search.brave.com/-uEGdtdUML5FT96wErGuDYlTyO3ZkZgUhJjxnAu4VYg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9yb3V0/ZW15Ym9vay5jb20v/dXBsb2Fkcy9wcm9k/dWN0SW1hZ2UvbWVk/aXVtL3Byb2R1Y3Qx/NzE3MTQ1NDcwLmpw/Zw" },
    { title: "TNPSC", price: 789, img: "https://imgs.search.brave.com/zGSS_Sn-HrnQA8kjZdKbfdTw0Xy9gAirTXIOy_ndb4A/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/c3VyYWJvb2tzLmNv/bS8vQ2FjaGUvQm9v/a3MvMjA1MDAwLzIw/MDI2Ny9pbWFnZXMv/TGFyZ2UvMjAyNTUx/OTM5NDYyc2cyNzgu/anBn"},
    { title: "TNPSC", price: 789, img: "https://imgs.search.brave.com/1miJVGNTMY1aUuuaeSWx6GgaUoGFXx0CEYl42o2E-8Y/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/ODFGRERyTExKcUwu/anBn"}
];

let cartCount = 0;
let cartTotal = 0;

function loadBooks() {
  const bookList = document.getElementById("book-list");
  bookList.innerHTML = "";
  books.forEach(book => {
    const div = document.createElement("div");
    div.className = "book-card";
    div.innerHTML = `
      <img src="${book.img}" alt="${book.title}">
      <h3>${book.title}</h3>
      <p>Price: ₹${book.price}</p>
      <button onclick="addToCart(${book.price})">Add to Cart</button>
    `;
    bookList.appendChild(div);
  });
}

function addToCart(price) {
  cartCount++;
  cartTotal += price;
  document.getElementById("cart-count").innerText = cartCount;
  document.getElementById("cart-total").innerText = cartTotal;
}

function handlePay() {
  if (cartCount === 0) {
    alert("Your cart is empty!");
    return;
  }

  // Go to payment.html and pass the total as query parameter
  window.location.href = `payment.html?amount=${cartTotal}`;
}

function handleRegister(event) {
  event.preventDefault();
  const username = document.getElementById('reg-username').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const password = document.getElementById('reg-password').value;
  const confirmPassword = document.getElementById('reg-confirm-password').value;

  if (!username || !email || !password || !confirmPassword) {
    alert('Please fill all fields.');
    return;
  }
  if (password !== confirmPassword) {
    alert('Passwords do not match!');
    return;
  }

  alert(`Registration successful! Welcome, ${username}`);
  showPage('books');
  event.target.reset();
}

function showPage(page) {
  const sections = document.querySelectorAll("main section");
  sections.forEach(section => section.classList.add("hidden"));
  const target = document.getElementById(`${page}-page`);
  if (target) {
    target.classList.remove("hidden");

    if (page === "books") {
      loadBooks();
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".category-card").forEach(card => {
    card.addEventListener("click", () => {
      alert(`You selected: ${card.textContent}`);
      showPage('books');
    });
  });
});

function handleContact(event) {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name && email && message) {
    alert(`Thank you, ${name}! We'll reply to ${email} soon.`);
    document.querySelector(".contact-form").reset();
  } else {
    alert("Please fill in all fields.");
  }
}

function handleLogin(event) {
  event.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const usernamePattern = /^[a-zA-Z][a-zA-Z0-9]*$/;

  if (usernamePattern.test(username) && password) {
    alert("Login successful!");
    showPage("categories");
  } else {
    alert("Invalid credentials.");
  }
}

showPage("home");
