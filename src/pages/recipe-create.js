import { RecipeService } from "../model/recipe.js";
import { AuthService } from "../model/auth.js";
import { UI } from "../model/ui.js";

function arrayFields(values, kind) {
  const entries = [...values];
  while (entries.length < 3) entries.push("");
  return entries.map((value, index) => `
    <div class="array-item">
      <label class="sr-only" for="${kind}-${index}">${kind} ${index + 1}</label>
      <input id="${kind}-${index}" class="${kind}-input" type="text" placeholder="${kind === "ingredient" ? "Ingredient" : "Instruction"} #${index + 1}" value="${UI.escape(value)}" />
      ${index >= 3 ? `<button type="button" class="remove-item" aria-label="Remove ${kind}">&times;</button>` : ""}
    </div>
  `).join("");
}

export default async function RecipeForm() {
  const isEdit = window.location.hash.startsWith("#recipe-edit/");
  const user = AuthService.getCurrentUser();
  if (!user) {
    window.location.hash = "#login";
    return "";
  }
  let recipe = null;
  if (isEdit) {
    const id = Number(window.location.hash.split("/")[1]);
    recipe = RecipeService.getUserRecipes().find(item => item.id === id);
    if (!recipe) {
      return `<div class="recipe-form"><div class="empty-state"><h2>Recipe not found</h2><a href="#your-recipes">Your Recipes</a></div></div>`;
    }
  }
  const instructions = recipe
    ? (Array.isArray(recipe.instructions) ? recipe.instructions : recipe.instructions.split("\n"))
    : [];
  const name = user.displayName ? ` ${UI.escape(user.displayName.split(" ")[0])}` : "";
  const categories = ["Appetizer", "Main", "Side", "Dessert", "Beverage", "Salad", "Curry", "Rice", "Pizza"];
  return `
    <section class="recipe-form">
      <div class="form-container">
        <h1>Hey${name}, ${isEdit ? "edit" : "create"} your recipe!</h1>
        <form id="recipeFormElement" method="post">
          <div class="recipe-basic-fields">
            <div class="image-field">
              <label class="sr-only" for="recipeImage">Recipe image URL</label>
              <input type="text" id="recipeImage" placeholder="${isEdit ? "Edit" : "Add"} Recipe Image (URL)" value="${recipe && !recipe.image.startsWith("data:") ? UI.escape(recipe.image) : ""}" />
              <label class="attach-button" for="recipeImageFile">Attach File</label>
              <input type="file" id="recipeImageFile" accept="image/*" />
            </div>
            <label class="sr-only" for="recipeName">Recipe Name</label>
            <input id="recipeName" type="text" placeholder="Recipe Name" value="${UI.escape(recipe?.name || "")}" required />
            <label class="sr-only" for="recipeDescription">Recipe Description</label>
            <textarea id="recipeDescription" placeholder="Recipe Description" rows="1" required>${UI.escape(recipe?.description || "")}</textarea>
            <label class="sr-only" for="recipePrepTime">Recipe Total Time</label>
            <input id="recipePrepTime" type="text" placeholder="Recipe Total Time" value="${UI.escape(recipe?.prepTime || "")}" required />
            <label class="sr-only" for="recipeServings">Recipe Serving Size</label>
            <input id="recipeServings" type="number" min="1" placeholder="Recipe Serving Size" value="${UI.escape(recipe?.servings || "")}" required />
            <label class="sr-only" for="recipeCategory">Recipe Category</label>
            <select id="recipeCategory" required>
              <option value="">Recipe Category</option>
              ${categories.map(category => `<option value="${category}" ${recipe?.category === category ? "selected" : ""}>${category}</option>`).join("")}
            </select>
          </div>
          <section class="form-array-section">
            <h2>${isEdit ? "Edit" : "Enter"} Ingredients:</h2>
            <div id="ingredientsArray">${arrayFields(recipe?.ingredients || [], "ingredient")}</div>
            <button type="button" class="add-item" data-kind="ingredient" aria-label="Add ingredient">+</button>
          </section>
          <section class="form-array-section">
            <h2>${isEdit ? "Edit" : "Enter"} Instructions:</h2>
            <div id="instructionsArray">${arrayFields(instructions, "instruction")}</div>
            <button type="button" class="add-item" data-kind="instruction" aria-label="Add instruction">+</button>
          </section>
          <div class="form-actions">
            <button type="submit" class="btn-submit">${isEdit ? "Submit Changes" : "Create Recipe"}</button>
            <button type="button" class="btn-cancel" onclick="window.history.back()">Cancel</button>
          </div>
        </form>
      </div>
    </section>
  `;
}

function readImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Could not read the selected image."));
    reader.readAsDataURL(file);
  });
}

export function init() {
  const form = document.getElementById("recipeFormElement");
  if (!form) return;
  const isEdit = window.location.hash.startsWith("#recipe-edit/");
  form.addEventListener("click", event => {
    const add = event.target.closest(".add-item");
    if (add) {
      const kind = add.dataset.kind;
      const container = document.getElementById(kind === "ingredient" ? "ingredientsArray" : "instructionsArray");
      const item = document.createElement("div");
      item.className = "array-item";
      const input = document.createElement("input");
      input.type = "text";
      input.className = `${kind}-input`;
      input.placeholder = `${kind === "ingredient" ? "Ingredient" : "Instruction"} #${container.children.length + 1}`;
      input.setAttribute("aria-label", input.placeholder);
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "remove-item";
      remove.setAttribute("aria-label", `Remove ${kind}`);
      remove.textContent = "×";
      item.append(input, remove);
      container.append(item);
      input.focus();
    }
    if (event.target.closest(".remove-item")) event.target.closest(".array-item").remove();
  });
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const ingredients = Array.from(form.querySelectorAll(".ingredient-input"), input => input.value.trim()).filter(Boolean);
    const instructions = Array.from(form.querySelectorAll(".instruction-input"), input => input.value.trim()).filter(Boolean);
    if (!ingredients.length || !instructions.length) {
      UI.showError("Enter at least one ingredient and instruction.");
      return;
    }
    const file = document.getElementById("recipeImageFile").files[0];
    if (file && file.size > 2 * 1024 * 1024) {
      UI.showError("Please choose an image smaller than 2 MB.");
      return;
    }
    const button = form.querySelector(".btn-submit");
    button.disabled = true;
    try {
      const id = Number(window.location.hash.split("/")[1]);
      const existing = isEdit ? RecipeService.getUserRecipes().find(item => item.id === id) : null;
      const image = file ? await readImage(file) : document.getElementById("recipeImage").value.trim() || existing?.image || "./images/recipe-pizza.jpg";
      const recipe = {
        name: document.getElementById("recipeName").value.trim(),
        category: document.getElementById("recipeCategory").value,
        description: document.getElementById("recipeDescription").value.trim(),
        image,
        prepTime: document.getElementById("recipePrepTime").value.trim(),
        servings: Number(document.getElementById("recipeServings").value),
        ingredients,
        instructions: instructions.join("\n")
      };
      const result = isEdit ? await RecipeService.updateRecipe(id, recipe) : await RecipeService.createRecipe(recipe);
      if (!result.success) throw new Error(result.error);
      UI.showSuccess(isEdit ? "Recipe updated!" : "Recipe created!");
      window.location.hash = "#your-recipes";
    } catch (error) {
      UI.showError(error.message || "Failed to save recipe.");
      button.disabled = false;
    }
  });
}
