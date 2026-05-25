import Chat from "../models/Chat.js";
import { findOwnedDocument } from "../services/documentAccessService.js";
import { answerQuestion } from "../services/mistralService.js";

export async function getChat(req, res, next) {
  try {
    const document = await findOwnedDocument(req.params.documentId, req.user._id);
    const chat = await Chat.findOne({ documentId: document._id, userId: req.user._id });
    res.json({ messages: chat?.messages || [] });
  } catch (error) {
    next(error);
  }
}

export async function askQuestion(req, res, next) {
  try {
    const { question } = req.body;
    if (!question || question.trim().length < 2) {
      return res.status(400).json({ message: "Ask a question about the document." });
    }

    const document = await findOwnedDocument(req.params.documentId, req.user._id);
    if (!document.extractedText) {
      return res.status(400).json({ message: "No extractable text was found in this document." });
    }

    const answer = await answerQuestion(document.extractedText, question.trim());
    const chat = await Chat.findOneAndUpdate(
      { documentId: document._id, userId: req.user._id },
      {
        $setOnInsert: { documentId: document._id, userId: req.user._id },
        $push: {
          messages: [
            { role: "user", content: question.trim() },
            { role: "assistant", content: answer }
          ]
        }
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    res.json({ answer, messages: chat.messages });
  } catch (error) {
    next(error);
  }
}
