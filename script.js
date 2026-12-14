document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".main-nav a");

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      if (link.href === "#") {
        event.preventDefault();
      }
      navLinks.forEach((item) => (item.style.color = "rgba(26, 26, 24, 0.78)"));
      link.style.color = "#1a1a18";
    });
  });

  // Check if user is logged in on landing page
  const user = localStorage.getItem("user");
  if (user) {
    const userData = JSON.parse(user);
    if (userData.loggedIn) {
      // Redirect to appropriate dashboard
      if (userData.role === "landlord") {
        // Show landlord button or redirect
        console.log("User is logged in as landlord");
      } else {
        // Show tenant button or redirect
        console.log("User is logged in as tenant");
      }
    }
  }
});
