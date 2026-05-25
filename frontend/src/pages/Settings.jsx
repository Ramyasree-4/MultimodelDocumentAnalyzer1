import { ShieldCheck, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import PageHeader from "../components/PageHeader.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../services/api.js";

export default function Settings() {
  const { user, setUser, logout } = useAuth();
  const [form, setForm] = useState({ name: user?.name || "", password: "", theme: user?.theme || "light" });
  const [apiStatus, setApiStatus] = useState("Checking...");
  const [message, setMessage] = useState("");

  useEffect(() => {
    api
      .get("/health")
      .then((response) => setApiStatus(response.data.mistralConfigured ? "Mistral connected" : "Mistral key missing"))
      .catch(() => setApiStatus("API unavailable"));
  }, []);

  async function save(event) {
    event.preventDefault();
    const payload = { ...form };
    if (!payload.password) delete payload.password;
    const response = await api.patch("/settings/profile", payload);
    setUser(response.data.user);
    setForm((current) => ({ ...current, password: "" }));
    setMessage("Settings updated.");
  }

  async function deleteAccount() {
    const confirmed = window.confirm("Delete your account and all documents?");
    if (!confirmed) return;
    await api.delete("/settings/account");
    logout();
    window.location.href = "/";
  }

  return (
    <section>
      <PageHeader eyebrow="Settings" title="Workspace settings" description="Manage your profile, theme preference, API status, and account." />
      <div className="settings-grid">
        <form className="panel settings-form" onSubmit={save}>
          <h2>Profile</h2>
          {message && <div className="success-box">{message}</div>}
          <label>Name<input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label>
          <label>New password<input type="password" minLength={8} value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="Leave blank to keep current password" /></label>
          <label>Theme preference<select value={form.theme} onChange={(event) => setForm({ ...form, theme: event.target.value })}><option value="light">Light</option><option value="dark">Dark</option><option value="system">System</option></select></label>
          <button className="primary-button">Save settings</button>
        </form>
        <div className="panel">
          <h2>API Status</h2>
          <p className="status-line"><ShieldCheck size={18} />{apiStatus}</p>
          <p className="muted">Your Mistral key is checked by the backend only and is never exposed to the browser.</p>
        </div>
        <div className="panel danger-panel">
          <h2>Account deletion</h2>
          <p>Delete your profile, document metadata, analysis results, and chat history.</p>
          <button className="danger-button" onClick={deleteAccount}><Trash2 size={17} />Delete account</button>
        </div>
      </div>
    </section>
  );
}
