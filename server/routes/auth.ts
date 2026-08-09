import { Router, Request, Response } from "express";
import { supabase } from "../db";

const router = Router();

// POST /api/auth/register
router.post("/register", async (req: Request, res: Response) => {
  res.json({ message: "Auth register — coming soon" });
});

// POST /api/auth/login
router.post("/login", async (req: Request, res: Response) => {
  res.json({ message: "Auth login — coming soon" });
});

export default router;
