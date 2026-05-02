function goToServices() {
  window.location.href = "service.html";
}
function goToBooking(service) {
  localStorage.setItem("service", service);
  window.location.href = "booking.html";
}

// Handle booking submit
function submitBooking(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const service = document.getElementById("service").value;
  const date = document.getElementById("date").value;

  // Create booking object
  const booking = {
    name: name,
    service: service,
    date: date,
    status: "Pending"
  };

  // Get existing bookings
  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  // Add new booking
  bookings.push(booking);

  // Save back
  localStorage.setItem("bookings", JSON.stringify(bookings));

  // Redirect
  window.location.href = "confirmation.html";
}

function goToBookings() {
  window.location.href = "my-bookings.html";
}

function adminLogin() {
  const email = document.getElementById("adminEmail").value;
  const pass = document.getElementById("adminPass").value;

  if (email === "admin@gmail.com" && pass === "1234") {

    // Save login session
    localStorage.setItem("isAdmin", "true");

    window.location.href = "dashboard.html";
  } else {
    showToast("Invalid credentials ❌");
  }
}
// Load bookings in admin dashboard
function loadAdminBookings() {
  const table = document.getElementById("adminTable");

  if (!table) return;

  const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  bookings.forEach((b, index) => {
    const row = table.insertRow();

    row.insertCell(0).innerText = b.name;
    row.insertCell(1).innerText = b.service;
    row.insertCell(2).innerText = b.date;

    const statusCell = row.insertCell(3);
    statusCell.innerText = b.status;

    const actionCell = row.insertCell(4);

    actionCell.innerHTML = `
      <button onclick="updateStatus(${index}, 'Confirmed')">✔</button>
      <button onclick="updateStatus(${index}, 'Rejected')">❌</button>
    `;
  });
}

// Update booking status
function updateStatus(index, newStatus) {
  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  bookings[index].status = newStatus;

  localStorage.setItem("bookings", JSON.stringify(bookings));

  location.reload();
}

// Delete booking
function deleteBooking(index) {
  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  bookings.splice(index, 1); // remove item

  localStorage.setItem("bookings", JSON.stringify(bookings));

  location.reload(); // refresh page
}

function logout() {
  localStorage.removeItem("isAdmin");
  window.location.href = "admin-login.html";
}

function toggleDarkMode() {
  const isDark = document.body.classList.toggle("dark");

  // Save user preference
  localStorage.setItem("theme", isDark ? "dark" : "light");

  updateThemeIcon();
}

function updateThemeIcon() {
  const btn = document.getElementById("themeToggle");

  if (!btn) return;

  if (document.body.classList.contains("dark")) {
    btn.innerText = "☀️";
  } else {
    btn.innerText = "🌙";
  }
}

function showToast(message) {
  const toast = document.getElementById("toast");

  if (!toast) return;

  toast.innerText = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// Filter functions
function filterCategory(category) {
  const cards = document.querySelectorAll(".service-card");

  cards.forEach(card => {
    const cat = card.getAttribute("data-category");

    if (category === "all" || cat === category) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

function filterServices() {
  const input = document.getElementById("search").value.toLowerCase();
  const cards = document.querySelectorAll(".service-card");

  cards.forEach(card => {
    const text = card.innerText.toLowerCase();

    if (text.includes(input)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

// Animation on scroll
window.addEventListener("scroll", () => {
  const cards = document.querySelectorAll(".service-card");

  cards.forEach(card => {
    const top = card.getBoundingClientRect().top;

    if (top < window.innerHeight - 50) {
      card.classList.add("show");
    }
  });
});

window.addEventListener('load', function () {

  // Protect dashboard
  if (window.location.pathname.includes("dashboard.html")) {
    const isAdmin = localStorage.getItem("isAdmin");

    if (isAdmin !== "true") {
      window.location.href = "admin-login.html";
    }
  }

  // Load saved theme
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
  }

  updateThemeIcon();

  // Booking page auto-fill
  const savedService = localStorage.getItem("service");
  const serviceDropdown = document.getElementById("service");

  if (savedService && serviceDropdown) {
    serviceDropdown.value = savedService;
  }

  // User bookings table
  const table = document.getElementById("bookingTable");

  if (table) {
    const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    bookings.forEach((b, index) => {
      const row = table.insertRow();

      row.insertCell(0).innerText = b.name;
      row.insertCell(1).innerText = b.service;
      row.insertCell(2).innerText = b.date;
      row.insertCell(3).innerText = b.status;

      const actionCell = row.insertCell(4);
      actionCell.innerHTML = `<button onclick="deleteBooking(${index})">Delete</button>`;
    });
  }

  // Admin dashboard
  loadAdminBookings();

  const ctx = document.getElementById("chart");

  if (ctx) {
    new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Pending', 'Confirmed', 'Completed'],
        datasets: [{
          data: [8, 12, 5],
          backgroundColor: ['orange', 'green', 'blue']
        }]
      }
    });
  }
});
