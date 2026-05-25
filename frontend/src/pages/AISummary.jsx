import { RefreshCw } from "lucide-react";
import { useState } from "react";
import PageHeader from "../components/PageHeader.jsx";
import useDocumentAnalysis from "../hooks/useDocumentAnalysis.js";
import api from "../services/api.js";

export default function AISummary() {
  const { documentId, document, analysis, setAnalysis, loading, error } = useDocumentAnalysis();
  const [saving, setSaving] = useState(false);

  async function regenerate() {
    setSaving(true);
    const response = await api.post(`/analysis/${documentId}/summary`);
    setAnalysis(response.data.analysis);
    setSaving(false);
  }

  if (loading) return <div className="panel">Loading summary...</div>;
  if (error) return <div className="error-box">{error}</div>;

  return (
    <section>
      <PageHeader
        eyebrow="AI Summary"
        title={document.originalName}
        description="Concise summary, detailed summary, key takeaways, and important quotes."
        action={<button className="secondary-button" onClick={regenerate} disabled={saving}><RefreshCw size={17} />Regenerate</button>}
      />
      <div className="dashboard-grid">
        <article className="panel wide">
          <h2>Concise Summary</h2>
          <p>{analysis?.summary || "No summary available."}</p>
        </article>
        <article className="panel wide">
          <h2>Detailed Summary</h2>
          <p>{analysis?.detailedSummary || "No detailed summary available."}</p>
        </article>
        <article className="panel">
          <h2>Key Takeaways</h2>
          <ul className="clean-list">{(analysis?.keyPoints || []).map((item) => <li key={item}>{item}</li>)}</ul>
        </article>
        <article className="panel">
          <h2>Important Quotes</h2>
          <ul className="clean-list">{(analysis?.importantQuotes || []).map((item) => <li key={item}>{item}</li>)}</ul>
        </article>
      </div>
    </section>
  );
}
