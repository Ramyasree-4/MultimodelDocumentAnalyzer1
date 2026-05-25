import Document from "../models/Document.js";

export async function findOwnedDocument(documentId, userId) {
  const document = await Document.findOne({ _id: documentId, userId });
  if (!document) {
    const error = new Error("Document not found.");
    error.publicMessage = "Document not found.";
    throw error;
  }
  return document;
}
