import {
  MapPin,
  Plus,
  Home,
  Building2,
  Users,
  Tag,
  Phone,
  Pencil,
  Trash2,
} from "lucide-react";

const TAG_ICONS = {
  Home: Home,
  "Office / Tech": Building2,
  Family: Users,
  Other: Tag,
};

export default function SavedAddressesCard({
  addresses,
  onAddNew,
  onEditAddress,
  onDeleteAddress,
  onSetDefault,
}) {
  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <MapPin size={17} />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-extrabold text-slate-900">
                Shipping &amp; Delivery Addresses
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold">
                {addresses.length} Locations
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Manage saved delivery locations or add a new address for faster
              checkout across Sri Lanka.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onAddNew}
          className="self-start sm:self-center inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-blue-200 bg-white hover:bg-blue-50 text-blue-600 text-xs font-bold shrink-0 transition-colors cursor-pointer"
        >
          <Plus size={14} />
          <span>Add New Address</span>
        </button>
      </div>

      {/* 3-Column Address Cards */}
      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
        {addresses.map((addr) => {
          const TagIcon = TAG_ICONS[addr.tag] || Tag;
          const displayTitle = addr.titleLabel || addr.tag;

          return (
            <div
              key={addr.id}
              className={`rounded-2xl border p-4 sm:p-5 flex flex-col justify-between transition-all ${
                addr.isDefault
                  ? "border-2 border-blue-600 bg-blue-50/15 shadow-2xs"
                  : "border-slate-200/80 bg-white hover:border-slate-300"
              }`}
            >
              <div>
                {/* Top Tag & Default Toggle */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        addr.isDefault
                          ? "bg-blue-50 text-blue-600"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      <TagIcon size={11} />
                      {displayTitle}
                    </span>

                    {addr.isDefault && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[9px] font-extrabold uppercase">
                        Default
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSetDefault(addr.id)}
                    className={`inline-flex items-center gap-1 text-[11px] font-semibold shrink-0 cursor-pointer ${
                      addr.isDefault
                        ? "text-blue-600"
                        : "text-slate-400 hover:text-blue-600"
                    }`}
                  >
                    <span
                      className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                        addr.isDefault ? "border-blue-600" : "border-slate-300"
                      }`}
                    >
                      {addr.isDefault && (
                        <span className="w-2 h-2 rounded-full bg-blue-600" />
                      )}
                    </span>
                    <span>{addr.isDefault ? "Default" : "Set as Default"}</span>
                  </button>
                </div>

                {/* Address Text */}
                <h3 className="text-sm font-bold text-slate-900">
                  {addr.fullName}
                </h3>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  {addr.street}
                </p>
                <p className="text-xs text-slate-500">
                  {addr.city}, {addr.province}
                </p>

                <div className="mt-3 pt-3 border-t border-slate-100 space-y-1.5 text-[11px] text-slate-500">
                  <p className="flex items-center gap-2 text-slate-700 font-medium">
                    <Phone size={12} className="text-slate-400 shrink-0" />
                    <span>{addr.phone}</span>
                  </p>
                  {addr.noteBadge && (
                    <p className="text-slate-400 truncate">{addr.noteBadge}</p>
                  )}
                </div>
              </div>

              {/* Footer Actions */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => onEditAddress(addr)}
                  className="inline-flex items-center gap-1.5 font-semibold text-slate-700 hover:text-blue-600 transition-colors cursor-pointer"
                >
                  <Pencil size={12} />
                  <span>Edit</span>
                </button>

                {addr.isDefault ? (
                  <span className="text-[11px] text-slate-400">
                    Primary delivery location
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onDeleteAddress(addr.id)}
                    className="inline-flex items-center gap-1 text-slate-400 hover:text-rose-600 font-medium transition-colors cursor-pointer"
                  >
                    <Trash2 size={12} />
                    <span>Delete</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}