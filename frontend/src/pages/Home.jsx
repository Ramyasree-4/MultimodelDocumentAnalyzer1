import { Download, FileUp, History, MessageSquareText } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DocumentCard from "../components/DocumentCard.jsx";
import EmptyState from "../components/EmptyState.jsx";
import PageHeader from "../components/PageHeader.jsx";
import StatCard from "../components/StatCard.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../services/api.js";

export default function Home() {
  const { user } = useAuth();
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/documents")
      .then((response) => setDocuments(response.data.documents))
      .finally(() => setLoading(false));
  }, []);

  const analyzed = documents.filter((document) => document.analysisStatus === "analyzed").length;

  return (
    <section>
      <PageHeader
        eyebrow={`Welcome, ${user?.name}`}
        title="Home"
        description="Your recent document analyses and next actions."
      />
      <div className="stats-grid">
        <StatCard label="Documents" value={documents.length} />
        <StatCard label="Analyzed" value={analyzed} />
        <StatCard label="Pending" value={documents.length - analyzed} />
      </div>
      <div className="quick-actions">
        <Link to="/app/upload" className="quick-action"><FileUp />Upload Document</Link>
        <Link to="/app/history" className="quick-action"><History />View History</Link>
        <Link to={documents[0] ? `/app/chat/${documents[0]._id}` : "/app/upload"} className="quick-action"><MessageSquareText />Chat with Document</Link>
        <Link to={documents[0] ? `/app/export/${documents[0]._id}` : "/app/upload"} className="quick-action"><Download />Export Report</Link>
      </div>
      <div className="section-title-row">
        <h2>Recent documents</h2>
        <Link to="/app/history">View all</Link>
      </div>
      {loading ? (
        <div className="panel">Loading documents...</div>
      ) : documents.length ? (
        <div className="document-grid">{documents.slice(0, 4).map((document) => <DocumentCard key={document._id} document={document} />)}</div>
      ) : (
        <EmptyState />
      )}
    </section>
  );
}
