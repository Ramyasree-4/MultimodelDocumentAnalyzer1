import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api.js";

export default function useDocumentAnalysis() {
  const { documentId } = useParams();
  const [document, setDocument] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function refresh() {
    setLoading(true);
    setError("");
    try {
      const response = await api.get(`/documents/${documentId}`);
      setDocument(response.data.document);
      setAnalysis(response.data.analysis);
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Could not load this document.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
  }, [documentId]);

  return { documentId, document, analysis, setAnalysis, loading, error, refresh };
}
