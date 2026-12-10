import { AuthService } from "../model/auth.js";
import { RecipeService } from "../model/recipe.js";
import { UI } from "../model/ui.js";
import { recipeCard, initDeleteButtons } from "./recipes.js";

export default function YourRecipes() {
  const user = AuthService.getCurrentUser();
  if (!user) {
    window.location.hash = "#login";
    return "";
  }
  const name = user.displayName ? ` ${UI.escape(user.displayName.split(" ")[0])}` : "";
  const recipes = RecipeService.getUserRecipes();
  return `
    <section class="recipes-container your-recipes">
      <div class="recipes-header"><h1>Hey${name}, here are your recipes!</h1></div>
      <div class="recipes-grid">
        ${recipes.length ? recipes.map(recipe => recipeCard(recipe, true)).join("") : `<div class="empty-state"><p>You haven't created any recipes yet.</p><a href="#recipe-create">Create Recipe</a></div>`}
      </div>
    </section>
  `;
}

export function init() {
  initDeleteButtons();
}
