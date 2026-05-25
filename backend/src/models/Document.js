import mongoose from "mongoose";

const documentSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    originalName: { type: String, required: true },
    fileName: { type: String, required: true },
    fileType: { type: String, required: true },
    mimeType: { type: String, required: true },
    fileSize: { type: Number, required: true },
    filePath: { type: String, required: true },
    extractedText: { type: String, default: "" },
    analysisStatus: {
      type: String,
      enum: ["uploaded", "extracting", "analyzed", "failed"],
      default: "uploaded"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Document", documentSchema);
