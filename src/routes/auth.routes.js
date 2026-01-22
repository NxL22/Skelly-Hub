import { Router } from "express";

const authRoutes = Router();


//JWT Authentication middleware can be added here
authRoutes.post("/login", (req, res) => {
  // Handle user login
  res.send("Login endpoint");
}
);