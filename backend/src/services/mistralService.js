import { Mistral } from "@mistralai/mistralai";

const model = process.env.MISTRAL_MODEL || "mistral-large-latest";

function getClient() {
  if (!process.env.MISTRAL_API_KEY) {
    const error = new Error("Mistral API key is not configured.");
    error.publicMessage = "AI analysis is not configured yet.";
    throw error;
  }

  return new Mistral({ apiKey: process.env.MISTRAL_API_KEY });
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
    importantQuotes: toStringArray(value?.importantQuotes)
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
    category: toStringValue(value?.category, "General")
  };
}

async function complete(messages, responseFormat = "text") {
  const client = getClient();
  const result = await client.chat.complete({
    model,
    messages,
    temperature: 0.2,
    responseFormat: responseFormat === "json" ? { type: "json_object" } : undefined
  });

  return result.choices?.[0]?.message?.content || "";
}

export async function generateSummary(documentText) {
  const content = await complete(
    [
      {
        role: "system",
        content:
          "You summarize documents for researchers and professionals. Return strict JSON with summary, detailedSummary, keyPoints, and importantQuotes."
      },
      {
        role: "user",
        content: `Analyze this document and return JSON only:\n\n${limitContext(documentText)}`
      }
    ],
    "json"
  );

  return normalizeSummary(parseJsonResponse(content), content);
}

export async function generateInsights(documentText) {
  const content = await complete(
    [
      {
        role: "system",
        content:
          "Extract document intelligence. Return strict JSON with keywords, topics, entities, sentiment, importantDates, actionItems, risks, and category."
      },
      {
        role: "user",
        content: `Extract insights from this document and return JSON only:\n\n${limitContext(documentText)}`
      }
    ],
    "json"
  );

  return normalizeInsights(parseJsonResponse(content));
}

export async function answerQuestion(documentText, question) {
  return complete([
    {
      role: "system",
      content:
        "Answer only from the provided document. If the document does not contain enough information, say exactly: The document does not contain enough information to answer that."
    },
    {
      role: "user",
      content: `Document:\n${limitContext(documentText)}\n\nQuestion: ${question}`
    }
  ]);
}
