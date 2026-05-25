import { FileSearch } from "lucide-react";
import { Link } from "react-router-dom";

export default function EmptyState({ title = "No documents yet", description = "Upload your first document to start analyzing.", cta = true }) {
  return (
    <div className="empty-state">
      <FileSearch size={36} />
      <h3>{title}</h3>
      <p>{description}</p>
      {cta && (
        <Link to="/app/upload" className="primary-button">
          Upload document
        </Link>
      )}
    </div>
  );
}
