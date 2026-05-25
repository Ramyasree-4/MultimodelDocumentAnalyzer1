import Analysis from "../models/Analysis.js";
import { findOwnedDocument } from "../services/documentAccessService.js";
import { generateInsights, generateSummary } from "../services/mistralService.js";

export async function getAnalysis(req, res, next) {
  try {
    const document = await findOwnedDocument(req.params.documentId, req.user._id);
    const analysis = await Analysis.findOne({ documentId: document._id });
    res.json({ document, analysis });
  } catch (error) {
    next(error);
  }
}

export async function createSummary(req, res, next) {
  try {
    const document = await findOwnedDocument(req.params.documentId, req.user._id);
    if (!document.extractedText) {
      return res.status(400).json({ message: "No extractable text was found in this document." });
    }

    const summary = await generateSummary(document.extractedText);
    const analysis = await Analysis.findOneAndUpdate(
      { documentId: document._id },
      { documentId: document._id, ...summary },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    res.json({ analysis });
  } catch (error) {
    next(error);
  }
}

export async function createInsights(req, res, next) {
  try {
    const document = await findOwnedDocument(req.params.documentId, req.user._id);
    if (!document.extractedText) {
      return res.status(400).json({ message: "No extractable text was found in this document." });
    }

    const insights = await generateInsights(document.extractedText);
    const analysis = await Analysis.findOneAndUpdate(
      { documentId: document._id },
      { documentId: document._id, ...insights },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    res.json({ analysis });
  } catch (error) {
    next(error);
  }
}
