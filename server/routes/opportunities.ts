import { Router, Request, Response } from "express";

const router = Router();

// GET /api/opportunities
router.get("/", async (req: Request, res: Response) => {
  res.json({ opportunities: [], message: "Opportunity feed — coming soon" });
});

export default router;
