import { Send } from "lucide-react";
import { useEffect, useState } from "react";
import PageHeader from "../components/PageHeader.jsx";
import useDocumentAnalysis from "../hooks/useDocumentAnalysis.js";
import api from "../services/api.js";

export default function ChatWithDocument() {
  const { documentId, document, loading, error } = useDocumentAnalysis();
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (documentId) {
      api.get(`/chat/${documentId}`).then((response) => setMessages(response.data.messages));
    }
  }, [documentId]);

  async function ask(event) {
    event.preventDefault();
    if (!question.trim()) return;
    setSending(true);
    try {
      const response = await api.post(`/chat/${documentId}`, { question });
      setMessages(response.data.messages);
      setQuestion("");
    } finally {
      setSending(false);
    }
  }

  if (loading) return <div className="panel">Loading chat...</div>;
  if (error) return <div className="error-box">{error}</div>;

  return (
    <section>
      <PageHeader eyebrow="Chat with Document" title={document.originalName} description="Ask grounded questions about this document." />
      <div className="chat-panel">
        <div className="messages">
          {messages.length === 0 && <p className="muted">Ask a question to begin.</p>}
          {messages.map((message) => (
            <div className={`message ${message.role}`} key={message._id || `${message.role}-${message.content}`}>
              <strong>{message.role === "user" ? "You" : "Assistant"}</strong>
              <p>{message.content}</p>
            </div>
          ))}
        </div>
        <form className="chat-form" onSubmit={ask}>
          <input value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Ask about the document..." />
          <button className="primary-button" disabled={sending}><Send size={17} />Send</button>
        </form>
      </div>
    </section>
  );
}
