import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Plus, Search, AlertTriangle, CheckCircle2 } from "lucide-react";
import AdminLayout from "../../../components/admin/AdminLayout";
import AddNewProductModal from "../../../components/admin/AddNewProductModal";
import { ADMIN_INITIAL_PRODUCTS } from "../../../data/adminData";

export default function AdminProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState(ADMIN_INITIAL_PRODUCTS);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  const isLowFilter = searchParams.get("filter") === "low";

  const visibleProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (isLowFilter && p.stock > 5) return false;
      if (
        q &&
        !p.title.toLowerCase().includes(q) &&
        !p.sku.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [products, isLowFilter, search]);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {isLowFilter ? "Low Stock Inventory" : "Products & Inventory"}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Manage live Socio.lk SKUs, pricing, and stock thresholds
            </p>
          </div>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold shadow-xs cursor-pointer"
          >
            <Plus size={15} />
            <span>Add New Tech Product</span>
          </button>
        </div>

        {/* Filter & Search Bar */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by product title or SKU..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-base sm:text-xs text-slate-800 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchParams({})}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
                !isLowFilter
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-700"
              }`}
            >
              All SKUs ({products.length})
            </button>
            <button
              type="button"
              onClick={() => setSearchParams({ filter: "low" })}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                isLowFilter
                  ? "bg-rose-600 text-white"
                  : "bg-rose-50 text-rose-600 border border-rose-200"
              }`}
            >
              <AlertTriangle size={13} />
              <span>Low Stock</span>
            </button>
          </div>
        </div>

        {/* Product List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleProducts.map((prod) => (
            <div
              key={prod.id}
              className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs flex items-center gap-4"
            >
              <img
                src={prod.image}
                alt={prod.title}
                className="w-16 h-16 rounded-xl bg-slate-50 border border-slate-100 p-2 object-contain shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] font-mono text-slate-400">
                    {prod.sku}
                  </span>
                  {prod.stock <= 5 ? (
                    <span className="px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 text-[10px] font-bold">
                      Low Stock: {prod.stock}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                      <CheckCircle2 size={10} />
                      In Stock: {prod.stock}
                    </span>
                  )}
                </div>

                <h3 className="text-sm font-bold text-slate-900 mt-1 truncate">
                  {prod.title}
                </h3>
                <p className="text-[11px] text-slate-500">
                  {prod.category} • {prod.brand}
                </p>

                <div className="mt-2 flex items-center gap-2 text-xs">
                  <span className="font-extrabold text-blue-600">
                    Rs. {prod.price.toLocaleString()}
                  </span>
                  {prod.msrp > prod.price && (
                    <span className="text-slate-400 line-through text-[11px]">
                      Rs. {prod.msrp.toLocaleString()}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <AddNewProductModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onAddProduct={(newProd) => setProducts((prev) => [newProd, ...prev])}
      />
    </AdminLayout>
  );
}