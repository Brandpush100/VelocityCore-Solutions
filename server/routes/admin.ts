import { Router, Request, Response } from "express";

const router = Router();

// GET /api/admin/payments
router.get("/payments", async (req: Request, res: Response) => {
  res.json({ payments: [], message: "Admin payments — coming soon" });
});

export default router;
