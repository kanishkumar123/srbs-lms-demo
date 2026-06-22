import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { useSessionStore } from "./lib/useSessionStore";
import BrowseSessions from "./components/BrowseSessions";
import AdminDashboard from "./components/AdminDashboard";
import PresentView from "./components/PresentView";
import { LayoutGrid, ShieldCheck } from "lucide-react";

function TopNav() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <div className="border-b border-slate-200 bg-white">
      <div className="max-w-4xl mx-auto px-5 h-14 flex items-center gap-1">
        <Link
          to="/"
          className={`flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-lg transition-colors ${
            !isAdmin ? "bg-slate-100 text-slate-900" : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <LayoutGrid size={14} />
          Sessions
        </Link>
        <Link
          to="/admin"
          className={`flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-lg transition-colors ${
            isAdmin ? "bg-slate-100 text-slate-900" : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <ShieldCheck size={14} />
          Admin Dashboard
        </Link>
      </div>
    </div>
  );
}

function AppRoutes() {
  const { items, addVideo, addLive, removeItem, getItem } = useSessionStore();

  return (
    <>
      <TopNav />
      <Routes>
        <Route path="/" element={<BrowseSessions items={items} />} />
        <Route
          path="/admin"
          element={
            <AdminDashboard items={items} addVideo={addVideo} addLive={addLive} removeItem={removeItem} />
          }
        />
        <Route path="/session/:id" element={<PresentView getItem={getItem} />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
