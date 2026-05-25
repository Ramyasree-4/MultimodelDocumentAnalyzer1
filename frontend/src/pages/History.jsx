import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import DocumentCard from "../components/DocumentCard.jsx";
import EmptyState from "../components/EmptyState.jsx";
import PageHeader from "../components/PageHeader.jsx";
import api from "../services/api.js";

export default function History() {
  const [documents, setDocuments] = useState([]);
  const [query, setQuery] = useState("");
  const [fileType, setFileType] = useState("all");
  const [loading, setLoading] = useState(true);

  async function loadDocuments() {
    const response = await api.get("/documents");
    setDocuments(response.data.documents);
    setLoading(false);
  }

  useEffect(() => {
    loadDocuments();
  }, []);

  async function deleteDocument(id) {
    await api.delete(`/documents/${id}`);
    setDocuments((items) => items.filter((item) => item._id !== id));
  }

  const filtered = useMemo(() => {
    return documents.filter((document) => {
      const matchesQuery = document.originalName.toLowerCase().includes(query.toLowerCase());
      const matchesType = fileType === "all" || document.fileType === fileType;
      return matchesQuery && matchesType;
    });
  }, [documents, query, fileType]);

  const types = Array.from(new Set(documents.map((document) => document.fileType)));

  return (
    <section>
      <PageHeader eyebrow="History" title="Document history" description="Search, filter, reopen, or delete previous analyses." />
      <div className="filters">
        <label className="search-box">
          <Search size={17} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search documents" />
        </label>
        <select value={fileType} onChange={(event) => setFileType(event.target.value)}>
          <option value="all">All file types</option>
          {types.map((type) => <option key={type} value={type}>{type.toUpperCase()}</option>)}
        </select>
      </div>
      {loading ? (
        <div className="panel">Loading history...</div>
      ) : filtered.length ? (
        <div className="document-grid">{filtered.map((document) => <DocumentCard key={document._id} document={document} onDelete={deleteDocument} />)}</div>
      ) : (
        <EmptyState title="No matching documents" description="Try a different search or upload a new document." />
      )}
    </section>
  );
}
