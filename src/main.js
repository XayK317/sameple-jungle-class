import "./sass/styles.scss";
import { loadPage } from "./model/model.js";
import { AuthService } from "./model/auth.js";
import { UI } from "./model/ui.js";

// Initialize hamburger menu
function initHamburgerMenu() {
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
    hamburger.setAttribute("aria-expanded", String(navMenu.classList.contains("active")));
  });

  // Close menu when a link is clicked
  const navLinks = navMenu.querySelectorAll(".nav-link");
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });
}

// Update navigation based on auth state
function updateAuthNav(user) {
  const authLink = document.getElementById("authLink");
  const logoutLink = document.getElementById("logoutLink");
  const yourRecipesLink = document.getElementById("yourRecipesLink");

  if (user) {
    authLink.style.display = "none";
    logoutLink.style.display = "block";
    yourRecipesLink.style.display = "block";
  } else {
    authLink.style.display = "block";
    logoutLink.style.display = "none";
    yourRecipesLink.style.display = "none";
  }
}

// Handle logout
function setupLogout() {
  const logoutLink = document.getElementById("logoutLink");
  logoutLink.addEventListener("click", async (e) => {
    e.preventDefault();
    const result = await AuthService.logout();
    if (result.success) {
      window.location.hash = "#home";
    } else {
      UI.showError(result.error || "Unable to log out.");
    }
  });
}

// Setup auth link
function setupAuthLink() {
  const authLink = document.getElementById("authLink");
  authLink.addEventListener("click", (e) => {
    e.preventDefault();
    window.location.hash = "#login";
  });
}

function changeRoute() {
  let hashTag = window.location.hash;
  let pageID = hashTag.replace("#", "");

  if (!pageID) {
    pageID = "home";
  }

  document.body.className = `route-${pageID.split("/")[0]}`;
  document.querySelectorAll(".nav-link").forEach(link => {
    const active = link.getAttribute("href") === `#${pageID.split("/")[0]}`;
    link.classList.toggle("is-current", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  loadPage(pageID);
}

function initApp() {
  const currentUrl = new URL(window.location.href);
  if (["email", "password", "confirmPassword"].some(key => currentUrl.searchParams.has(key))) {
    ["email", "password", "confirmPassword"].forEach(key => currentUrl.searchParams.delete(key));
    window.history.replaceState(window.history.state, "", currentUrl);
  }
  initHamburgerMenu();
  setupAuthLink();
  setupLogout();

  // Check auth state
  AuthService.onAuthStateChanged((user) => {
    updateAuthNav(user);
    if (window.location.hash.startsWith("#recipe-create") || window.location.hash.startsWith("#recipe-edit/") || window.location.hash === "#your-recipes") {
      changeRoute();
    }
  });

  window.addEventListener("hashchange", changeRoute);
  
  // Wait for persisted Firebase auth before resolving protected routes.
  AuthService.ready().then(changeRoute).catch(error => {
    console.error("Unable to initialize authentication:", error);
    UI.showError("Unable to initialize authentication. Please reload the page.");
  });
}

initApp();
