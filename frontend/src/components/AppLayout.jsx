import {
  BarChart3,
  Clock,
  FileText,
  Home,
  LogOut,
  Settings,
  Upload,
  MessageSquareText
} from "lucide-react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const links = [
  { to: "/app", label: "Home", icon: Home },
  { to: "/app/upload", label: "Upload", icon: Upload },
  { to: "/app/history", label: "History", icon: Clock },
  { to: "/app/settings", label: "Settings", icon: Settings }
];

export default function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-mark">
          <FileText size={22} />
          <span>MDA</span>
        </div>
        <nav>
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink key={link.to} to={link.to} end={link.to === "/app"} className="nav-link">
                <Icon size={18} />
                {link.label}
              </NavLink>
            );
          })}
        </nav>
        <div className="sidebar-footer">
          <div className="mini-profile">
            <BarChart3 size={18} />
            <div>
              <strong>{user?.name}</strong>
              <span>{user?.email}</span>
            </div>
          </div>
          <button className="ghost-button full" onClick={handleLogout}>
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </aside>
      <main className="main-panel">
        <header className="topbar">
          <div>
            <p className="eyebrow">Multimodal Document Analyzer</p>
            <h1>Document intelligence workspace</h1>
          </div>
          <NavLink to="/app/upload" className="primary-button">
            <MessageSquareText size={17} />
            Analyze document
          </NavLink>
        </header>
        <Outlet />
      </main>
    </div>
  );
}
