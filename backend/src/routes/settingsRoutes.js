import express from "express";
import { deleteAccount, updateSettings } from "../controllers/settingsController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);
router.patch("/profile", updateSettings);
router.delete("/account", deleteAccount);

export default router;
