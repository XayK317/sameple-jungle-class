import { RecipeService } from "../model/recipe.js";
import { AuthService } from "../model/auth.js";
import { UI } from "../model/ui.js";

export function recipeCard(recipe, owned = false) {
  const name = UI.escape(recipe.name);
  const id = encodeURIComponent(recipe.id);
  return `
    <article class="recipe-card" data-category="${UI.escape(recipe.category)}">
      <div class="recipe-image-wrap">
        <img src="${UI.escape(RecipeService.imageUrl(recipe.image))}" alt="${name}" class="recipe-image" />
        ${owned ? `<a class="recipe-view-button" href="#recipe/${id}">View</a>` : ""}
      </div>
      <div class="recipe-content">
        <h3><a href="#recipe/${id}">${name}</a></h3>
        <p>${UI.escape(recipe.description)}</p>
        <div class="recipe-meta">
          <span><img src="./images/time.svg" alt="" />${UI.escape(recipe.prepTime)}</span>
          <span><img src="./images/servings.svg" alt="" />${UI.escape(recipe.servings)} servings</span>
        </div>
      </div>
      ${owned ? `<div class="recipe-actions"><a href="#recipe-edit/${id}">Edit Recipe</a><button type="button" class="delete-recipe" data-id="${id}">Delete</button></div>` : ""}
    </article>
  `;
}

export default async function Recipes() {
  UI.showLoading();
  const result = await RecipeService.getAllRecipes();
  UI.hideLoading();
  if (!result.success) {
    return `<section class="recipes-container"><div class="empty-state"><h2>Unable to load recipes</h2><p>${UI.escape(result.error)}</p></div></section>`;
  }
  const userIds = new Set(RecipeService.getUserRecipes().map(recipe => recipe.id));
  return `
    <section class="recipes-container">
      <div class="recipes-header">
        <h1>Recipes: Try some today!</h1>
        <label class="sr-only" for="recipeSearch">Search recipes</label>
        <input type="search" id="recipeSearch" placeholder="Search recipes..." />
      </div>
      <div class="recipes-grid" id="recipesGrid">
        ${result.data.map(recipe => recipeCard(recipe, Boolean(AuthService.getCurrentUser()) && userIds.has(recipe.id))).join("")}
      </div>
    </section>
  `;
}

export function init() {
  const search = document.getElementById("recipeSearch");
  if (!search) return;
  search.addEventListener("input", () => {
    const query = search.value.toLowerCase();
    document.querySelectorAll(".recipes-grid .recipe-card").forEach(card => {
      card.hidden = !card.querySelector("h3").textContent.toLowerCase().includes(query)
        && !card.dataset.category.toLowerCase().includes(query);
    });
  });
  initDeleteButtons();
}

export function initDeleteButtons() {
  document.querySelectorAll(".delete-recipe").forEach(button => {
    button.addEventListener("click", async () => {
      if (!confirm("Are you sure you want to delete this recipe?")) return;
      const result = await RecipeService.deleteRecipe(button.dataset.id);
      if (result.success) {
        button.closest(".recipe-card").remove();
        UI.showSuccess("Recipe deleted successfully!");
      } else {
        UI.showError(result.error || "Failed to delete recipe");
      }
    });
  });
}
