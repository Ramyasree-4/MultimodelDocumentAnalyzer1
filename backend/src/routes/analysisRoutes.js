import express from "express";
import { createInsights, createSummary, getAnalysis } from "../controllers/analysisController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);
router.get("/:documentId", getAnalysis);
router.post("/:documentId/summary", createSummary);
router.post("/:documentId/insights", createInsights);

export default router;
