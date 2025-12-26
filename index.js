import express from "express";
import dotenv from "dotenv";
import connectDB from "./database/connection.js";
import recipeRoutes from "./routes/recipeRoutes.js";

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Recipes API is running successfully 🚀");
});

app.use("/api/recipes", recipeRoutes);

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
