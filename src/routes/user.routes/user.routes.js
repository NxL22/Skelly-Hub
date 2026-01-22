import { Router } from "express";
import { CreateUser } from "../../service/user.service.js";

const userRoutes = Router();


// Ruta de saludo: GET /user/holis
userRoutes.get("/holis", (_req, res) => {
  res.json({ message: "Holis desde userRoutes!" });
});

userRoutes.post("/create", async (req, res) => {
  try {
    const result = await CreateUser(req.body);
    return res.status(201).json(result);
  } catch (error) {
    console.error(error);

    return res.status(error.status ?? 500).json({
      error: error.message ?? "Error interno del servidor",
    });
  }
});

//GET ALL USERS
userRoutes.get("/", (_req, res) => {
  res.json({ message: "User route is working!" });
});

userRoutes.get("/:id", (req, res) => {
  const { id } = req.params;
  res.json({ message: `User route with ID: ${id}` });
});

userRoutes.put("/:id", (req, res) => {
  const { id } = req.params;
  res.json({ message: `Update user with ID: ${id}` });
});
userRoutes.delete("/:id", (req, res) => {
  const { id } = req.params;
  res.json({ message: `Delete user with ID: ${id}` });
});
  
export default userRoutes;
