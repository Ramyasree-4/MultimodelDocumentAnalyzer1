import fs from "fs/promises";
import Document from "../models/Document.js";
import Analysis from "../models/Analysis.js";
import Chat from "../models/Chat.js";
import { extractTextFromFile } from "../services/textExtractionService.js";
import { generateInsights, generateSummary } from "../services/mistralService.js";
import { findOwnedDocument } from "../services/documentAccessService.js";

export async function upload(req, res, next) {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Choose a document to upload." });
    }

    const document = await Document.create({
      userId: req.user._id,
      originalName: req.file.originalname,
      fileName: req.file.filename,
      fileType: req.file.originalname.split(".").pop()?.toLowerCase() || "unknown",
      mimeType: req.file.mimetype,
      fileSize: req.file.size,
      filePath: req.file.path,
      analysisStatus: "extracting"
    });

    try {
      const extractedText = await extractTextFromFile(req.file.path, req.file.mimetype);
      document.extractedText = extractedText.trim();

      if (document.extractedText) {
        const [summary, insights] = await Promise.all([
          generateSummary(document.extractedText),
          generateInsights(document.extractedText)
        ]);

        await Analysis.findOneAndUpdate(
          { documentId: document._id },
          { documentId: document._id, ...summary, ...insights },
          { upsert: true, new: true, setDefaultsOnInsert: true }
        );
        document.analysisStatus = "analyzed";
      } else {
        document.analysisStatus = "uploaded";
      }
    } catch (error) {
      document.analysisStatus = "failed";
      document.extractedText = document.extractedText || "";
      console.error("Document analysis failed", error.message);
    }

    await document.save();
    const analysis = await Analysis.findOne({ documentId: document._id });
    res.status(201).json({ document, analysis });
  } catch (error) {
    next(error);
  }
}

export async function listDocuments(req, res, next) {
  try {
    const documents = await Document.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json({ documents });
  } catch (error) {
    next(error);
  }
}

export async function getDocument(req, res, next) {
  try {
    const document = await findOwnedDocument(req.params.id, req.user._id);
    const analysis = await Analysis.findOne({ documentId: document._id });
    res.json({ document, analysis });
  } catch (error) {
    next(error);
  }
}

export async function deleteDocument(req, res, next) {
  try {
    const document = await findOwnedDocument(req.params.id, req.user._id);
    await Promise.all([
      Analysis.deleteOne({ documentId: document._id }),
      Chat.deleteOne({ documentId: document._id, userId: req.user._id }),
      Document.deleteOne({ _id: document._id })
    ]);

    await fs.unlink(document.filePath).catch(() => {});
    res.json({ message: "Document deleted." });
  } catch (error) {
    next(error);
  }
}
