import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader.jsx";
import useDocumentAnalysis from "../hooks/useDocumentAnalysis.js";
import { getFileUrl } from "../services/api.js";

export default function DocumentViewer() {
  const { document, loading, error } = useDocumentAnalysis();

  if (loading) return <div className="panel">Loading document...</div>;
  if (error) return <div className="error-box">{error}</div>;

  const fileUrl = getFileUrl(document.fileName);
  const isPdf = document.mimeType === "application/pdf";
  const isImage = document.mimeType.startsWith("image/");

  return (
    <section>
      <PageHeader
        eyebrow="Document Viewer"
        title={document.originalName}
        description="Preview the original file and extracted text."
        action={<Link className="secondary-button" to={`/app/dashboard/${document._id}`}>Back to dashboard</Link>}
      />
      <div className="viewer-grid">
        <div className="panel viewer-frame">
          {isPdf && <iframe title={document.originalName} src={fileUrl} />}
          {isImage && <img src={fileUrl} alt={document.originalName} />}
          {!isPdf && !isImage && <a className="primary-button" href={fileUrl} target="_blank" rel="noreferrer">Open original file</a>}
        </div>
        <div className="panel extracted-text">
          <h2>Extracted Text</h2>
          <pre>{document.extractedText || "No extractable text was found."}</pre>
        </div>
      </div>
    </section>
  );
}
