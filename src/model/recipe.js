export class RecipeService {
  static async getAllRecipes() {
    try {
      const response = await fetch("./recipes.json");
      if (!response.ok) throw new Error(`Unable to load recipes (${response.status})`);
      const recipes = await response.json();
      return { success: true, data: [...recipes, ...this.getUserRecipes()] };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static async getRecipeById(id) {
    try {
      const result = await this.getAllRecipes();
      if (!result.success) return result;
      const recipes = result.data;
      const recipe = recipes.find(r => r.id === parseInt(id));
      if (!recipe) {
        return { success: false, error: "Recipe not found" };
      }
      return { success: true, data: recipe };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static async createRecipe(recipe) {
    try {
      // In a real app, this would save to a database
      // For now, we'll store in localStorage
      let recipes = JSON.parse(localStorage.getItem("userRecipes") || "[]");
      recipe.id = Date.now();
      recipes.push(recipe);
      localStorage.setItem("userRecipes", JSON.stringify(recipes));
      return { success: true, data: recipe };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static async updateRecipe(id, updates) {
    try {
      let recipes = JSON.parse(localStorage.getItem("userRecipes") || "[]");
      const index = recipes.findIndex(r => r.id === parseInt(id));
      if (index === -1) {
        return { success: false, error: "Recipe not found" };
      }
      recipes[index] = { ...recipes[index], ...updates };
      localStorage.setItem("userRecipes", JSON.stringify(recipes));
      return { success: true, data: recipes[index] };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static async deleteRecipe(id) {
    try {
      let recipes = JSON.parse(localStorage.getItem("userRecipes") || "[]");
      const index = recipes.findIndex(r => r.id === parseInt(id));
      if (index === -1) return { success: false, error: "Recipe not found" };
      recipes.splice(index, 1);
      localStorage.setItem("userRecipes", JSON.stringify(recipes));
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static getUserRecipes() {
    return JSON.parse(localStorage.getItem("userRecipes") || "[]");
  }

  static imageUrl(image) {
    return image === "/images/recipe-pizza.jpg" ? "./images/recipe-pizza.jpg" : image;
  }
}
