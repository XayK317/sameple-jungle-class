import { UI } from "./ui.js";

const pages = import.meta.glob("../pages/*.js");
let navigation = 0;

export async function loadPage(pageID) {
  const app = document.querySelector("#app");
  const currentNavigation = ++navigation;
  
  // Handle dynamic routes like recipe/1, recipe-edit/1
  let basePage = pageID;
  
  if (pageID.includes("/")) {
    basePage = pageID.split("/")[0];
  }

  const path = `../pages/${basePage}.js`;

  if (!pages[path]) {
    app.innerHTML = `
      <div class="empty-state" style="text-align: center; padding: 60px 20px; margin-top: 80px;">
        <h2>404 - Page Not Found</h2>
        <p>The page you're looking for doesn't exist.</p>
        <button onclick="window.location.hash='#home'" style="padding: 10px 20px; background-color: var(--primary-color); color: white; border: none; border-radius: 8px; cursor: pointer;">Back to Home</button>
      </div>
    `;
    return;
  }

  try {
    const module = await pages[path]();
    const content = await module.default();
    if (currentNavigation !== navigation || window.location.hash.slice(1) !== (pageID === "home" && !window.location.hash ? "" : pageID)) {
      return;
    }
    app.innerHTML = content;
    if (module.init) module.init();
  } catch (error) {
    if (currentNavigation !== navigation) return;
    console.error("Error loading page:", error);
    app.innerHTML = `
      <div class="empty-state" style="text-align: center; padding: 60px 20px; margin-top: 80px;">
        <h2>Error Loading Page</h2>
        <p>${UI.escape(error.message)}</p>
        <button onclick="window.location.hash='#home'" style="padding: 10px 20px; background-color: var(--primary-color); color: white; border: none; border-radius: 8px; cursor: pointer;">Back to Home</button>
      </div>
    `;
  }
}

