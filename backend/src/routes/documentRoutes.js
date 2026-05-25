import express from "express";
import { deleteDocument, getDocument, listDocuments, upload } from "../controllers/documentController.js";
import { protect } from "../middleware/authMiddleware.js";
import { uploadDocument } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.use(protect);
router.post("/upload", uploadDocument.single("document"), upload);
router.get("/", listDocuments);
router.get("/:id", getDocument);
router.delete("/:id", deleteDocument);

export default router;
