import { useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Activity, Bell, ChevronDown, ClipboardCheck, ClipboardList, HeartPulse, LayoutDashboard, LogOut, Map, Menu, PanelLeftClose, Settings, Siren, TentTree, UserCheck, Users, X } from "lucide-react";
import { Logo } from "./ui";

const nav = [
  { label: "Overview", path: "/coordinator", icon: LayoutDashboard, end: true },
  { label: "SOS & Incidents", path: "/coordinator/incidents", icon: Siren },
  { label: "Live Incident Map", path: "/coordinator/map", icon: Map },
  { label: "Priority & Alerts", path: "/coordinator/alerts", icon: Bell },
  { label: "Resources & Volunteers", path: "/coordinator/resources", icon: Users },
  { label: "Rescue Planning", path: "/coordinator/planning", icon: ClipboardList },
  { label: "Tasks & Handoffs", path: "/coordinator/tasks", icon: ClipboardCheck },
  { label: "Shelter Management", path: "/coordinator/shelters", icon: TentTree },
  { label: "Resource Analysis", path: "/coordinator/analysis", icon: Activity },
  { label: "Welfare Checks", path: "/coordinator/welfare", icon: HeartPulse },
  { label: "Verification Assistant", path: "/coordinator/verification", icon: UserCheck },
  { label: "System & Administration", path: "/coordinator/admin", icon: Settings }
];

export default function CoordinatorLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const location = useLocation();
  const current = nav.find((item) => item.end ? location.pathname === item.path : location.pathname.startsWith(item.path))?.label || "Dashboard";

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex h-20 items-center justify-between px-5">
        <Logo compact={collapsed} inverse />
        {!collapsed && <button onClick={() => setCollapsed(true)} className="hidden rounded-lg p-2 text-slate-400 hover:bg-white/10 lg:block"><PanelLeftClose size={18} /></button>}
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-3">
        {nav.map(({ label, path, icon: Icon, end }) => (
          <NavLink key={path} to={path} end={end} onClick={() => setMobileOpen(false)} className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${isActive ? "bg-red-500 text-white shadow-lg shadow-red-950/20" : "text-slate-400 hover:bg-white/5 hover:text-white"} ${collapsed ? "justify-center" : ""}`} title={collapsed ? label : undefined}>
            <Icon size={19} className="shrink-0" /> {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>
      <div className="border-t border-white/10 p-3">
        <div className={`flex items-center gap-3 rounded-xl bg-white/5 p-3 ${collapsed ? "justify-center" : ""}`}><div className="grid h-9 w-9 place-items-center rounded-lg bg-blue-500 text-sm font-bold text-white">RK</div>{!collapsed && <div className="min-w-0"><p className="truncate text-sm font-semibold text-white">Riya Kapoor</p><p className="text-xs text-slate-400">Lead Coordinator</p></div>}</div>
        <Link to="/" className={`mt-2 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-400 hover:bg-white/5 hover:text-white ${collapsed ? "justify-center" : ""}`}><LogOut size={18} /> {!collapsed && "Logout"}</Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-100">
      <aside className={`fixed inset-y-0 left-0 z-50 hidden bg-navy-950 transition-all lg:block ${collapsed ? "w-20" : "w-72"}`}>{sidebar}</aside>
      {mobileOpen && <div className="fixed inset-0 z-50 bg-navy-950/70 lg:hidden" onClick={() => setMobileOpen(false)}><aside className="h-full w-72 bg-navy-950" onClick={(e) => e.stopPropagation()}><button onClick={() => setMobileOpen(false)} className="absolute right-3 top-5 rounded-lg p-2 text-slate-400"><X /></button>{sidebar}</aside></div>}
      <div className={`transition-all ${collapsed ? "lg:ml-20" : "lg:ml-72"}`}>
        <header className="sticky top-0 z-40 flex h-20 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur md:px-8">
          <div className="flex items-center gap-3"><button onClick={() => setMobileOpen(true)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"><Menu /></button><div><p className="text-xs font-semibold text-slate-400">Operations Center</p><p className="font-bold text-navy-900">{current}</p></div></div>
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 rounded-lg bg-green-50 px-3 py-2 text-xs font-semibold text-green-700 md:flex"><span className="h-2 w-2 rounded-full bg-green-500" /> System online</div>
            <div className="relative"><button onClick={() => setNotificationsOpen(!notificationsOpen)} className="relative rounded-xl p-2.5 text-slate-500 hover:bg-slate-100"><Bell size={20} /><span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" /></button>{notificationsOpen && <div className="absolute right-0 mt-2 w-80 rounded-xl border border-slate-200 bg-white p-4 shadow-xl"><p className="font-bold text-navy-900">Notifications</p><div className="mt-3 space-y-3 text-sm"><p className="rounded-lg bg-red-50 p-3 text-red-700"><strong>Critical:</strong> New collapse report at Riverside Ward 4.</p><p className="rounded-lg bg-orange-50 p-3 text-orange-700"><strong>Overdue:</strong> INC-2815 requires priority review.</p></div></div>}</div>
            <div className="relative"><button onClick={() => setProfileOpen(!profileOpen)} className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-slate-100"><div className="grid h-9 w-9 place-items-center rounded-lg bg-navy-900 text-xs font-bold text-white">RK</div><ChevronDown size={15} className="text-slate-400" /></button>{profileOpen && <div className="absolute right-0 mt-2 w-52 rounded-xl border border-slate-200 bg-white p-2 shadow-xl"><p className="px-3 py-2 text-xs text-slate-500">riya.kapoor@reach.org</p><Link to="/coordinator/admin" className="block rounded-lg px-3 py-2 text-sm hover:bg-slate-50">Account settings</Link><Link to="/" className="block rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50">Sign out</Link></div>}</div>
          </div>
        </header>
        <main className="p-4 md:p-8"><Outlet /></main>
      </div>
    </div>
  );
}
