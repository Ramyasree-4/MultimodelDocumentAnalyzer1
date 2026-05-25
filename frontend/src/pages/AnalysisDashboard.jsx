import { BarChart3, Download, Eye, MessageSquareText, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader.jsx";
import StatCard from "../components/StatCard.jsx";
import useDocumentAnalysis from "../hooks/useDocumentAnalysis.js";

export default function AnalysisDashboard() {
  const { document, analysis, loading, error } = useDocumentAnalysis();

  if (loading) return <div className="panel">Loading analysis...</div>;
  if (error) return <div className="error-box">{error}</div>;

  return (
    <section>
      <PageHeader
        eyebrow="Analysis Dashboard"
        title={document.originalName}
        description={`${document.fileType.toUpperCase()} · ${new Date(document.createdAt).toLocaleString()} · ${document.analysisStatus}`}
      />
      <div className="action-strip">
        <Link className="secondary-button" to={`/app/viewer/${document._id}`}><Eye size={17} />Viewer</Link>
        <Link className="secondary-button" to={`/app/summary/${document._id}`}><Sparkles size={17} />Summary</Link>
        <Link className="secondary-button" to={`/app/chat/${document._id}`}><MessageSquareText size={17} />Chat</Link>
        <Link className="secondary-button" to={`/app/insights/${document._id}`}><BarChart3 size={17} />Insights</Link>
        <Link className="secondary-button" to={`/app/export/${document._id}`}><Download size={17} />Export</Link>
      </div>
      <div className="stats-grid">
        <StatCard label="Key points" value={analysis?.keyPoints?.length || 0} />
        <StatCard label="Topics" value={analysis?.topics?.length || 0} />
        <StatCard label="Entities" value={analysis?.entities?.length || 0} />
        <StatCard label="Sentiment" value={analysis?.sentiment || "Neutral"} />
      </div>
      <div className="dashboard-grid">
        <article className="panel wide">
          <h2>AI Summary</h2>
          <p>{analysis?.summary || "No summary generated yet."}</p>
        </article>
        <article className="panel">
          <h2>Key Points</h2>
          <ul className="clean-list">{(analysis?.keyPoints || []).map((item) => <li key={item}>{item}</li>)}</ul>
        </article>
        <article className="panel">
          <h2>Detected Topics</h2>
          <div className="tag-list">{(analysis?.topics || []).map((item) => <span key={item}>{item}</span>)}</div>
        </article>
        <article className="panel">
          <h2>Risks</h2>
          <ul className="clean-list">{(analysis?.risks || []).map((item) => <li key={item}>{item}</li>)}</ul>
        </article>
      </div>
    </section>
  );
}
