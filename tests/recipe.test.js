import test from "node:test";
import assert from "node:assert/strict";
import { RecipeService } from "../src/model/recipe.js";

test("created recipes are browsable, editable, and removable", async t => {
  const originalFetch = globalThis.fetch;
  const originalStorage = globalThis.localStorage;
  let stored = null;
  globalThis.fetch = async () => ({ ok: true, json: async () => [{ id: 1, name: "Starter" }] });
  globalThis.localStorage = {
    getItem: () => stored,
    setItem: (key, value) => { stored = value; }
  };
  t.after(() => {
    globalThis.fetch = originalFetch;
    globalThis.localStorage = originalStorage;
  });

  const created = await RecipeService.createRecipe({ name: "Mine" });
  assert.equal(created.success, true);
  assert.deepEqual((await RecipeService.getAllRecipes()).data.map(recipe => recipe.name), ["Starter", "Mine"]);
  assert.equal((await RecipeService.getRecipeById(created.data.id)).data.name, "Mine");
  assert.equal((await RecipeService.updateRecipe(created.data.id, { name: "Edited" })).data.name, "Edited");
  assert.equal((await RecipeService.getRecipeById(created.data.id)).data.name, "Edited");
  assert.equal((await RecipeService.deleteRecipe(created.data.id)).success, true);
  assert.equal((await RecipeService.getRecipeById(created.data.id)).success, false);
  assert.equal((await RecipeService.deleteRecipe(created.data.id)).success, false);
});

test("recipe loading reports HTTP errors", async t => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => ({ ok: false, status: 503 });
  t.after(() => { globalThis.fetch = originalFetch; });

  assert.deepEqual(await RecipeService.getAllRecipes(), {
    success: false,
    error: "Unable to load recipes (503)"
  });
});
