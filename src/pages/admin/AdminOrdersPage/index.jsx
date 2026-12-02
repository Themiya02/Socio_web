import { useState, useMemo } from "react";
import {
  RefreshCw,
  SlidersHorizontal,
  ShoppingBag,
  Clock,
  Truck,
  CheckCircle2,
  Printer,
  Download,
  Search,
  Eye,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import AdminLayout from "../../../components/admin/AdminLayout";
import OrderDispatchPanel from "../../../components/admin/OrderDispatchPanel";
import { ADMIN_FULL_ORDERS } from "../../../data/adminData";
import { exportToCsv } from "../../../utils/csvExport";

const STATUS_TABS = [
  { id: "All", label: "All Orders", count: 128 },
  { id: "Pending Inspection", label: "Pending Inspection", count: 18 },
  { id: "Processing", label: "Processing", count: 22 },
  { id: "Dispatched", label: "Dispatched", count: 42 },
  { id: "Delivered", label: "Delivered", count: 68 },
  { id: "Cancelled", label: "Cancelled", count: 4 },
];

const STATUS_BADGE = {
  "Pending Inspection": "bg-rose-50 text-rose-600 border-rose-200",
  Processing: "bg-sky-50 text-sky-600 border-sky-200",
  Dispatched: "bg-indigo-50 text-indigo-600 border-indigo-200",
  Delivered: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Cancelled: "bg-slate-100 text-slate-600 border-slate-200",
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState(ADMIN_FULL_ORDERS);
  const [activeStatus, setActiveStatus] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [courierFilter, setCourierFilter] = useState("All");
  const [gatewayFilter, setGatewayFilter] = useState("All");
  const [selectedOrderId, setSelectedOrderId] = useState("#SD-9824");
  const [autoSync, setAutoSync] = useState(true);

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((order) => {
      if (activeStatus !== "All" && order.status !== activeStatus) return false;
      if (
        courierFilter !== "All" &&
        !order.courier.toLowerCase().includes(courierFilter.toLowerCase())
      ) {
        return false;
      }
      if (
        gatewayFilter !== "All" &&
        !order.paymentMethod.toLowerCase().includes(gatewayFilter.toLowerCase())
      ) {
        return false;
      }
      if (
        q &&
        !order.id.toLowerCase().includes(q) &&
        !order.customer.toLowerCase().includes(q) &&
        !order.itemTitle.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [orders, activeStatus, courierFilter, gatewayFilter, searchQuery]);

  const selectedOrder =
    orders.find((o) => o.id === selectedOrderId) || null;

  const handleOpenDispatch = (orderId) => {
    setSelectedOrderId(orderId);
    setTimeout(() => {
      document
        .getElementById("order-dispatch-panel")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  const handleUpdateDispatch = (orderId, updates) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, ...updates } : o))
    );
  };

  const handleExportOrders = () => {
    exportToCsv(
      "socio-orders-export.csv",
      ["Order ID", "Date", "Customer", "Phone", "Location", "Item", "Total", "Payment", "Status", "Waybill"],
      filteredOrders.map((o) => [
        o.id,
        o.date,
        o.customer,
        o.phone,
        o.location,
        o.itemTitle,
        `LKR ${o.unitPrice * o.qty + o.deliveryFee}`,
        o.paymentMethod,
        o.status,
        o.waybill,
      ])
    );
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Order Management
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Track, fulfill, and manage nationwide customer orders in
              real-time. Last synchronized:{" "}
              <button
                type="button"
                onClick={() => setAutoSync((prev) => !prev)}
                className="text-blue-600 font-semibold hover:underline cursor-pointer"
              >
                Just now ({autoSync ? "auto-refresh enabled" : "paused"})
              </button>
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setAutoSync((prev) => !prev)}
              className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw size={14} className={autoSync ? "text-blue-600" : ""} />
              <span>Auto Sync (30s)</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <SlidersHorizontal size={14} />
              <span>View Settings</span>
            </button>
          </div>
        </div>

        {/* 4 KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Total Orders</span>
              <span className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                <ShoppingBag size={15} />
              </span>
            </div>
            <p className="mt-2 text-2xl font-extrabold text-slate-900">1,248</p>
            <p className="mt-1 text-[11px] font-semibold text-emerald-600">
              ↗ +8.1% vs last week
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Pending Fulfillment</span>
              <span className="w-8 h-8 rounded-lg bg-rose-50 text-rose-500 flex items-center justify-center">
                <Clock size={15} />
              </span>
            </div>
            <p className="mt-2 text-2xl font-extrabold text-slate-900">18</p>
            <p className="mt-1 text-[11px] font-semibold text-rose-500">
              ▲ Requires immediate action
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>In-Transit (Dispatched)</span>
              <span className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
                <Truck size={15} />
              </span>
            </div>
            <p className="mt-2 text-2xl font-extrabold text-slate-900">
              42 Packages
            </p>
            <p className="mt-1 text-[11px] text-slate-400">
              Active islandwide couriers
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Delivery Success Rate</span>
              <span className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                <CheckCircle2 size={15} />
              </span>
            </div>
            <p className="mt-2 text-2xl font-extrabold text-slate-900">
              98.4%
            </p>
            <p className="mt-1 text-[11px] font-semibold text-blue-600">
              ✓ Top performance (30 days)
            </p>
          </div>
        </div>

        {/* Orders Table Container */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs space-y-4">
          {/* Status Tabs */}
          <div className="flex items-center gap-4 overflow-x-auto no-scrollbar pb-2 border-b border-slate-100">
            {STATUS_TABS.map((tab) => {
              const isActive = activeStatus === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveStatus(tab.id)}
                  className={`inline-flex items-center gap-1.5 pb-2 border-b-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? "border-blue-600 text-blue-600"
                      : "border-transparent text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      isActive
                        ? "bg-blue-50 text-blue-600"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Batch Actions & Filters */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Printer size={13} />
              <span>Batch Print Invoices</span>
            </button>

            <button
              type="button"
              onClick={handleExportOrders}
              className="px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download size={13} />
              <span>Export Orders CSV</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
            <div className="lg:col-span-5 relative">
              <Search
                size={14}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by Order ID, Client, or Product..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-base sm:text-xs text-slate-800 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="lg:col-span-3">
              <select
                value={courierFilter}
                onChange={(e) => setCourierFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-base sm:text-xs font-medium text-slate-700 cursor-pointer"
              >
                <option value="All">All Couriers (Pronto, Koombiyo, Domex)</option>
                <option value="Pronto">Pronto Sri Lanka</option>
                <option value="Koombiyo">Koombiyo Express</option>
                <option value="Domex">Domex Courier</option>
                <option value="Certis">Certis Lanka</option>
              </select>
            </div>

            <div className="lg:col-span-3">
              <select
                value={gatewayFilter}
                onChange={(e) => setGatewayFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-base sm:text-xs font-medium text-slate-700 cursor-pointer"
              >
                <option value="All">Payment: All Gateways</option>
                <option value="LankaQR">LankaQR</option>
                <option value="Visa">Visa 3D Secure</option>
                <option value="Koko">Koko BNPL</option>
                <option value="Cash">Cash on Delivery</option>
              </select>
            </div>

            <p className="lg:col-span-1 text-[11px] text-slate-400 sm:text-right">
              Showing {filteredOrders.length}
            </p>
          </div>

          {/* Mobile Cards (< md) */}
          <div className="space-y-3 md:hidden">
            {filteredOrders.map((order) => (
              <div
                key={order.id}
                className={`rounded-xl border p-3.5 space-y-2.5 ${
                  selectedOrderId === order.id
                    ? "border-blue-500 bg-blue-50/20"
                    : "border-slate-200/80"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-extrabold text-blue-600">
                    {order.id}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${
                      STATUS_BADGE[order.status] || "bg-slate-100 text-slate-700"
                    }`}
                  >
                    • {order.status}
                  </span>
                </div>
                <p className="text-xs font-bold text-slate-900">
                  {order.customer} •{" "}
                  <span className="font-normal text-slate-500">
                    {order.location}
                  </span>
                </p>
                <p className="text-xs text-slate-600">{order.itemTitle}</p>
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-extrabold text-slate-900">
                    LKR {(order.unitPrice * order.qty + order.deliveryFee).toLocaleString()}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleOpenDispatch(order.id)}
                    className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>View</span>
                    <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table (md+) */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  <th className="py-3 pr-3">Order ID</th>
                  <th className="py-3 px-3">Customer &amp; Location</th>
                  <th className="py-3 px-3">Ordered Items</th>
                  <th className="py-3 px-3">Total Payment</th>
                  <th className="py-3 px-3">Payment Method</th>
                  <th className="py-3 px-3">Fulfillment Status</th>
                  <th className="py-3 pl-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredOrders.map((order) => {
                  const isSelected = selectedOrderId === order.id;
                  const rowTotal = order.unitPrice * order.qty + order.deliveryFee;

                  return (
                    <tr
                      key={order.id}
                      className={
                        isSelected ? "bg-blue-50/40" : "hover:bg-slate-50/50"
                      }
                    >
                      <td className="py-4 pr-3">
                        <button
                          type="button"
                          onClick={() => handleOpenDispatch(order.id)}
                          className="font-mono font-bold text-blue-600 hover:underline inline-flex items-center gap-1 cursor-pointer"
                        >
                          <span>{order.id}</span>
                          <ExternalLink size={11} />
                        </button>
                        <p className="text-[10px] text-slate-400 mt-0.5">
                          {order.date}
                        </p>
                      </td>

                      <td className="py-4 px-3">
                        <p className="font-bold text-slate-900">
                          {order.customer}
                        </p>
                        <p className="text-[10px] text-slate-400">
                          {order.phone}
                        </p>
                        <span className="mt-1 inline-block px-2 py-0.5 rounded bg-slate-100 text-[10px] text-slate-600">
                          {order.location}
                        </span>
                      </td>

                      <td className="py-4 px-3">
                        <div className="flex items-center gap-2.5">
                          {order.thumb ? (
                            <img
                              src={order.thumb}
                              alt={order.shortItem}
                              className="w-9 h-9 rounded-lg bg-slate-50 border border-slate-100 p-1 object-contain shrink-0"
                            />
                          ) : (
                            <span className="w-9 h-9 rounded-lg bg-slate-100 text-slate-500 text-[10px] font-bold flex items-center justify-center shrink-0">
                              {order.thumbText}
                            </span>
                          )}
                          <div>
                            <p className="font-bold text-slate-900">
                              {order.shortItem}
                            </p>
                            <p className="text-[10px] text-slate-400 font-mono">
                              SKU: {order.sku} • {order.qty}{" "}
                              {order.qty === 1 ? "unit" : "units"}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-3 whitespace-nowrap">
                        <p className="font-extrabold text-slate-900">
                          LKR {rowTotal.toLocaleString()}
                        </p>
                        <p className="text-[10px] text-emerald-600 font-semibold mt-0.5">
                          {order.deliveryNote}
                        </p>
                      </td>

                      <td className="py-4 px-3 whitespace-nowrap">
                        <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[10px] font-semibold">
                          {order.paymentMethod}
                        </span>
                      </td>

                      <td className="py-4 px-3 whitespace-nowrap">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${
                            STATUS_BADGE[order.status] ||
                            "bg-slate-100 text-slate-700"
                          }`}
                        >
                          • {order.status}
                        </span>
                      </td>

                      <td className="py-4 pl-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => window.print()}
                            aria-label="Print order"
                            className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 cursor-pointer"
                          >
                            <Printer size={13} />
                          </button>

                          {isSelected ? (
                            <button
                              type="button"
                              onClick={() => handleOpenDispatch(order.id)}
                              className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                            >
                              <span>View</span>
                              <ArrowRight size={12} />
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleOpenDispatch(order.id)}
                              aria-label="Inspect order"
                              className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-blue-600 hover:border-blue-400 cursor-pointer"
                            >
                              <Eye size={13} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Selected Order Dispatch Panel */}
        <OrderDispatchPanel
          order={selectedOrder}
          onClose={() => setSelectedOrderId(null)}
          onUpdateDispatch={handleUpdateDispatch}
        />
      </div>
    </AdminLayout>
  );
}