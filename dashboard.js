// Dashboard JavaScript
const getApiBaseUrl = () => {
  const configured =
    window.MAKAZI_API_URL ||
    window.__MAKAZI_API_URL__ ||
    (typeof window !== "undefined" && window.location.hostname === "localhost"
      ? "http://localhost:5000/api"
      : "") ||
    "https://api.makazi.app/api";

  return configured.replace(/\/$/, "");
};

const API_BASE_URL = getApiBaseUrl();

function updateDashboardUser(user) {
  const profileName = document.querySelector(".profile-name");
  if (profileName) {
    profileName.textContent =
      user?.fullname || user?.email?.split("@")[0] || "User";
  }

  const avatar = document.querySelector(".avatar");
  if (avatar) {
    const initial = (user?.fullname || user?.email || "U")
      .charAt(0)
      .toUpperCase();
    avatar.textContent = initial;
  }
}

async function fetchProfileFromBackend() {
  const token = sessionStorage.getItem("accessToken");
  const savedUser = JSON.parse(localStorage.getItem("user") || "null");

  if (!token || !savedUser) {
    window.location.href = "login.html";
    return;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/auth/profile`, {
      method: "GET",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Profile fetch failed");
    }

    const user = data.user;
    localStorage.setItem("user", JSON.stringify(user));
    updateDashboardUser(user);
  } catch (error) {
    console.error("Profile fetch failed:", error);
    localStorage.removeItem("user");
    sessionStorage.removeItem("accessToken");
    sessionStorage.removeItem("refreshToken");
    window.location.href = "login.html";
  }
}

// Load user info on dashboard
document.addEventListener("DOMContentLoaded", async () => {
  await fetchProfileFromBackend();
});

// Add property function
function addProperty() {
  alert("Add Property feature coming soon");
}

// Add tenant function
function addTenant() {
  alert("Add Tenant feature coming soon");
}

// Logout function
function logout() {
  const token = sessionStorage.getItem("accessToken");
  fetch(`${API_BASE_URL}/auth/logout`, {
    method: "POST",
    credentials: "include",
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  }).catch(() => {});
  localStorage.removeItem("user");
  sessionStorage.removeItem("accessToken");
  window.location.href = "index.html";
}

// Search functionality
const searchInput = document.querySelector(".search-input");
if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase();
    console.log("Searching for:", query);
  });
}

// Navigation
const navItems = document.querySelectorAll(".nav-item");
navItems.forEach((item) => {
  item.addEventListener("click", (e) => {
    e.preventDefault();
    navItems.forEach((n) => n.classList.remove("active"));
    item.classList.add("active");
  });
});
