import { RecipeService } from "../model/recipe.js";
import { AuthService } from "../model/auth.js";
import { UI } from "../model/ui.js";

export default async function RecipeDetail() {
  // Get recipe ID from hash
  const hash = window.location.hash;
  const recipeId = hash.split("/")[1];

  if (!recipeId) {
    return `
      <div class="recipe-detail">
        <div class="detail-container">
          <div class="empty-state">
            <h2>Recipe not found</h2>
            <button onclick="window.location.hash='#recipes'">Back to Recipes</button>
          </div>
        </div>
      </div>
    `;
  }

  UI.showLoading();
  const result = await RecipeService.getRecipeById(recipeId);
  UI.hideLoading();

  if (!result.success) {
    return `
      <div class="recipe-detail">
        <div class="detail-container">
          <div class="empty-state">
            <h2>Recipe not found</h2>
            <p>${UI.escape(result.error)}</p>
            <button onclick="window.location.hash='#recipes'">Back to Recipes</button>
          </div>
        </div>
      </div>
    `;
  }

  const recipe = result.data;
  const user = AuthService.getCurrentUser();

  const ingredientsHTML = recipe.ingredients.map(ing => `<li>${UI.escape(ing)}</li>`).join("");
  const instructions = Array.isArray(recipe.instructions)
    ? recipe.instructions
    : recipe.instructions.split("\n");
  const instructionsHTML = instructions.map(inst => {
    if (inst.trim()) {
      return `<li>${UI.escape(inst.trim())}</li>`;
    }
    return "";
  }).join("");

  return `
    <div class="recipe-detail">
      <div class="detail-container">
        <div class="detail-header">
          <div class="detail-photo">
            <h1>${UI.escape(recipe.name)}</h1>
            <img src="${UI.escape(RecipeService.imageUrl(recipe.image))}" alt="${UI.escape(recipe.name)}" class="detail-image" />
          </div>
          
          <div class="detail-info">
            <h2>Description:</h2>
            <p>${UI.escape(recipe.description)}</p>
            <h2>Total Time:</h2>
            <p>${UI.escape(recipe.prepTime)}</p>
            <h2>Servings:</h2>
            <p>${UI.escape(recipe.servings)} servings</p>
          </div>
        </div>

        <div class="detail-sections">
          <div class="section">
            <h2>Ingredients:</h2>
            <ul>
              ${ingredientsHTML}
            </ul>
          </div>

          <div class="section">
            <h2>Instructions:</h2>
            <ol>
              ${instructionsHTML || `<li>${UI.escape(recipe.instructions)}</li>`}
            </ol>
          </div>
          ${user && RecipeService.getUserRecipes().some(item => item.id === recipe.id) ? `
            <div class="detail-actions">
              <a class="detail-edit" href="#recipe-edit/${encodeURIComponent(recipe.id)}">Edit Recipe</a>
              <button class="btn-delete" id="deleteBtn">Delete Recipe</button>
            </div>
          ` : ""}
        </div>
      </div>
    </div>
  `;
}

document.addEventListener("click", async (event) => {
  const target = event.target;
  if (!(target instanceof Element) || !target.closest("#deleteBtn")) {
    return;
  }

  if (confirm("Are you sure you want to delete this recipe?")) {
    UI.showLoading();
    const hash = window.location.hash;
    const recipeId = hash.split("/")[1];

    const result = await RecipeService.deleteRecipe(recipeId);
    UI.hideLoading();

    if (result.success) {
      UI.showSuccess("Recipe deleted successfully!");
      setTimeout(() => {
        window.location.hash = "#recipes";
      }, 1500);
    } else {
      UI.showError(result.error || "Failed to delete recipe");
    }
  }
});
