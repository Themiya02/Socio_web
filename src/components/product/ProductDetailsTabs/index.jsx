import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Zap,
  Cable,
  Cpu,
  Maximize2,
  ShieldCheck,
  Smartphone,
  Laptop,
  Gauge,
  Thermometer,
  Star,
  Truck,
  Check,
  ThumbsUp,
  PenSquare,
  ArrowRight,
  X,
} from "lucide-react";

const ROW_ICONS = {
  power: Zap,
  ports: Cable,
  semi: Cpu,
  dims: Maximize2,
  safety: ShieldCheck,
  compat: Smartphone,
};

const RATING_BARS = [
  { label: "5 Stars", percent: 88 },
  { label: "4 Stars", percent: 9 },
  { label: "3 Stars", percent: 2 },
  { label: "2 Stars", percent: 1 },
  { label: "1 Star", percent: 0 },
];

const INITIAL_REVIEWS = [
  {
    id: "rev-1",
    initials: "KD",
    avatarBg: "bg-blue-600",
    name: "Kasun D.",
    meta: "Colombo 03 • Verified Purchase via LankaQR",
    rating: 5,
    title: '"Absolute beast of a compact charger!"',
    comment:
      "Replaced my bulky MacBook brick, iPhone charger, and Apple Watch adapter with this single 735 GaN unit. Doesn't heat up even after 3 hours of continuous full 65W charging. The genuine UK 3-pin plug makes it rock solid in Sri Lankan wall sockets.",
    date: "Reviewed on Feb 18, 2025",
    helpfulCount: 18,
    verified: true,
    hasPhoto: true,
  },
  {
    id: "rev-2",
    initials: "DP",
    avatarBg: "bg-indigo-600",
    name: "Dilshan Perera",
    meta: "Kandy • Verified Purchase via Mintpay 3X",
    rating: 5,
    title: '"Legit Anker quality with same-day dispatch."',
    comment:
      "Ordered via Socio.lk in Kandy, delivered safely within 48 hours. The serial code was verified immediately on the Anker official website for warranty activation. High build quality with matte premium finish.",
    date: "Reviewed on Feb 12, 2025",
    helpfulCount: 12,
    verified: true,
    hasPhoto: false,
  },
  {
    id: "rev-3",
    initials: "SF",
    avatarBg: "bg-emerald-600",
    name: "Shenali Fernando",
    meta: "Galle • Verified Purchase via Koko 3x",
    rating: 5,
    title: '"Perfect travel companion for MacBook Air & iPhone."',
    comment:
      "Compact enough for my everyday handbag and powers both my MacBook Air M2 and iPhone fast simultaneously without overheating.",
    date: "Reviewed on Feb 04, 2025",
    helpfulCount: 9,
    verified: true,
    hasPhoto: true,
  },
];

