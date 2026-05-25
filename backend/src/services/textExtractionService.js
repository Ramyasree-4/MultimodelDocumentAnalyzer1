import fs from "fs/promises";
import pdfParse from "pdf-parse";
import mammoth from "mammoth";
import { createWorker } from "tesseract.js";

export async function extractTextFromFile(filePath, mimeType) {
  if (mimeType === "text/plain") {
    return fs.readFile(filePath, "utf8");
  }

  if (mimeType === "application/pdf") {
    const buffer = await fs.readFile(filePath);
    const parsed = await pdfParse(buffer);
    return parsed.text || "";
  }

  if (mimeType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
    const result = await mammoth.extractRawText({ path: filePath });
    return result.value || "";
  }

  if (mimeType.startsWith("image/")) {
    const worker = await createWorker("eng");
    const result = await worker.recognize(filePath);
    await worker.terminate();
    return result.data.text || "";
  }

  return "";
}
