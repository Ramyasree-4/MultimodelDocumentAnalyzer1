import PDFDocument from "pdfkit";
import Analysis from "../models/Analysis.js";
import Chat from "../models/Chat.js";
import { findOwnedDocument } from "../services/documentAccessService.js";

async function buildReport(documentId, userId) {
  const document = await findOwnedDocument(documentId, userId);
  const analysis = await Analysis.findOne({ documentId: document._id });
  const chat = await Chat.findOne({ documentId: document._id, userId });

  return {
    document: {
      id: document._id,
      originalName: document.originalName,
      fileType: document.fileType,
      uploadDate: document.createdAt,
      analysisStatus: document.analysisStatus
    },
    analysis,
    chatHighlights: chat?.messages?.slice(-10) || []
  };
}

export async function exportJson(req, res, next) {
  try {
    const report = await buildReport(req.params.documentId, req.user._id);
    res.setHeader("Content-Disposition", `attachment; filename="document-report-${req.params.documentId}.json"`);
    res.json(report);
  } catch (error) {
    next(error);
  }
}

export async function exportPdf(req, res, next) {
  try {
    const report = await buildReport(req.params.documentId, req.user._id);
    const pdf = new PDFDocument({ margin: 48 });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="document-report-${req.params.documentId}.pdf"`);

    pdf.pipe(res);
    pdf.fontSize(20).text("Multimodal Document Analyzer Report");
    pdf.moveDown();
    pdf.fontSize(14).text(report.document.originalName);
    pdf.fontSize(10).text(`Uploaded: ${new Date(report.document.uploadDate).toLocaleString()}`);
    pdf.moveDown();

    const analysis = report.analysis || {};
    pdf.fontSize(16).text("Summary");
    pdf.fontSize(11).text(analysis.summary || "No summary available.");
    pdf.moveDown();

    pdf.fontSize(16).text("Key Points");
    (analysis.keyPoints || []).forEach((point) => pdf.fontSize(11).text(`- ${point}`));
    pdf.moveDown();

    pdf.fontSize(16).text("Insights");
    pdf.fontSize(11).text(`Sentiment: ${analysis.sentiment || "Neutral"}`);
    pdf.text(`Category: ${analysis.category || "General"}`);
    pdf.text(`Topics: ${(analysis.topics || []).join(", ") || "None"}`);
    pdf.text(`Keywords: ${(analysis.keywords || []).join(", ") || "None"}`);
    pdf.moveDown();

    pdf.fontSize(16).text("Recent Chat Highlights");
    (report.chatHighlights || []).forEach((message) => {
      pdf.fontSize(11).text(`${message.role}: ${message.content}`);
    });

    pdf.end();
  } catch (error) {
    next(error);
  }
}
