// API Configuration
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

let selectedRole = null;
let isLoading = false;

function selectRole(role) {
  selectedRole = role;
  document.getElementById("roleSelection").style.display = "none";
  document.getElementById("signupForm").classList.remove("hidden");

  if (role === "landlord") {
    document.getElementById("landlordFields").classList.remove("hidden");
    document.getElementById("company").required = true;
  } else {
    document.getElementById("landlordFields").classList.add("hidden");
    document.getElementById("company").required = false;
  }
}

function goBack() {
  selectedRole = null;
  document.getElementById("roleSelection").style.display = "grid";
  document.getElementById("signupForm").classList.add("hidden");
}

function showMessage(message, type = "error") {
  let messageDiv = document.getElementById("authMessage");
  if (!messageDiv) {
    messageDiv = document.createElement("div");
    messageDiv.id = "authMessage";
    messageDiv.style.padding = "12px 16px";
    messageDiv.style.marginBottom = "16px";
    messageDiv.style.borderRadius = "8px";
    messageDiv.style.fontWeight = "600";
    messageDiv.style.display = "none";
    const authForm =
      document.querySelector(".auth-form") ||
      document.querySelector(".role-selection");
    if (authForm) {
      authForm.parentNode.insertBefore(messageDiv, authForm);
    }
  }

  messageDiv.textContent = message;
  messageDiv.style.display = "block";
  messageDiv.style.backgroundColor = type === "error" ? "#fee2e2" : "#dcfce7";
  messageDiv.style.color = type === "error" ? "#991b1b" : "#166534";

  if (type === "success") {
    setTimeout(() => {
      messageDiv.style.display = "none";
    }, 3000);
  }
}

function setLoadingState(button, loading) {
  if (loading) {
    button.disabled = true;
    button.textContent = "Loading...";
    button.style.opacity = "0.6";
  } else {
    button.disabled = false;
    button.textContent = "Sign In";
    button.style.opacity = "1";
  }
}

// Handle login form submission
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (isLoading) return;

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const submitButton = e.target.querySelector('button[type="submit"]');

    try {
      isLoading = true;
      setLoadingState(submitButton, true);

      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        showMessage(data.message || "Login failed", "error");
        return;
      }

      // Store tokens and user
      if (data.tokens) {
        sessionStorage.setItem("accessToken", data.tokens.accessToken);
        localStorage.setItem("user", JSON.stringify(data.user));
      }

      showMessage("Login successful! Redirecting...", "success");

      setTimeout(() => {
        if (data.user.role === "landlord") {
          window.location.href = "landlord-dashboard.html";
        } else {
          window.location.href = "tenant-dashboard.html";
        }
      }, 1500);
    } catch (error) {
      console.error("Login error:", error);
      showMessage(
        error.message || "An error occurred. Please try again.",
        "error",
      );
    } finally {
      isLoading = false;
      setLoadingState(submitButton, false);
    }
  });
}

// Handle signup form submission
const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (isLoading) return;

    const fullname = document.getElementById("fullname").value;
    const email = document.getElementById("signup-email").value;
    const password = document.getElementById("signup-password").value;
    const confirmPassword = document.getElementById("confirm-password").value;
    const company = document.getElementById("company").value;
    const submitButton = e.target.querySelector('button[type="submit"]');

    try {
      isLoading = true;
      setLoadingState(submitButton, true);

      const response = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullname,
          email,
          password,
          confirmPassword,
          role: selectedRole,
          company: selectedRole === "landlord" ? company : undefined,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        showMessage(data.message || "Signup failed", "error");
        return;
      }

      // Store tokens and user
      if (data.tokens) {
        sessionStorage.setItem("accessToken", data.tokens.accessToken);
        localStorage.setItem("user", JSON.stringify(data.user));
      }

      showMessage("Account created successfully! Redirecting...", "success");

      setTimeout(() => {
        if (selectedRole === "landlord") {
          window.location.href = "landlord-dashboard.html";
        } else {
          window.location.href = "tenant-dashboard.html";
        }
      }, 1500);
    } catch (error) {
      console.error("Signup error:", error);
      showMessage(
        error.message || "An error occurred. Please try again.",
        "error",
      );
    } finally {
      isLoading = false;
      setLoadingState(submitButton, false);
    }
  });
}

// Check if user is logged in
function checkAuth() {
  const user = localStorage.getItem("user");
  const accessToken = sessionStorage.getItem("accessToken");

  if (!user || !accessToken) {
    // Redirect to login if not authenticated
    const currentPage = window.location.pathname.split("/").pop();
    if (
      currentPage === "landlord-dashboard.html" ||
      currentPage === "tenant-dashboard.html"
    ) {
      window.location.href = "login.html";
    }
  }
}

// Logout function
function logout() {
  const accessToken = sessionStorage.getItem("accessToken");
  fetch(`${API_BASE_URL}/auth/logout`, {
    method: "POST",
    credentials: "include",
    headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
  }).catch(() => {});
  localStorage.removeItem("user");
  sessionStorage.removeItem("accessToken");
  window.location.href = "index.html";
}

// Check auth on page load
document.addEventListener("DOMContentLoaded", checkAuth);
