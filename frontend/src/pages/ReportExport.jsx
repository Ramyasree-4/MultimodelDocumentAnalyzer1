import { Download } from "lucide-react";
import PageHeader from "../components/PageHeader.jsx";
import useDocumentAnalysis from "../hooks/useDocumentAnalysis.js";
import api from "../services/api.js";

export default function ReportExport() {
  const { documentId, document, analysis, loading, error } = useDocumentAnalysis();

  async function download(format) {
    const response = await api.get(`/export/${documentId}/${format}`, { responseType: "blob" });
    const url = URL.createObjectURL(new Blob([response.data]));
    const link = window.document.createElement("a");
    link.href = url;
    link.download = `document-report-${documentId}.${format}`;
    link.click();
    URL.revokeObjectURL(url);
  }

  if (loading) return <div className="panel">Loading export options...</div>;
  if (error) return <div className="error-box">{error}</div>;

  return (
    <section>
      <PageHeader eyebrow="Report Export" title={document.originalName} description="Export metadata, summary, insights, and recent chat highlights." />
      <div className="export-grid">
        <article className="panel">
          <h2>PDF report</h2>
          <p>Best for sharing a readable executive report.</p>
          <button className="primary-button" onClick={() => download("pdf")}><Download size={17} />Download PDF</button>
        </article>
        <article className="panel">
          <h2>JSON report</h2>
          <p>Best for integrations, records, or further processing.</p>
          <button className="secondary-button" onClick={() => download("json")}><Download size={17} />Download JSON</button>
        </article>
      </div>
      <article className="panel">
        <h2>Report Preview</h2>
        <p>{analysis?.summary || "No summary generated yet."}</p>
        <div className="tag-list">{(analysis?.topics || []).map((topic) => <span key={topic}>{topic}</span>)}</div>
      </article>
    </section>
  );
}
