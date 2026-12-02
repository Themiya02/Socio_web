import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Calendar,
  Download,
  CreditCard,
  ShoppingBag,
  Users,
  AlertTriangle,
  Megaphone,
  Pencil,
  Check,
  Plus,
} from "lucide-react";
import AdminLayout from "../../../components/admin/AdminLayout";
import AddNewProductModal from "../../../components/admin/AddNewProductModal";
import { ADMIN_DASHBOARD_ORDERS } from "../../../data/adminData";
import { exportToCsv } from "../../../utils/csvExport";

const STATUS_BADGE = {
  Delivered: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Processing: "bg-blue-50 text-blue-600 border-blue-200",
  Shipped: "bg-purple-50 text-purple-700 border-purple-200",
  "Pending Inspection": "bg-amber-50 text-amber-700 border-amber-200",
};

export default function AdminDashboardPage() {
  const [dateRange, setDateRange] = useState("Oct 1 - Oct 28, 2025");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const [bannerText, setBannerText] = useState(
    "🔥 Flash Sale: 15% OFF Anker & Baseus"
  );
  const [editingBanner, setEditingBanner] = useState(false);
  const [addProductOpen, setAddProductOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  const filteredOrders = useMemo(() => {
    if (statusFilter === "All") return ADMIN_DASHBOARD_ORDERS;
    return ADMIN_DASHBOARD_ORDERS.filter((o) => o.status === statusFilter);
  }, [statusFilter]);

  const ITEMS_PER_PAGE = 5;
  const totalPages = Math.max(
    1,
    Math.ceil(filteredOrders.length / ITEMS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const visibleOrders = filteredOrders.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const handleExportCsv = () => {
    exportToCsv(
      "socio-dashboard-orders.csv",
      ["Order ID", "Customer", "Phone", "City", "Item", "Amount", "Payment", "Status"],
      filteredOrders.map((o) => [
        o.id,
        o.customer,
        o.phone,
        o.city,
        o.item,
        `LKR ${o.amount}`,
        o.payment,
        o.status,
      ])
    );
  };

  const handleProductAdded = (newProd) => {
    setToastMsg(`Published "${newProd.title}" (${newProd.sku}) to storefront!`);
    setTimeout(() => setToastMsg(""), 3500);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Top Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Dashboard Overview
            </h1>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-semibold text-emerald-700">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live Telemetry
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700">
              <Calendar size={14} className="text-slate-400" />
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="bg-transparent focus:outline-none cursor-pointer"
              >
                <option>Oct 1 - Oct 28, 2025</option>
                <option>Nov 1 - Nov 30, 2025</option>
                <option>Last 7 Days</option>
              </select>
            </div>

            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
            >
              <Download size={14} />
              <span>Export CSV</span>
            </button>

            <button
              type="button"
              onClick={() => setAddProductOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs cursor-pointer"
            >
              <Plus size={14} />
              <span>Add Product</span>
            </button>
          </div>
        </div>

        {toastMsg && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-700">
            {toastMsg}
          </div>
        )}

        {/* 4 KPI Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Total Revenue
              </span>
              <span className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                <CreditCard size={15} />
              </span>
            </div>
            <p className="mt-2.5 text-xl sm:text-2xl font-extrabold text-slate-900">
              LKR 4,892,450
            </p>
            <div className="mt-2 flex items-center gap-2 text-[11px]">
              <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold">
                ↗ +14.2%
              </span>
              <span className="text-slate-400">vs last week</span>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
              <span className="text-slate-400">Avg Daily: LKR 174,730</span>
              <span className="font-bold text-emerald-600">99.4% settlement</span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Total Orders
              </span>
              <span className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                <ShoppingBag size={15} />
              </span>
            </div>
            <p className="mt-2.5 text-xl sm:text-2xl font-extrabold text-slate-900">
              1,248 Orders
            </p>
            <div className="mt-2 flex items-center gap-2 text-[11px]">
              <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold">
                ↗ +8.1%
              </span>
              <span className="text-slate-400">94% fulfillment rate</span>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
              <span className="text-slate-400">Dispatched Today: 42</span>
              <Link
                to="/admin/orders"
                className="font-bold text-blue-600 hover:underline"
              >
                18 Pending
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Active Customers
              </span>
              <span className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                <Users size={15} />
              </span>
            </div>
            <p className="mt-2.5 text-xl sm:text-2xl font-extrabold text-slate-900">
              3,840 Users
            </p>
            <div className="mt-2 flex items-center gap-2 text-[11px]">
              <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold">
                ↗ +18.4%
              </span>
              <span className="text-slate-400">growth rate</span>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
              <span className="text-slate-400">Repeat Shoppers: 38%</span>
              <span className="font-bold text-slate-700">TRCSL Verified</span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Low Stock Alerts
              </span>
              <span className="w-8 h-8 rounded-lg bg-rose-50 text-rose-500 flex items-center justify-center">
                <AlertTriangle size={15} />
              </span>
            </div>
            <div className="mt-2.5 flex items-center gap-2.5">
              <p className="text-xl sm:text-2xl font-extrabold text-slate-900">
                4 Items
              </p>
              <span className="px-2 py-0.5 rounded-md bg-amber-50 border border-amber-200 text-[10px] font-bold text-amber-700">
                Action Required
              </span>
            </div>
            <p className="mt-2 text-[11px] text-slate-500">
              Anker 735 GaN &amp; iPhone 15 Cases low
            </p>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
              <span className="font-semibold text-rose-500">Reorder needed</span>
              <Link
                to="/admin/products?filter=low"
                className="font-bold text-blue-600 hover:underline"
              >
                Review →
              </Link>
            </div>
          </div>
        </div>

        {/* Main Content Grid: Recent Orders + Right Telemetry Widgets */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
          {/* Left: Recent Orders Card */}
          <div className="xl:col-span-8 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                  Recent Orders
                </h2>
                <p className="text-xs text-slate-500">
                  Real-time order processing stream for nationwide fulfillment
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1">
                {[
                  { key: "All", label: "All (128)" },
                  { key: "Processing", label: "Processing (18)" },
                  { key: "Shipped", label: "Shipped (42)" },
                  { key: "Delivered", label: "Delivered (68)" },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => {
                      setStatusFilter(tab.key);
                      setCurrentPage(1);
                    }}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                      statusFilter === tab.key
                        ? "bg-white text-blue-600 shadow-2xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Cards (< md) */}
            <div className="mt-4 space-y-3 md:hidden">
              {visibleOrders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-xl border border-slate-200/80 p-3.5 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <Link
                      to="/admin/orders"
                      className="text-xs font-extrabold text-blue-600"
                    >
                      {order.id}
                    </Link>
                    <span
                      className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${
                        STATUS_BADGE[order.status] || "bg-slate-100 text-slate-700"
                      }`}
                    >
                      • {order.status}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-slate-900">
                    {order.customer} •{" "}
                    <span className="font-normal text-slate-500">{order.city}</span>
                  </p>
                  <p className="text-xs text-slate-600">{order.item}</p>
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="font-extrabold text-slate-900">
                      LKR {order.amount.toLocaleString()}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-600 text-[10px] font-semibold">
                      {order.payment}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table (md+) */}
            <div className="mt-3 hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    <th className="py-3 pr-3">Order ID</th>
                    <th className="py-3 px-3">Customer &amp; City</th>
                    <th className="py-3 px-3">Items</th>
                    <th className="py-3 px-3">Total Amount</th>
                    <th className="py-3 px-3">Payment</th>
                    <th className="py-3 pl-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {visibleOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-slate-50/50">
                      <td className="py-3.5 pr-3 font-mono font-bold text-blue-600">
                        <Link to="/admin/orders" className="hover:underline">
                          {order.id}
                        </Link>
                      </td>
                      <td className="py-3.5 px-3">
                        <p className="font-bold text-slate-900">
                          {order.customer}
                        </p>
                        <p className="text-[10px] text-slate-400 mt-0.5">
                          {order.phone} •{" "}
                          <strong className="text-slate-600">{order.city}</strong>
                        </p>
                      </td>
                      <td className="py-3.5 px-3">
                        <p className="font-medium text-slate-800">
                          {order.item}
                        </p>
                        <p className="text-[10px] font-mono text-slate-400 mt-0.5">
                          {order.sku}
                        </p>
                      </td>
                      <td className="py-3.5 px-3 font-extrabold text-slate-900 whitespace-nowrap">
                        LKR {order.amount.toLocaleString()}
                      </td>
                      <td className="py-3.5 px-3 whitespace-nowrap">
                        <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[10px] font-semibold">
                          {order.payment}
                        </span>
                      </td>
                      <td className="py-3.5 pl-3 text-right whitespace-nowrap">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${
                            STATUS_BADGE[order.status] ||
                            "bg-slate-100 text-slate-700"
                          }`}
                        >
                          • {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Footer */}
            <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
              <span>
                Showing 1 to {visibleOrders.length} of {filteredOrders.length}{" "}
                orders
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={safePage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="px-2.5 py-1 rounded-lg border border-slate-200 disabled:opacity-40 cursor-pointer"
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i + 1}
                    type="button"
                    onClick={() => setCurrentPage(i + 1)}
                    className={`w-7 h-7 rounded-lg font-bold cursor-pointer ${
                      safePage === i + 1
                        ? "bg-blue-600 text-white"
                        : "border border-slate-200 text-slate-600"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={safePage === totalPages}
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                  className="px-2.5 py-1 rounded-lg border border-slate-200 disabled:opacity-40 cursor-pointer"
                >
                  Next
                </button>
              </div>
            </div>
          </div>

          {/* Right Column Widgets */}
          <div className="xl:col-span-4 space-y-4">
            {/* Courier Transit Summary */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 font-semibold text-slate-700">
                  <span className="w-2 h-2 rounded-full bg-blue-600" />
                  Pronto Sri Lanka
                </span>
                <span className="font-mono font-bold text-slate-900">
                  18 In Transit
                </span>
              </div>
              <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-100">
                <span className="flex items-center gap-2 font-semibold text-slate-700">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  Koombiyo Express
                </span>
                <span className="font-mono font-bold text-slate-900">
                  24 In Transit
                </span>
              </div>
            </div>

            {/* Storefront Live Banner Widget */}
            <div
              id="live-banner"
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-extrabold text-slate-900 flex items-center gap-2">
                  <Megaphone size={15} className="text-blue-600" />
                  Storefront Live Banner
                </h3>
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
              </div>

              <p className="mt-2 text-xs text-slate-500 leading-relaxed">
                Currently active top message marquee for Socio.lk shoppers:
              </p>

              {editingBanner ? (
                <div className="mt-3 space-y-2">
                  <input
                    type="text"
                    value={bannerText}
                    onChange={(e) => setBannerText(e.target.value)}
                    className="w-full rounded-xl border border-blue-400 px-3 py-2 text-base sm:text-xs text-slate-800 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setEditingBanner(false)}
                    className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Check size={13} />
                    <span>Save Ticker</span>
                  </button>
                </div>
              ) : (
                <div className="mt-3 rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2.5 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-slate-700 truncate">
                    {bannerText}
                  </span>
                  <button
                    type="button"
                    onClick={() => setEditingBanner(true)}
                    aria-label="Edit banner text"
                    className="p-1 text-slate-400 hover:text-blue-600 shrink-0 cursor-pointer"
                  >
                    <Pencil size={13} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <AddNewProductModal
        isOpen={addProductOpen}
        onClose={() => setAddProductOpen(false)}
        onAddProduct={handleProductAdded}
      />
    </AdminLayout>
  );
}