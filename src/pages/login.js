import { AuthService } from "../model/auth.js";
import { UI } from "../model/ui.js";

export default function Login() {
  return `
    <div class="auth-container">
      <div class="auth-layout">
        <form class="auth-form login-form" id="loginForm" method="post">
          <h1>Login Here!</h1>
          <label class="sr-only" for="loginEmail">Email Address</label>
          <input id="loginEmail" type="email" placeholder="Email Address" autocomplete="email" required />
          <label class="sr-only" for="loginPassword">Password</label>
          <input id="loginPassword" type="password" placeholder="Password" autocomplete="current-password" required />
          <button type="submit">Login</button>
        </form>

        <form class="auth-form signup-form" id="signupForm" method="post">
          <p>don't have an account?</p>
          <h2>Sign Up!</h2>
          <label class="sr-only" for="firstName">First Name</label>
          <input id="firstName" type="text" placeholder="First Name" autocomplete="given-name" required />
          <label class="sr-only" for="lastName">Last Name</label>
          <input id="lastName" type="text" placeholder="Last Name" autocomplete="family-name" required />
          <label class="sr-only" for="signupEmail">Email Address</label>
          <input id="signupEmail" type="email" placeholder="Email Address" autocomplete="email" required />
          <label class="sr-only" for="signupPassword">Password</label>
          <input id="signupPassword" type="password" placeholder="Password" autocomplete="new-password" minlength="6" required />
          <button type="submit">Sign Up</button>
        </form>
      </div>
    </div>
  `;
}

function authError(result) {
  const message = result.error || "Authentication failed. Please try again.";
  if (message.includes("auth/invalid-credential") || message.includes("auth/wrong-password") || message.includes("auth/user-not-found")) {
    return "Incorrect email or password.";
  }
  if (message.includes("auth/email-already-in-use")) return "This email address is already registered.";
  if (message.includes("auth/admin-restricted-operation")) return "Sign-up is disabled in Firebase Authentication. Ask the project administrator to enable account creation.";
  if (message.includes("auth/operation-not-allowed")) return "Email/password sign-in is not enabled in Firebase Authentication.";
  if (message.includes("auth/unauthorized-domain")) return "This domain is not authorized in Firebase Authentication.";
  if (message.includes("auth/network-request-failed")) return "Unable to reach Firebase. Check your internet connection and try again.";
  return message;
}

export function init() {
  const login = document.getElementById("loginForm");
  const signup = document.getElementById("signupForm");

  login.addEventListener("submit", async (event) => {
    event.preventDefault();
    const button = login.querySelector("button");
    button.disabled = true;
    button.textContent = "Logging in...";
    const result = await AuthService.signin(
      document.getElementById("loginEmail").value.trim(),
      document.getElementById("loginPassword").value
    );
    if (result.success) {
      UI.showSuccess("Login successful!");
      window.location.hash = "#home";
    } else {
      UI.showError(authError(result));
      button.disabled = false;
      button.textContent = "Login";
    }
  });

  signup.addEventListener("submit", async (event) => {
    event.preventDefault();
    const button = signup.querySelector("button");
    button.disabled = true;
    button.textContent = "Signing up...";
    const name = `${document.getElementById("firstName").value.trim()} ${document.getElementById("lastName").value.trim()}`.trim();
    const result = await AuthService.signup(
      document.getElementById("signupEmail").value.trim(),
      document.getElementById("signupPassword").value,
      name
    );
    if (result.success) {
      if (result.warning) UI.showWarning(result.warning);
      else UI.showSuccess("Account created!");
      window.location.hash = "#home";
    } else {
      UI.showError(authError(result));
      button.disabled = false;
      button.textContent = "Sign Up";
    }
  });
}
