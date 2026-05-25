import mongoose from "mongoose";

const analysisSchema = new mongoose.Schema(
  {
    documentId: { type: mongoose.Schema.Types.ObjectId, ref: "Document", required: true, unique: true },
    summary: { type: String, default: "" },
    detailedSummary: { type: String, default: "" },
    keyPoints: [{ type: String }],
    importantQuotes: [{ type: String }],
    keywords: [{ type: String }],
    topics: [{ type: String }],
    entities: [{ type: String }],
    sentiment: { type: String, default: "Neutral" },
    importantDates: [{ type: String }],
    actionItems: [{ type: String }],
    risks: [{ type: String }],
    category: { type: String, default: "General" }
  },
  { timestamps: true }
);

export default mongoose.model("Analysis", analysisSchema);
