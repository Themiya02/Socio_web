import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  Boxes,
  Megaphone,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import AuthNavbar from "../../layout/AuthNavbar";
import Footer from "../../layout/Footer";
import Container from "../../common/Container";

const PLATFORM_NAV = [
  { label: "Dashboard", path: "/admin", icon: LayoutDashboard, dot: true },
  { label: "Products", path: "/admin/products", icon: Package, badge: "142 SKUs", badgeClass: "bg-slate-100 text-slate-600" },
  { label: "Orders", path: "/admin/orders", icon: ShoppingBag, badge: "18 New", badgeClass: "bg-blue-600 text-white" },
  { label: "Customers", path: "/admin/customers", icon: Users },
  { label: "Inventory & Stock", path: "/admin/products?filter=low", icon: Boxes, badge: "3 Low", badgeClass: "bg-rose-50 text-rose-600 border border-rose-200" },
];

const COMMERCE_NAV = [
  { label: "Marketing / Ticker", path: "/admin#live-banner", icon: Megaphone, dot: true },
  { label: "Analytics & Reports", path: "/admin", icon: BarChart3 },
  { label: "Settings", path: "/profile", icon: Settings },
];

function SidebarContent({ pathname, search, onNavigate, onLogout }) {
  const isItemActive = (path) => {
    if (path.includes("?")) {
      return `${pathname}${search}` === path;
    }
    if (path.includes("#")) return false;
    return pathname === path && !search;
  };

  return (
    <div className="flex flex-col justify-between h-full">
      <div className="space-y-6">
        {/* Platform Suite */}
        <div>
          <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
            Platform Suite
          </p>
          <nav className="space-y-1">
            {PLATFORM_NAV.map((item) => {
              const Icon = item.icon;
              const active = isItemActive(item.path);
              return (
                <Link
                  key={item.label}
                  to={item.path}
                  onClick={() => onNavigate?.()}
                  className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                    active
                      ? "bg-blue-600 text-white shadow-xs"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      size={15}
                      className={active ? "text-white shrink-0" : "text-slate-500 shrink-0"}
                    />
                    <span className="truncate">{item.label}</span>
                  </span>

                  {item.dot && active && (
                    <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" />
                  )}

                  {item.badge && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                        active ? "bg-white/20 text-white" : item.badgeClass
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Commerce Control */}
        <div>
          <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
            Commerce Control
          </p>
          <nav className="space-y-1">
            {COMMERCE_NAV.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  to={item.path}
                  onClick={() => onNavigate?.()}
                  className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon size={15} className="text-slate-500 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.dot && (
                    <span className="w-2 h-2 rounded-full bg-sky-400 shrink-0" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Sidebar Bottom Status & Logout */}
      <div className="pt-5 mt-6 border-t border-slate-100 space-y-2.5">
        <div className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-[11px]">
          <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Systems Online
          </span>
          <span className="text-slate-400 font-mono text-[10px]">SLST +5:30</span>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="w-full px-3 py-2 rounded-xl hover:bg-rose-50 text-slate-600 hover:text-rose-600 text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <LogOut size={14} />
            <span>Admin Logout</span>
          </span>
          <span className="text-[10px] text-slate-400">v4.12</span>
        </button>
      </div>
    </div>
  );
}

export default function AdminLayout({ children }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    setMobileMenuOpen(false);
    navigate("/login");
  };

  return (
    <div id="top" className="min-h-screen bg-slate-50/50 text-slate-900 flex flex-col">
      <AuthNavbar />

      <main className="flex-1 py-5 sm:py-8 pb-14">
        <Container>
          {/* Mobile Admin Menu Trigger */}
          <div className="lg:hidden mb-4 flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white px-4 py-2.5 shadow-2xs">
            <span className="text-xs font-bold text-slate-700">
              Socio.lk Admin Console
            </span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-semibold cursor-pointer"
            >
              <Menu size={14} />
              <span>Admin Menu</span>
            </button>
          </div>

          <div className="flex flex-col lg:flex-row items-start gap-6">
            {/* Desktop Sticky Sidebar */}
            <aside className="hidden lg:block w-60 xl:w-64 shrink-0 sticky top-24">
              <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-xs min-h-[540px] flex flex-col justify-between">
                <SidebarContent
                  pathname={location.pathname}
                  search={location.search}
                  onLogout={handleLogout}
                />
              </div>
            </aside>

            {/* Main Admin Content */}
            <div className="flex-1 w-full min-w-0">{children}</div>
          </div>
        </Container>
      </main>

      <Footer />

      {/* Mobile Slide-Over Admin Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/45 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 w-72 max-w-[85vw] bg-white h-full p-4 shadow-2xl overflow-y-auto flex flex-col">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
              <span className="text-sm font-extrabold text-slate-900">
                Admin Suite
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
            <div className="flex-1">
              <SidebarContent
                pathname={location.pathname}
                search={location.search}
                onNavigate={() => setMobileMenuOpen(false)}
                onLogout={handleLogout}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}