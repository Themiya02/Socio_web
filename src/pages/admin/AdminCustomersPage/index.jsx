import { useState, useMemo } from "react";
import {
  Users,
  ShoppingBag,
  UserPlus,
  Ban,
  Search,
  Download,
  RefreshCw,
  Pencil,
  Trash2,
  Lock,
  Unlock,
} from "lucide-react";
import AdminLayout from "../../../components/admin/AdminLayout";
import EditCustomerModal from "../../../components/admin/EditCustomerModal";
import DeleteCustomerModal from "../../../components/admin/DeleteCustomerModal";
import { ADMIN_CUSTOMERS } from "../../../data/adminData";
import { exportToCsv } from "../../../utils/csvExport";

const STATUS_STYLE = {
  Active: "bg-emerald-50 text-emerald-700 border-emerald-200",
  "Pending Verification": "bg-amber-50 text-amber-700 border-amber-200",
  "Blocked / Flagged": "bg-rose-50 text-rose-600 border-rose-200",
};

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState(ADMIN_CUSTOMERS);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [regionFilter, setRegionFilter] = useState("All");
  const [selectedId, setSelectedId] = useState("#CUST-1042");

  const [editModalCustomer, setEditModalCustomer] = useState(null);
  const [deleteModalCustomer, setDeleteModalCustomer] = useState(null);

  const filteredCustomers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return customers.filter((cust) => {
      if (statusFilter !== "All" && cust.status !== statusFilter) return false;
      if (
        regionFilter !== "All" &&
        !cust.province.toLowerCase().includes(regionFilter.toLowerCase()) &&
        !cust.location.toLowerCase().includes(regionFilter.toLowerCase())
      ) {
        return false;
      }
      if (
        q &&
        !cust.name.toLowerCase().includes(q) &&
        !cust.email.toLowerCase().includes(q) &&
        !cust.phone.toLowerCase().includes(q) &&
        !cust.location.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [customers, statusFilter, regionFilter, searchQuery]);

  const handleSaveCustomer = (updated) => {
    setCustomers((prev) =>
      prev.map((c) => (c.id === updated.id ? updated : c))
    );
  };

  const handleDeleteCustomer = (customerId) => {
    setCustomers((prev) => prev.filter((c) => c.id !== customerId));
  };

  const handleToggleLock = (cust) => {
    const nextStatus =
      cust.status === "Blocked / Flagged" ? "Active" : "Blocked / Flagged";
    setCustomers((prev) =>
      prev.map((c) => (c.id === cust.id ? { ...c, status: nextStatus } : c))
    );
  };

  const handleExportCsv = () => {
    exportToCsv(
      "socio-customers-export.csv",
      ["Customer ID", "Name", "Email", "Phone", "Location", "Total Spent", "Orders", "Joined", "Status"],
      filteredCustomers.map((c) => [
        c.id,
        c.name,
        c.email,
        c.phone,
        c.location,
        `LKR ${c.totalSpent}`,
        c.ordersCount,
        c.joinedDate,
        c.status,
      ])
    );
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Customer Management
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Manage registered user accounts, update profile details, and
              handle account statuses across Sri Lanka.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setCustomers(ADMIN_CUSTOMERS)}
            className="self-start sm:self-center inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-blue-600 cursor-pointer shrink-0"
          >
            <span>
              Last synchronized: <strong className="text-slate-800">Just now</strong>
            </span>
            <RefreshCw size={13} />
          </button>
        </div>

        {/* 4 KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Total Customers
              </span>
              <span className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                <Users size={15} />
              </span>
            </div>
            <p className="mt-2 text-2xl font-extrabold text-slate-900">
              3,840 Users
            </p>
            <div className="mt-2 flex items-center gap-2 text-[11px]">
              <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold">
                ↗ +18.4%
              </span>
              <span className="text-slate-400">vs last month</span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Active Shoppers
              </span>
              <span className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                <ShoppingBag size={15} />
              </span>
            </div>
            <p className="mt-2 text-2xl font-extrabold text-slate-900">
              2,910 Active
            </p>
            <div className="mt-2 flex items-center gap-2 text-[11px]">
              <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 font-bold">
                75.8% conversion
              </span>
              <span className="text-slate-400">order retention</span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                New Registrations
              </span>
              <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <UserPlus size={15} />
              </span>
            </div>
            <p className="mt-2 text-2xl font-extrabold text-slate-900">
              412 Users
            </p>
            <div className="mt-2 flex items-center gap-2 text-[11px]">
              <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold">
                +24% vs last mo
              </span>
              <span className="text-slate-400">Islandwide hubs</span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Account Statuses
              </span>
              <span className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                <Ban size={15} />
              </span>
            </div>
            <p className="mt-2 text-2xl font-extrabold text-slate-900">
              12 Flagged
            </p>
            <div className="mt-2 flex items-center gap-2 text-[11px]">
              <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 font-bold">
                Suspended / Blocked
              </span>
              <span className="text-slate-400">under review</span>
            </div>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            <div className="md:col-span-5 relative">
              <Search
                size={14}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by customer name, email, phone, city..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-base sm:text-xs text-slate-800 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="md:col-span-3">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-base sm:text-xs font-medium text-slate-700 cursor-pointer"
              >
                <option value="All">All Statuses ({customers.length})</option>
                <option value="Active">Active</option>
                <option value="Pending Verification">Pending Verification</option>
                <option value="Blocked / Flagged">Blocked / Flagged</option>
              </select>
            </div>

            <div className="md:col-span-4 flex flex-wrap items-center gap-2 md:justify-end">
              <select
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value)}
                className="flex-1 md:flex-none rounded-xl border border-slate-200 bg-white px-3 py-2 text-base sm:text-xs font-medium text-slate-700 cursor-pointer"
              >
                <option value="All">All Regions</option>
                <option value="Western">Western Province</option>
                <option value="Central">Central Province</option>
                <option value="Sabaragamuwa">Sabaragamuwa</option>
                <option value="North Western">North Western</option>
              </select>

              <button
                type="button"
                onClick={handleExportCsv}
                className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Download size={13} />
                <span>Export CSV</span>
              </button>
            </div>
          </div>
        </div>

        {/* Customers List (Mobile Cards + Desktop Table) */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
          {/* Mobile Cards (< md) */}
          <div className="space-y-3 md:hidden">
            {filteredCustomers.map((cust) => (
              <div
                key={cust.id}
                className={`rounded-xl border p-3.5 space-y-2.5 ${
                  selectedId === cust.id
                    ? "border-blue-500 bg-blue-50/20"
                    : "border-slate-200/80"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    {cust.avatar ? (
                      <img
                        src={cust.avatar}
                        alt={cust.name}
                        className="w-9 h-9 rounded-full object-cover shrink-0"
                      />
                    ) : (
                      <span
                        className={`w-9 h-9 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0 ${cust.avatarColor}`}
                      >
                        {cust.initials}
                      </span>
                    )}
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate">
                        {cust.name}
                      </p>
                      <p className="text-[10px] text-slate-400 truncate">
                        {cust.email}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full border text-[10px] font-bold shrink-0 ${
                      STATUS_STYLE[cust.status] || "bg-slate-100 text-slate-700"
                    }`}
                  >
                    • {cust.status}
                  </span>
                </div>

                <div className="text-[11px] text-slate-600 flex items-center justify-between">
                  <span>{cust.phone}</span>
                  <span className="font-bold text-slate-900">
                    LKR {cust.totalSpent.toLocaleString()}
                  </span>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] text-slate-400">
                    {cust.location}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setEditModalCustomer(cust)}
                      className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-600 text-[11px] font-semibold cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteModalCustomer(cust)}
                      className="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-600 text-[11px] font-semibold cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table (md+) */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  <th className="py-3 pr-3">Customer Name &amp; Email</th>
                  <th className="py-3 px-3">Contact &amp; Location</th>
                  <th className="py-3 px-3">Order Metrics</th>
                  <th className="py-3 px-3">Joined Date</th>
                  <th className="py-3 px-3">Account Status</th>
                  <th className="py-3 pl-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredCustomers.map((cust) => {
                  const isSelected = selectedId === cust.id;
                  return (
                    <tr
                      key={cust.id}
                      onClick={() => setSelectedId(cust.id)}
                      className={`cursor-pointer ${
                        isSelected ? "bg-blue-50/40" : "hover:bg-slate-50/50"
                      }`}
                    >
                      <td className="py-4 pr-3">
                        <div className="flex items-center gap-3">
                          {cust.avatar ? (
                            <img
                              src={cust.avatar}
                              alt={cust.name}
                              className="w-9 h-9 rounded-full object-cover shrink-0"
                            />
                          ) : (
                            <span
                              className={`w-9 h-9 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0 ${cust.avatarColor}`}
                            >
                              {cust.initials}
                            </span>
                          )}
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-bold text-slate-900">
                                {cust.name}
                              </p>
                              {isSelected && (
                                <span className="px-1.5 py-0.5 rounded bg-blue-50 text-blue-600 text-[9px] font-mono font-bold">
                                  {cust.id}
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-slate-400">
                              {cust.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-3">
                        <p className="font-semibold text-slate-800">
                          {cust.phone}
                        </p>
                        <p className="text-[11px] text-slate-400">
                          {cust.location}
                        </p>
                      </td>

                      <td className="py-4 px-3 whitespace-nowrap">
                        <p className="font-extrabold text-slate-900">
                          LKR {cust.totalSpent.toLocaleString()}
                        </p>
                        <p className="text-[11px] text-slate-400">
                          {cust.ordersCount} Orders Completed
                        </p>
                      </td>

                      <td className="py-4 px-3 text-slate-500 whitespace-nowrap">
                        {cust.joinedDate}
                      </td>

                      <td className="py-4 px-3 whitespace-nowrap">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${
                            STATUS_STYLE[cust.status] ||
                            "bg-slate-100 text-slate-700"
                          }`}
                        >
                          • {cust.status}
                        </span>
                      </td>

                      <td
                        className="py-4 pl-3 text-right whitespace-nowrap"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setEditModalCustomer(cust)}
                            aria-label={`Edit ${cust.name}`}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 cursor-pointer"
                          >
                            <Pencil size={14} />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleToggleLock(cust)}
                            aria-label={`Toggle status for ${cust.name}`}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-amber-600 hover:bg-amber-50 cursor-pointer"
                          >
                            {cust.status === "Blocked / Flagged" ? (
                              <Unlock size={14} />
                            ) : (
                              <Lock size={14} />
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => setDeleteModalCustomer(cust)}
                            aria-label={`Delete ${cust.name}`}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>
              Showing <strong>1 to {filteredCustomers.length}</strong> of{" "}
              <strong>{customers.length}</strong> customers
            </span>
            <span>Rows per page: 5</span>
          </div>
        </div>
      </div>

      {/* Interactive Customer Modals */}
      <EditCustomerModal
        isOpen={!!editModalCustomer}
        customer={editModalCustomer}
        onClose={() => setEditModalCustomer(null)}
        onSave={handleSaveCustomer}
      />

      <DeleteCustomerModal
        isOpen={!!deleteModalCustomer}
        customer={deleteModalCustomer}
        onClose={() => setDeleteModalCustomer(null)}
        onConfirmDelete={handleDeleteCustomer}
      />
    </AdminLayout>
  );
}