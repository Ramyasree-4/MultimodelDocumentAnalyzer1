import { ArrowRight, BarChart3, Download, FileUp, MessageSquareText, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  { icon: FileUp, title: "Upload documents", text: "PDF, DOCX, TXT, and image uploads in one secure workspace." },
  { icon: Sparkles, title: "AI summaries", text: "Concise summaries, key points, quotes, and detail views powered by Mistral." },
  { icon: MessageSquareText, title: "Chat with documents", text: "Ask direct questions and get grounded answers from the uploaded content." },
  { icon: BarChart3, title: "Extract insights", text: "Topics, entities, sentiment, risks, actions, dates, and document category." },
  { icon: Download, title: "Export reports", text: "Download JSON and PDF reports with summaries, insights, and chat highlights." }
];

export default function Landing() {
  return (
    <main className="landing">
      <nav className="landing-nav">
        <strong>Multimodal Document Analyzer</strong>
        <div>
          <Link to="/login">Login</Link>
          <Link to="/signup" className="primary-button">
            Get Started
          </Link>
        </div>
      </nav>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Document intelligence for serious work</p>
          <h1>Understand complex documents faster with AI-assisted analysis.</h1>
          <p>
            Upload research papers, contracts, reports, scanned files, and notes. Generate summaries, extract insights,
            ask questions, and export polished reports from a single workspace.
          </p>
          <div className="hero-actions">
            <Link to="/signup" className="primary-button">
              Get Started
              <ArrowRight size={18} />
            </Link>
            <Link to="/login" className="secondary-button">
              Login
            </Link>
          </div>
        </div>
        <div className="hero-preview" aria-label="Document analysis preview">
          <div className="preview-toolbar">
            <span />
            <span />
            <span />
          </div>
          <div className="preview-grid">
            <div>
              <span className="tiny-label">Summary</span>
              <h3>Quarterly research brief</h3>
              <p>Market adoption is increasing, with operational risk centered on compliance and delivery timelines.</p>
            </div>
            <div>
              <span className="tiny-label">Insights</span>
              <ul>
                <li>Sentiment: Balanced</li>
                <li>Topics: Strategy, Risk, Finance</li>
                <li>Actions: 6 detected</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="feature-grid">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <article className="feature-card" key={feature.title}>
              <Icon size={24} />
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          );
        })}
      </section>
    </main>
  );
}