export default function ProductDetailsTabs({
  product,
  activeTab,
  onTabChange,
}) {
  const [reviewFilter, setReviewFilter] = useState("all");
  const [reviewsList, setReviewsList] = useState(INITIAL_REVIEWS);
  const [helpfulVotes, setHelpfulVotes] = useState({});
  const [writeModalOpen, setWriteModalOpen] = useState(false);
  const [newReview, setNewReview] = useState({
    name: "",
    title: "",
    comment: "",
  });

  const tabs = [
    { id: "specs", label: "Overview & Specifications" },
    { id: "architecture", label: "GaN II Architecture" },
    { id: "reviews", label: `Customer Reviews (${product.reviews})` },
    { id: "warranty", label: "Warranty & Islandwide Delivery" },
  ];

  const handleToggleHelpful = (reviewId) => {
    setHelpfulVotes((prev) => ({ ...prev, [reviewId]: !prev[reviewId] }));
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!newReview.name.trim() || !newReview.comment.trim()) return;

    const initials = newReview.name
      .trim()
      .split(" ")
      .map((part) => part[0]?.toUpperCase())
      .join("")
      .slice(0, 2);

    setReviewsList((prev) => [
      {
        id: `rev-${Date.now()}`,
        initials: initials || "SL",
        avatarBg: "bg-blue-600",
        name: newReview.name.trim(),
        meta: "Sri Lanka • Verified Purchase",
        rating: 5,
        title: newReview.title.trim()
          ? `"${newReview.title.trim()}"`
          : '"Great experience with Socio.lk!"',
        comment: newReview.comment.trim(),
        date: "Reviewed just now",
        helpfulCount: 0,
        verified: true,
        hasPhoto: false,
      },
      ...prev,
    ]);

    setNewReview({ name: "", title: "", comment: "" });
    setWriteModalOpen(false);
  };

  const filteredReviews = reviewsList.filter((item) => {
    if (reviewFilter === "verified") return item.verified;
    if (reviewFilter === "photo") return item.hasPhoto;
    return true;
  });

  return (
    <section id="product-details-tabs" className="mt-10 sm:mt-14 scroll-mt-24">
      {/* Horizontal Scrollable Tabs Bar (Centered on Tablet/Desktop) */}
      <div className="border-b border-slate-200 flex items-center md:justify-center gap-6 sm:gap-9 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`pb-3.5 text-xs sm:text-sm font-semibold whitespace-nowrap border-b-2 transition-colors shrink-0 cursor-pointer ${
                isActive
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content Panel */}
      <div className="mt-6 rounded-3xl border border-slate-200/80 bg-white p-5 sm:p-8 shadow-xs">
        {/* TAB 1: Overview & Specifications */}
        {activeTab === "specs" && (
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
              Technical Specifications
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-500">
              Authentic factory certified metrics for the Sri Lankan and South
              Asian regional variant.
            </p>

            {/* Mobile-Safe Scrollable Spec Table */}
            <div className="mt-6 rounded-2xl border border-slate-100 overflow-x-auto">
              <table className="w-full min-w-[640px] text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    <th className="py-3.5 px-4">Specification</th>
                    <th className="py-3.5 px-4">Details</th>
                    <th className="py-3.5 px-4">Features</th>
                    <th className="py-3.5 px-4">Remarks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {product.specTable.map((row) => {
                    const Icon = ROW_ICONS[row.id] || Cpu;
                    return (
                      <tr key={row.id} className="hover:bg-slate-50/50">
                        <td className="py-3.5 px-4 font-bold text-slate-900">
                          <span className="inline-flex items-center gap-2">
                            <Icon size={14} className="text-blue-600 shrink-0" />
                            {row.spec}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-slate-800">
                          {row.details}
                        </td>
                        <td className="py-3.5 px-4 text-slate-600">
                          {row.features}
                        </td>
                        <td className="py-3.5 px-4 text-slate-400">
                          {row.remarks}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* 3 Feature Callout Cards */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-4 sm:p-5">
                <div className="w-9 h-9 rounded-xl bg-white border border-slate-200/80 text-blue-600 flex items-center justify-center mb-3">
                  <Laptop size={17} />
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                  High-Speed Laptop PD
                </h3>
                <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
                  Connect to single USB-C port to power MacBook Pro 13&rdquo; or
                  MacBook Air M2/M3 at full 65W speed in minimal time.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-4 sm:p-5">
                <div className="w-9 h-9 rounded-xl bg-white border border-slate-200/80 text-blue-600 flex items-center justify-center mb-3">
                  <Gauge size={17} />
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                  3-in-1 Simultaneous Power
                </h3>
                <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
                  Intelligently splits power into 40W + 12W + 12W when powering
                  phone, tablet, and wireless earbuds all together.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-4 sm:p-5">
                <div className="w-9 h-9 rounded-xl bg-white border border-slate-200/80 text-blue-600 flex items-center justify-center mb-3">
                  <Thermometer size={17} />
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                  ActiveShield 2.0
                </h3>
                <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
                  Anker&apos;s proprietary technology monitors temperature over
                  3,000,000 times per day to safeguard your devices.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: GaN II Architecture */}
        {activeTab === "architecture" && (
          <div>
            <div className="pb-5 border-b border-slate-100">
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                GaN II Technology Breakthrough
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-500">
                Next-generation semiconductor technology for faster, cooler, and
                smaller charging.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left Dark Hardware Architecture Diagram */}
              <div className="lg:col-span-5 rounded-2xl bg-gradient-to-b from-[#070E1F] to-[#0B1733] text-white p-5 sm:p-6 flex flex-col justify-between shadow-md">
                <div>
                  <div className="flex items-center justify-between gap-2 text-[10px] font-mono tracking-wider text-slate-400">
                    <span>HARDWARE ARCHITECTURE DIAGRAM</span>
                    <span className="px-2 py-0.5 rounded bg-white/10 text-slate-200">
                      65W PD Controller
                    </span>
                  </div>

                  <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4 space-y-3">
                    <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pb-1">
                      <span>ANKER CHIPSET REV 2.4</span>
                      <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        ACTIVE
                      </span>
                    </div>

                    {/* Layer 1 */}
                    <div className="rounded-xl border border-blue-500/40 bg-blue-950/40 p-3 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-8 h-8 rounded-lg bg-blue-600/30 border border-blue-400/30 text-blue-300 text-[11px] font-bold flex items-center justify-center shrink-0">
                          GaN
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-white truncate">
                            GaN Core Controller
                          </p>
                          <p className="text-[10px] text-slate-400 truncate">
                            Gallium Nitride Driver IC
                          </p>
                        </div>
                      </div>
                      <span className="px-2 py-1 rounded bg-blue-500/20 text-blue-300 text-[10px] font-mono font-bold shrink-0">
                        +100% FREQ
                      </span>
                    </div>

                    {/* Layer 2 */}
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-8 h-8 rounded-lg bg-slate-800 border border-white/10 text-slate-300 text-[11px] font-bold flex items-center justify-center shrink-0">
                          TX
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-white truncate">
                            Stacked Planar Transformer
                          </p>
                          <p className="text-[10px] text-slate-400 truncate">
                            Multi-layer 3D magnetic stack
                          </p>
                        </div>
                      </div>
                      <span className="px-2 py-1 rounded bg-emerald-500/15 text-emerald-300 text-[10px] font-mono font-bold shrink-0">
                        -53% VOL
                      </span>
                    </div>

                    {/* Layer 3 */}
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-8 h-8 rounded-lg bg-slate-800 border border-white/10 text-slate-300 text-[11px] font-bold flex items-center justify-center shrink-0">
                          TC
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-white truncate">
                            Heat Dissipation Layers
                          </p>
                          <p className="text-[10px] text-slate-400 truncate">
                            Graphene &amp; silicon thermal gel
                          </p>
                        </div>
                      </div>
                      <span className="px-2 py-1 rounded bg-cyan-500/15 text-cyan-300 text-[10px] font-mono font-bold shrink-0">
                        -30% TEMP
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: 3 Highlight Cards + Comparison */}
              <div className="lg:col-span-7 space-y-3.5">
                <div className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 flex items-start gap-3.5 shadow-2xs">
                  <span className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 text-xs font-extrabold flex items-center justify-center shrink-0">
                    1
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-slate-900">
                        100% Higher Operating Frequency
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold">
                        2X Switching Speed
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                      Miniaturized resonant components switch twice as fast as
                      legacy silicon power bricks without sacrificing electrical
                      stability or voltage regulation.
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 flex items-start gap-3.5 shadow-2xs">
                  <span className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 text-xs font-extrabold flex items-center justify-center shrink-0">
                    2
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-slate-900">
                        Up to 30% Thermal Reduction
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                        Operates Cooler
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                      Gallium Nitride exhibits minimal electric resistance,
                      resulting in significantly less waste heat during heavy
                      continuous 65W power transmission.
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 flex items-start gap-3.5 shadow-2xs">
                  <span className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 text-xs font-extrabold flex items-center justify-center shrink-0">
                    3
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-slate-900">
                        Stacked 3D Circuit Architecture
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-600 text-[10px] font-bold">
                        53% Space Saved
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                      Proprietary compact 3D stacked layout consolidates
                      capacitors and transformers into an ultra-dense format
                      that fits easily into small pockets and pouches.
                    </p>
                  </div>
                </div>

                {/* Silicon vs GaN II Comparison Strip */}
                <div className="rounded-2xl border border-blue-100 bg-blue-50/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-xl bg-blue-600 text-white text-[11px] font-extrabold flex items-center justify-center shrink-0">
                      VS
                    </span>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                        Silicon vs GaN II Direct Comparison
                      </h4>
                      <p className="text-[11px] text-slate-500">
                        Based on internal thermal &amp; load benchmark tests
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-5 text-xs shrink-0">
                    <div>
                      <p className="text-[10px] font-bold uppercase text-slate-400">
                        Standard Silicon
                      </p>
                      <p className="font-bold text-slate-600 mt-0.5">
                        62°C • 280g
                      </p>
                    </div>
                    <div className="h-7 w-px bg-blue-200" />
                    <div>
                      <p className="text-[10px] font-bold uppercase text-blue-600">
                        Anker GaN II
                      </p>
                      <p className="font-extrabold text-blue-700 mt-0.5">
                        44°C • 130g
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Customer Reviews & Ratings */}
        {activeTab === "reviews" && (
          <div>
            {/* Header + Filter Pills */}
            <div className="pb-5 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Customer Reviews &amp; Ratings
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-500">
                  {product.reviews} authenticated reviews from Sri Lankan tech
                  buyers.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {[
                  { id: "all", label: `All Reviews (${product.reviews})` },
                  { id: "verified", label: "Verified Purchases (115)" },
                  { id: "photo", label: "Photo Reviews (42)" },
                ].map((pill) => {
                  const isActive = reviewFilter === pill.id;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setReviewFilter(pill.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? "bg-blue-600 text-white shadow-2xs"
                          : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                      }`}
                    >
                      {pill.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Rating Breakdown Card */}
              <div className="lg:col-span-4 rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-2xs text-center">
                <p className="text-4xl sm:text-5xl font-extrabold text-slate-900">
                  {product.rating}
                </p>

                <div className="mt-2 flex items-center justify-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>

                <p className="mt-1.5 text-xs text-slate-500">
                  Based on {product.reviews} verified ratings
                </p>

                <span className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-semibold text-emerald-700">
                  <Check size={12} />
                  100% Verified Sri Lankan Purchases
                </span>

                <div className="my-5 border-t border-slate-100" />

                {/* 5-Star Progress Bars */}
                <div className="space-y-2.5 text-xs">
                  {RATING_BARS.map((bar) => (
                    <div key={bar.label} className="flex items-center gap-2.5">
                      <span className="w-12 text-left text-slate-600 font-medium shrink-0">
                        {bar.label}
                      </span>
                      <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-amber-400"
                          style={{ width: `${bar.percent}%` }}
                        />
                      </div>
                      <span className="w-8 text-right text-slate-500 font-semibold shrink-0">
                        {bar.percent}%
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setWriteModalOpen(true)}
                  className="mt-5 w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
                >
                  <PenSquare size={15} />
                  <span>Write a Review</span>
                </button>

                <p className="mt-2.5 text-[10px] text-slate-400 leading-relaxed">
                  Only verified customers who purchased at Socio.lk can review
                </p>
              </div>

              {/* Right Review List */}
              <div className="lg:col-span-8 space-y-4">
                {filteredReviews.map((review) => {
                  const voted = !!helpfulVotes[review.id];
                  const displayHelpful = review.helpfulCount + (voted ? 1 : 0);

                  return (
                    <div
                      key={review.id}
                      className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span
                            className={`w-10 h-10 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0 ${review.avatarBg}`}
                          >
                            {review.initials}
                          </span>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="text-sm font-bold text-slate-900">
                                {review.name}
                              </h3>
                              {review.verified && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-[10px] font-semibold text-emerald-700">
                                  <Check size={10} />
                                  Verified Buyer
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-slate-400 mt-0.5">
                              {review.meta}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: review.rating }).map((_, i) => (
                            <Star
                              key={i}
                              size={13}
                              className="fill-amber-400 text-amber-400"
                            />
                          ))}
                        </div>
                      </div>

                      <h4 className="mt-3.5 text-xs sm:text-sm font-bold text-slate-900">
                        {review.title}
                      </h4>
                      <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {review.comment}
                      </p>

                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-[11px] text-slate-400">
                        <span>{review.date}</span>
                        <button
                          type="button"
                          onClick={() => handleToggleHelpful(review.id)}
                          className={`inline-flex items-center gap-1.5 font-semibold transition-colors cursor-pointer ${
                            voted
                              ? "text-blue-600"
                              : "text-slate-600 hover:text-blue-600"
                          }`}
                        >
                          <ThumbsUp size={13} />
                          <span>Helpful ({displayHelpful})</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: Warranty & Islandwide Delivery */}
        {activeTab === "warranty" && (
          <div>
            <div className="pb-5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Warranty &amp; Islandwide Delivery
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-500">
                  Official {product.brand} Sri Lanka direct support and express
                  doorstep dispatch.
                </p>
              </div>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-semibold text-emerald-700">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                100% Genuine Guaranteed
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
              {/* Left Warranty Card */}
              <div className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 flex flex-col justify-between shadow-2xs">
                <div>
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                      <ShieldCheck size={19} />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900">
                        1-Year Official Replacement Warranty
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Comprehensive hardware assurance by Socio.lk Care
                      </p>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    <li className="flex items-start gap-2.5">
                      <Check
                        size={15}
                        className="text-emerald-600 shrink-0 mt-0.5"
                      />
                      <span>
                        <strong className="text-slate-900">
                          1-to-1 Direct Replacement:
                        </strong>{" "}
                        No tedious repair waiting periods. Faulty units are
                        directly replaced with a brand new unit at our Colombo
                        &amp; Ratnapura service hubs.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check
                        size={15}
                        className="text-emerald-600 shrink-0 mt-0.5"
                      />
                      <span>
                        <strong className="text-slate-900">
                          100% Manufacturing Coverage:
                        </strong>{" "}
                        Covers all electronic component failures, power
                        degradation, GaN II controller issues, and port
                        malfunctions.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check
                        size={15}
                        className="text-emerald-600 shrink-0 mt-0.5"
                      />
                      <span>
                        <strong className="text-slate-900">
                          TRCSL Approved &amp; Serialized:
                        </strong>{" "}
                        Includes legitimate anti-counterfeit security scratch
                        codes and Telecommunications Regulatory Commission Sri
                        Lanka validation.
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span>
                    <span className="text-slate-500">Dedicated Helpline: </span>
                    <a
                      href="tel:+94778822391"
                      className="font-bold text-blue-600 hover:underline"
                    >
                      +94 77 882 2391
                    </a>
                  </span>
                  <Link
                    to="/terms"
                    onClick={() => window.scrollTo(0, 0)}
                    className="text-slate-500 hover:text-blue-600 inline-flex items-center gap-1 font-medium"
                  >
                    <span>Ratnapura • Warranty Terms</span>
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </div>

              {/* Right Delivery Card */}
              <div className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 flex flex-col justify-between shadow-2xs">
                <div>
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                      <Truck size={19} />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900">
                        Express Delivery Services Across Sri Lanka
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Fast, secure, insured courier logistics nationwide
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-3.5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                        Colombo &amp; Suburbs
                      </p>
                      <p className="mt-1 text-sm font-extrabold text-slate-900">
                        24-Hour Express
                      </p>
                      <p className="mt-1 text-[11px] text-slate-500 leading-relaxed">
                        Dispatched directly from Colombo 03 warehouse hub
                      </p>
                    </div>

                    <div className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-3.5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                        Outstation / Islandwide
                      </p>
                      <p className="mt-1 text-sm font-extrabold text-slate-900">
                        2 – 3 Business Days
                      </p>
                      <p className="mt-1 text-[11px] text-slate-500 leading-relaxed">
                        Reliable partner couriers (Prompt, Certis, Koombiyo)
                      </p>
                    </div>
                  </div>

                  <div className="mt-3.5 rounded-xl border border-blue-100 bg-blue-50/60 p-3.5 flex items-start gap-2.5">
                    <Smartphone
                      size={16}
                      className="text-blue-600 shrink-0 mt-0.5"
                    />
                    <p className="text-xs text-slate-700 leading-relaxed">
                      <strong className="text-slate-900">
                        Real-time Live Order Tracking:
                      </strong>{" "}
                      Automated SMS notifications sent instantly upon parcel
                      dispatch with direct GPS waybill link.
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-slate-500">
                    Insurance: 100% Transit Safe
                  </span>
                  <Link
                    to="/shipping"
                    onClick={() => window.scrollTo(0, 0)}
                    className="font-semibold text-emerald-600 hover:underline inline-flex items-center gap-1"
                  >
                    <span>Free Colombo Pickups</span>
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Write a Review Modal */}
      {writeModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setWriteModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-5 sm:p-6 shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-slate-900">
                Write a Verified Review
              </h3>
              <button
                type="button"
                onClick={() => setWriteModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X size={17} />
              </button>
            </div>

            <form onSubmit={handleReviewSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={newReview.name}
                  onChange={(e) =>
                    setNewReview((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="e.g. Nimal Perera"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-base sm:text-sm focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Review Title
                </label>
                <input
                  type="text"
                  value={newReview.title}
                  onChange={(e) =>
                    setNewReview((prev) => ({ ...prev, title: e.target.value }))
                  }
                  placeholder="e.g. Super fast charging!"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-base sm:text-sm focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Your Experience
                </label>
                <textarea
                  rows={4}
                  required
                  value={newReview.comment}
                  onChange={(e) =>
                    setNewReview((prev) => ({
                      ...prev,
                      comment: e.target.value,
                    }))
                  }
                  placeholder="Share how this product performs..."
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-base sm:text-sm focus:outline-none focus:border-blue-500 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold cursor-pointer"
              >
                Submit Review
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}