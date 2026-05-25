import { UploadCloud } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../components/PageHeader.jsx";
import api from "../services/api.js";

export default function UploadDocument() {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!file) {
      setError("Choose a document before uploading.");
      return;
    }

    setError("");
    setLoading(true);
    const data = new FormData();
    data.append("document", file);

    try {
      const response = await api.post("/documents/upload", data, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      navigate(`/app/dashboard/${response.data.document._id}`);
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Upload failed. Please try another document.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section>
      <PageHeader
        eyebrow="Upload Document"
        title="Analyze a new file"
        description="Upload PDF, DOCX, TXT, PNG, JPG, or JPEG files up to 15 MB."
      />
      <form className="upload-panel" onSubmit={handleSubmit}>
        <label className="drop-zone">
          <UploadCloud size={44} />
          <strong>{file ? file.name : "Choose a document"}</strong>
          <span>Text will be extracted and sent securely to the backend Mistral service.</span>
          <input
            type="file"
            accept=".pdf,.docx,.txt,.png,.jpg,.jpeg"
            onChange={(event) => setFile(event.target.files?.[0] || null)}
          />
        </label>
        {error && <div className="error-box">{error}</div>}
        <button className="primary-button" disabled={loading}>
          {loading ? "Analyzing..." : "Upload and analyze"}
        </button>
      </form>
    </section>
  );
}
