import Recipe from "../models/recipe.js";

// CREATE
export const createRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.create(req.body);
    res.status(201).json(recipe);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// READ ALL
export const getAllRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find();
    res.json(recipes);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

// READ BY ID
export const getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe)
      return res.status(404).json({ message: "Recipe not found" });

    res.json(recipe);
  } catch {
    res.status(400).json({ message: "Invalid ID" });
  }
};

// UPDATE
export const updateRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!recipe)
      return res.status(404).json({ message: "Recipe not found" });

    res.json(recipe);
  } catch {
    res.status(400).json({ message: "Invalid ID" });
  }
};

// DELETE
export const deleteRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findByIdAndDelete(req.params.id);
    if (!recipe)
      return res.status(404).json({ message: "Recipe not found" });

    res.json({ message: "Recipe deleted successfully" });
  } catch {
    res.status(400).json({ message: "Invalid ID" });
  }
};
