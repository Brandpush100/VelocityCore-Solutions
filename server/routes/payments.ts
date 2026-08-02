import { Router, Request, Response } from "express";

const router = Router();

// POST /api/payments/submit-proof
router.post("/submit-proof", async (req: Request, res: Response) => {
  res.json({ message: "Payment proof submission — coming soon" });
});

export default router;
