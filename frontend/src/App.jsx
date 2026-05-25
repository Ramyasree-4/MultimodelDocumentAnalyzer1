import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./components/AppLayout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import AISummary from "./pages/AISummary.jsx";
import AnalysisDashboard from "./pages/AnalysisDashboard.jsx";
import ChatWithDocument from "./pages/ChatWithDocument.jsx";
import DocumentViewer from "./pages/DocumentViewer.jsx";
import History from "./pages/History.jsx";
import Home from "./pages/Home.jsx";
import InsightsAnalytics from "./pages/InsightsAnalytics.jsx";
import Landing from "./pages/Landing.jsx";
import Login from "./pages/Login.jsx";
import ReportExport from "./pages/ReportExport.jsx";
import Settings from "./pages/Settings.jsx";
import Signup from "./pages/Signup.jsx";
import UploadDocument from "./pages/UploadDocument.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/app"
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Home />} />
        <Route path="upload" element={<UploadDocument />} />
        <Route path="dashboard/:documentId" element={<AnalysisDashboard />} />
        <Route path="viewer/:documentId" element={<DocumentViewer />} />
        <Route path="summary/:documentId" element={<AISummary />} />
        <Route path="chat/:documentId" element={<ChatWithDocument />} />
        <Route path="insights/:documentId" element={<InsightsAnalytics />} />
        <Route path="export/:documentId" element={<ReportExport />} />
        <Route path="history" element={<History />} />
        <Route path="settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
