import express from "express";
import { exportJson, exportPdf } from "../controllers/exportController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);
router.get("/:documentId/json", exportJson);
router.get("/:documentId/pdf", exportPdf);

export default router;
