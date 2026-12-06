import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

export default function DocsLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <div className="min-h-screen bg-white lg:flex">
    <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
    <div className="min-w-0 flex-1">
      <Topbar onMenu={() => setMenuOpen(true)} />
      <Outlet />
      <footer className="border-t border-line px-6 py-6 text-center text-xs text-slate-400 sm:px-10">
        © {new Date().getFullYear()} BNWPay. Developer documentation.
      </footer>
    </div>
  </div>;
}