import { ExternalLink, FileText, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function DocumentCard({ document, onDelete }) {
  return (
    <article className="document-card">
      <div className="document-icon">
        <FileText size={22} />
      </div>
      <div className="document-card-body">
        <h3>{document.originalName}</h3>
        <p>
          {document.fileType?.toUpperCase()} · {new Date(document.createdAt).toLocaleDateString()} ·{" "}
          {document.analysisStatus}
        </p>
        <div className="row-actions">
          <Link to={`/app/dashboard/${document._id}`} className="text-button">
            <ExternalLink size={16} />
            Open
          </Link>
          {onDelete && (
            <button className="danger-text-button" onClick={() => onDelete(document._id)}>
              <Trash2 size={16} />
              Delete
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
