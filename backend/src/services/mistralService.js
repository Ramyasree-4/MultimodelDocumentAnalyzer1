import { ChatMistralAI } from "@langchain/mistralai";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";

const model = process.env.MISTRAL_MODEL || "mistral-large-latest";

function getClient() {
  if (!process.env.MISTRAL_API_KEY) {
    const error = new Error("Mistral API key is not configured.");
    error.publicMessage = "AI analysis is not configured yet.";
    throw error;
  }

  return new ChatMistralAI({
    apiKey: process.env.MISTRAL_API_KEY,
    model,
    temperature: 0.2,
  });
}

function limitContext(text = "") {
  return text.slice(0, 28000);
}

function parseJsonResponse(content) {
  try {
    const cleaned = content.replace(/^```json\s*/i, "").replace(/```$/i, "").trim();
    return JSON.parse(cleaned);
  } catch (_error) {
    return null;
  }
}

function toStringArray(value) {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => {
      if (typeof item === "string") return item;
      if (item && typeof item === "object") {
        return item.name || item.title || item.text || item.value || JSON.stringify(item);
      }
      return item == null ? "" : String(item);
    })
    .map((item) => item.trim())
    .filter(Boolean);
}

function toStringValue(value, fallback = "") {
  if (typeof value === "string") return value;
  if (value && typeof value === "object") {
    return value.overall || value.label || value.name || value.category || JSON.stringify(value);
  }
  return value == null ? fallback : String(value);
}

function normalizeSummary(value, fallbackText = "") {
  return {
    summary: toStringValue(value?.summary, fallbackText),
    detailedSummary: toStringValue(value?.detailedSummary, value?.summary || fallbackText),
    keyPoints: toStringArray(value?.keyPoints),
    importantQuotes: toStringArray(value?.importantQuotes),
  };
}

function normalizeInsights(value) {
  return {
    keywords: toStringArray(value?.keywords),
    topics: toStringArray(value?.topics),
    entities: toStringArray(value?.entities),
    sentiment: toStringValue(value?.sentiment, "Neutral"),
    importantDates: toStringArray(value?.importantDates),
    actionItems: toStringArray(value?.actionItems),
    risks: toStringArray(value?.risks),
    category: toStringValue(value?.category, "General"),
  };
}

async function complete(systemPrompt, userPrompt) {
  const llm = getClient();
  const messages = [
    new SystemMessage(systemPrompt),
    new HumanMessage(userPrompt),
  ];
  const response = await llm.invoke(messages);
  return response.content || "";
}

export async function generateSummary(documentText) {
  const content = await complete(
    "You summarize documents for researchers and professionals. Return strict JSON with summary, detailedSummary, keyPoints, and importantQuotes.",
    `Analyze this document and return JSON only:\n\n${limitContext(documentText)}`
  );
  return normalizeSummary(parseJsonResponse(content), content);
}

export async function generateInsights(documentText) {
  const content = await complete(
    "Extract document intelligence. Return strict JSON with keywords, topics, entities, sentiment, importantDates, actionItems, risks, and category.",
    `Extract insights from this document and return JSON only:\n\n${limitContext(documentText)}`
  );
  return normalizeInsights(parseJsonResponse(content));
}

export async function answerQuestion(documentText, question) {
  return complete(
    "Answer only from the provided document. If the document does not contain enough information, say exactly: The document does not contain enough information to answer that.",
    `Document:\n${limitContext(documentText)}\n\nQuestion: ${question}`
  );
}
