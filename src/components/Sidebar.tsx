
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  X,
  PanelLeftClose,
  PanelLeftOpen,
  LogOut,
} from "lucide-react";

import { navigation, pages } from "../data/docs";
import Logo from "../assets/logo.png";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ open, onClose }: Props) {
  const navigate = useNavigate();

  const [collapsed, setCollapsed] = useState(false);

  // Keep track of expanded navigation groups
  const [expandedGroups, setExpandedGroups] = useState<string[]>([
    "GETTING STARTED",
  ]);

  const toggleGroup = (label: string) => {
    setExpandedGroups((previous) =>
      previous.includes(label)
        ? previous.filter((item) => item !== label)
        : [...previous, label]
    );
  };

  const handleSignOut = () => {
    navigate("/");
    onClose();
  };

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <button
          aria-label="Close navigation overlay"
          onClick={onClose}
          className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden"
        />
      )}

      <aside
        className={`
          fixed bottom-0 left-0 top-0 z-40 flex flex-col
          border-r border-line bg-white
          transition-all duration-300 ease-in-out
          lg:sticky lg:top-0 lg:z-20 lg:h-screen lg:translate-x-0
          ${collapsed ? "lg:w-[76px]" : "lg:w-[280px]"}
          w-[280px]
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Header */}
        <div
          className={`relative flex h-[72px] shrink-0 items-center border-b border-line ${
            collapsed ? "justify-center px-3" : "justify-between px-6"
          }`}
        >
          <NavLink
            to="/docs/overview"
            onClick={onClose}
            className="flex min-w-0 items-center gap-3"
          >
            <img
              src={Logo}
              alt="BNWPay"
              className={`shrink-0 object-contain transition-all ${
                collapsed ? "h-9 w-9" : "h-10 w-auto max-w-[130px]"
              }`}
            />

            {!collapsed && (
              <span className="min-w-0">
                <span className="block text-base font-extrabold tracking-tight text-navy">
                  BNWPay
                </span>
                <span className="block text-[10px] font-semibold uppercase tracking-[.16em] text-slate-400">
                  Developer docs
                </span>
              </span>
            )}
          </NavLink>

          {/* Desktop collapse button */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className={`hidden rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-brand lg:block ${
              collapsed
                ? "absolute -right-3 top-6 z-50 bg-white shadow-md"
                : ""
            }`}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? (
              <PanelLeftOpen size={17} />
            ) : (
              <PanelLeftClose size={17} />
            )}
          </button>

          {/* Mobile close button */}
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav
          className={`flex-1 overflow-y-auto py-6 ${
            collapsed ? "px-3" : "px-4"
          }`}
        >
          {navigation.map((group) => {
            const isExpanded = expandedGroups.includes(group.label);

            return (
              <div key={group.label} className="mb-5">
                {/* Group heading */}
                {!collapsed ? (
                  <button
                    type="button"
                    onClick={() => toggleGroup(group.label)}
                    className="mb-2 flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[10px] font-bold tracking-[.16em] text-slate-400 transition hover:bg-slate-50 hover:text-navy"
                  >
                    <span>{group.label}</span>

                    {isExpanded ? (
                      <ChevronDown size={14} />
                    ) : (
                      <ChevronRight size={14} />
                    )}
                  </button>
                ) : (
                  <div className="mx-auto mb-4 h-px w-8 bg-slate-200" />
                )}

                {/* Group links */}
                {(!collapsed && isExpanded) || collapsed ? (
                  <div className="space-y-1">
                    {group.items.map((slug) => {
                      const page = pages.find(
                        (item) => item.slug === slug
                      );

                      if (!page) return null;

                      return (
                        <NavLink
                          key={slug}
                          to={`/docs/${slug}`}
                          onClick={onClose}
                          title={collapsed ? page.title : undefined}
                          className={({ isActive }) =>
                            `group flex items-center rounded-lg py-2.5 text-[13px] font-medium transition ${
                              collapsed
                                ? "justify-center px-2"
                                : "px-3"
                            } ${
                              isActive
                                ? "bg-blue-50 text-brand"
                                : "text-slate-600 hover:bg-slate-50 hover:text-navy"
                            }`
                          }
                        >
                          <span
                            className={`flex items-center ${
                              collapsed ? "justify-center" : "gap-2.5"
                            }`}
                          >
                            {slug === "overview" ? (
                              <BookOpen size={17} />
                            ) : (
                              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300 group-hover:bg-brand" />
                            )}

                            {!collapsed && page.title}
                          </span>
                        </NavLink>
                      );
                    })}
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>

        {/* Sign Out */}
        <div className="shrink-0 border-t border-line p-4">
          <button
            onClick={handleSignOut}
            title={collapsed ? "Sign Out" : undefined}
            className={`flex w-full items-center rounded-lg py-3 text-sm font-medium text-slate-600 transition hover:bg-red-50 hover:text-red-600 ${
              collapsed ? "justify-center px-2" : "gap-3 px-3"
            }`}
          >
            <LogOut size={18} />
            {!collapsed && "Sign Out"}
          </button>
        </div>
      </aside>
    </>
  );
}