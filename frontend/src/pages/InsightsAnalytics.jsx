import { RefreshCw } from "lucide-react";
import { useState } from "react";
import PageHeader from "../components/PageHeader.jsx";
import StatCard from "../components/StatCard.jsx";
import useDocumentAnalysis from "../hooks/useDocumentAnalysis.js";
import api from "../services/api.js";

function Tags({ items = [] }) {
  return <div className="tag-list">{items.length ? items.map((item) => <span key={item}>{item}</span>) : <p className="muted">None detected.</p>}</div>;
}

export default function InsightsAnalytics() {
  const { documentId, document, analysis, setAnalysis, loading, error } = useDocumentAnalysis();
  const [saving, setSaving] = useState(false);

  async function regenerate() {
    setSaving(true);
    const response = await api.post(`/analysis/${documentId}/insights`);
    setAnalysis(response.data.analysis);
    setSaving(false);
  }

  if (loading) return <div className="panel">Loading insights...</div>;
  if (error) return <div className="error-box">{error}</div>;

  return (
    <section>
      <PageHeader
        eyebrow="Insights & Analytics"
        title={document.originalName}
        description="Structured intelligence extracted from the document."
        action={<button className="secondary-button" onClick={regenerate} disabled={saving}><RefreshCw size={17} />Regenerate</button>}
      />
      <div className="stats-grid">
        <StatCard label="Sentiment" value={analysis?.sentiment || "Neutral"} />
        <StatCard label="Category" value={analysis?.category || "General"} />
        <StatCard label="Actions" value={analysis?.actionItems?.length || 0} />
        <StatCard label="Risks" value={analysis?.risks?.length || 0} />
      </div>
      <div className="dashboard-grid">
        <article className="panel"><h2>Keywords</h2><Tags items={analysis?.keywords} /></article>
        <article className="panel"><h2>Topics</h2><Tags items={analysis?.topics} /></article>
        <article className="panel"><h2>Named Entities</h2><Tags items={analysis?.entities} /></article>
        <article className="panel"><h2>Important Dates</h2><Tags items={analysis?.importantDates} /></article>
        <article className="panel"><h2>Action Items</h2><ul className="clean-list">{(analysis?.actionItems || []).map((item) => <li key={item}>{item}</li>)}</ul></article>
        <article className="panel"><h2>Risks & Warnings</h2><ul className="clean-list">{(analysis?.risks || []).map((item) => <li key={item}>{item}</li>)}</ul></article>
      </div>
    </section>
  );
}
