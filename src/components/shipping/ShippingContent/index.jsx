import { Link } from "react-router-dom";
import {
  Rocket,
  Truck,
  Store,
  CheckCircle2,
  Clock,
  PackageOpen,
  Laptop,
  ShieldCheck,
  AlertCircle,
  MessageSquare,
  Phone,
  QrCode,
} from "lucide-react";
import { SHIPPING_SECTIONS } from "../../../data/shippingData";

const DELIVERY_TIERS = [
  {
    title: "Colombo & Suburbs",
    eta: "24 - 48 Hours Express",
    price: "Rs. 350",
    subPrice: "FREE on orders above Rs. 15,000",
    subPriceClass: "text-blue-600 font-semibold",
    icon: Rocket,
    featured: true,
    points: [
      "Dispatched same day if ordered before 11 AM",
      "Driver live SMS with WhatsApp coordinate share",
      "Contactless delivery & LankaQR instant settlement",
    ],
    footer: "Zones: Colombo 01–15, Rajagiriya, Dehiwala, Nugegoda",
  },
  {
    title: "Outstation & Regional",
    eta: "2 - 4 Business Days",
    price: "Rs. 500",
    subPrice: "FREE on orders above Rs. 15,000",
    subPriceClass: "text-blue-600 font-semibold",
    icon: Truck,
    featured: false,
    points: [
      "Kandy, Galle, Jaffna, Kurunegala, Matara",
      "Full transit insurance included automatically",
      "Reinforced shock-absorbing corner boxes",
    ],
    footer: "Coverage across all 25 administrative districts",
  },
  {
    title: "In-Store Hub Pickup",
    eta: "Ready in 2 Hours",
    price: "Rs. 0",
    subPrice: "Zero Fulfillment Cost",
    subPriceClass: "text-emerald-600 font-semibold",
    icon: Store,
    featured: false,
    points: [
      "Socio.lk Experience Hub (Colombo 04)",
      "Regional Collection Hub (Ratnapura City)",
      "On-spot device unboxing & setup assistance",
    ],
    footer: "Present SMS Pickup PIN with valid National ID",
  },
];

const TRACKING_STEPS = [
  {
    num: "1",
    title: "Order Placed",
    desc: "Instant SMS and email receipt issued with alphanumeric Order ID tracking reference.",
    status: "Status: Received",
  },
  {
    num: "2",
    title: "QC & Packing",
    desc: "Serial barcode scanned, electrostatic wrap applied, and tamper-evident security holographic tape sealed.",
    status: "Status: Sealed",
  },
  {
    num: "3",
    title: "In Transit",
    desc: "Handed over to vetted courier logistics hub. Direct GPS waybill tracking code goes live on Socio.lk portal.",
    status: "Status: Dispatched",
  },
  {
    num: "4",
    title: "OTP Handover",
    desc: "Courier arrives at delivery address. Verify tamper seal condition, share SMS 4-digit OTP, and receive hardware.",
    status: "Status: Fulfilled",
  },
];

export default function ShippingContent({ searchQuery, onClearSearch }) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchesSection = (sectionId) => {
    if (!normalizedQuery) return true;
    const found = SHIPPING_SECTIONS.find((s) => s.id === sectionId);
    if (!found) return true;
    return (
      found.label.toLowerCase().includes(normalizedQuery) ||
      found.keywords.toLowerCase().includes(normalizedQuery)
    );
  };

  const visibleCount = SHIPPING_SECTIONS.filter((s) =>
    matchesSection(s.id)
  ).length;

  if (visibleCount === 0) {
    return (
      <div className="rounded-2xl border border-slate-200/80 bg-white p-8 sm:p-12 text-center shadow-xs">
        <AlertCircle size={38} className="mx-auto text-slate-300 mb-3" />
        <h2 className="text-base sm:text-lg font-bold text-slate-800">
          No shipping sections match &ldquo;{searchQuery}&rdquo;
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1 mb-5">
          Try searching for Colombo, free shipping, cut-off, courier, or clear
          your filter to view the complete policy.
        </p>
        <button
          type="button"
          onClick={onClearSearch}
          className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs sm:text-sm font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
        >
          Show All Sections
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 sm:space-y-10">
      {normalizedQuery && (
        <div className="rounded-xl border border-blue-100 bg-blue-50/70 px-4 py-2.5 flex items-center justify-between gap-2 text-xs">
          <span className="text-slate-700">
            Showing <strong>{visibleCount}</strong> matching section(s) for{" "}
            <strong className="text-blue-700">&ldquo;{searchQuery}&rdquo;</strong>
          </span>
          <button
            type="button"
            onClick={onClearSearch}
            className="font-semibold text-blue-600 hover:underline shrink-0 cursor-pointer"
          >
            Clear filter
          </button>
        </div>
      )}

      {/* 01. Service Standards: Key Delivery Timelines & Rates */}
      {matchesSection("shipping-tiers") && (
        <section id="shipping-tiers" className="scroll-mt-24">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                01. Service Standards
              </p>
              <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-slate-900">
                Key Delivery Timelines &amp; Rates
              </h2>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-slate-100 text-[10px] font-semibold text-slate-500">
              Updated Oct 2025
            </span>
          </div>

          <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
            We process customer shipments via our central high-security
            fulfillment hub located in Colombo 04. Packages are handled under
            direct CCTV surveillance with anti-static shrink wrapping for
            fragile electronic components.
          </p>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            {DELIVERY_TIERS.map((tier) => {
              const Icon = tier.icon;
              return (
                <div
                  key={tier.title}
                  className={`relative rounded-2xl bg-white p-5 flex flex-col justify-between transition-shadow ${
                    tier.featured
                      ? "border-2 border-blue-500 shadow-md pt-6"
                      : "border border-slate-200/80 shadow-xs"
                  }`}
                >
                  {tier.featured && (
                    <span className="absolute -top-3 right-4 px-3 py-0.5 rounded-full bg-blue-600 text-white text-[10px] font-bold shadow-xs">
                      Most Popular
                    </span>
                  )}

                  <div>
                    <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3.5">
                      <Icon size={17} />
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-slate-900">
                      {tier.title}
                    </h3>
                    <p className="text-[11px] font-semibold text-blue-600 mt-0.5">
                      {tier.eta}
                    </p>

                    <p className="mt-3 text-2xl font-extrabold text-slate-900">
                      {tier.price}
                    </p>
                    <p className={`text-[11px] mt-0.5 ${tier.subPriceClass}`}>
                      {tier.subPrice}
                    </p>

                    <ul className="mt-4 space-y-2 text-xs text-slate-600">
                      {tier.points.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <CheckCircle2
                            size={13}
                            className="text-blue-500 shrink-0 mt-0.5"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-5 pt-3 border-t border-slate-100 text-[11px] text-slate-400">
                    {tier.footer}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 02. Fulfillment Workflow: Order Tracking & Dispatch Steps */}
      {matchesSection("order-processing") && (
        <section id="order-processing" className="scroll-mt-24">
          <p className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
            02. Fulfillment Workflow
          </p>
          <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-slate-900">
            Order Tracking &amp; Dispatch Steps
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
            From the instant your checkout is complete, your package moves
            through an audited chain of custody. Follow each milestone directly
            through our real-time SMS ping service.
          </p>

          <div className="mt-5 rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
              {TRACKING_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="flex flex-col justify-between space-y-3"
                >
                  <div>
                    <span className="w-7 h-7 rounded-full bg-slate-900 text-white text-xs font-bold inline-flex items-center justify-center">
                      {step.num}
                    </span>
                    <h3 className="mt-3 text-xs sm:text-sm font-bold text-slate-900">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-[11px] sm:text-xs text-slate-500 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>

                  <div>
                    <span className="inline-block px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 text-[10px] font-bold">
                      {step.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 03. Policy Stipulations: Shipping Rules & Cut-Off Windows */}
      {matchesSection("delivery-rules") && (
        <section id="delivery-rules" className="scroll-mt-24">
          <p className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
            03. Policy Stipulations
          </p>
          <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-slate-900">
            Shipping Rules &amp; Cut-Off Windows
          </h2>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
            {/* Cut-off Card */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs flex flex-col justify-between">
              <div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                  <Clock size={16} className="text-blue-600 shrink-0" />
                  11:00 AM Dispatch Cut-off
                </h3>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                  To qualify for same-day dispatch and optimal transit routing,
                  orders must be confirmed with successful payment or COD
                  authorization before{" "}
                  <strong className="text-slate-900">
                    11:00 AM Sri Lanka Standard Time (GMT+5:30).
                  </strong>
                </p>

                <div className="mt-4 rounded-xl bg-slate-50 border border-slate-100 p-3.5 space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-slate-700">
                      Monday – Friday:
                    </span>
                    <span className="font-bold text-blue-600">
                      11:00 AM Cut-off
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-slate-700">
                      Saturday:
                    </span>
                    <span className="font-semibold text-slate-800">
                      10:00 AM Cut-off
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-medium text-slate-700">
                      Sunday &amp; Mercantile Holidays:
                    </span>
                    <span className="font-bold text-rose-600 text-right">
                      Dispatched following business day
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-[11px] text-slate-400">
                *Express priority deliveries on Sundays available upon custom
                request via the Logistics Desk.
              </p>
            </div>

            {/* Open-Box Verification Card */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs flex flex-col justify-between">
              <div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                  <PackageOpen size={16} className="text-blue-600 shrink-0" />
                  Open-Box Verification Rule
                </h3>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                  We empower customers with a strict inspection mandate. Prior
                  to providing your signature or releasing Cash-on-Delivery
                  funds, you are entitled to inspect the courier master carton.
                </p>

                <div className="mt-4 rounded-xl bg-slate-50 border border-slate-100 p-3.5 space-y-2.5 text-xs text-slate-600">
                  <div className="flex items-start gap-2">
                    <CheckCircle2
                      size={14}
                      className="text-blue-600 shrink-0 mt-0.5"
                    />
                    <span>
                      Confirm the branded{" "}
                      <strong className="text-slate-800">
                        Socio.lk Void Security Tape
                      </strong>{" "}
                      is fully intact without incisions.
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2
                      size={14}
                      className="text-blue-600 shrink-0 mt-0.5"
                    />
                    <span>
                      If seal is broken or pierced,{" "}
                      <strong className="text-slate-800">
                        refuse acceptance immediately
                      </strong>{" "}
                      and note &ldquo;Damaged Outer Seal&rdquo; on the delivery
                      slip.
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-[11px] text-slate-400">
                TRCSL regulatory compliance ref: SL-TRC-ECOM-8831.
              </p>
            </div>
          </div>

          {/* Fragile Tech Callout */}
          <div className="mt-4 rounded-2xl border border-blue-100 bg-blue-50/60 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-white border border-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                <Laptop size={17} />
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                  Fragile Tech &amp; High-Value Device Protocol
                </h3>
                <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                  Laptops, Apple MacBooks, flagships, and premium audio hardware
                  exceeding Rs. 50,000 are packed inside dual-walled crush-proof
                  boxes with custom foam inserts. All transit carriers use
                  dedicated van cages rather than two-wheel motorcycles for these
                  high-value items during wet weather seasons.
                </p>
              </div>
            </div>

            <span className="self-start sm:self-center inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-blue-100 text-[10px] font-bold text-blue-600 shrink-0">
              <ShieldCheck size={12} />
              Climate-Shield Safe
            </span>
          </div>
        </section>
      )}

      {/* 04. Incident Resolution: Damaged & Delayed Shipments */}
      {matchesSection("islandwide-coverage") && (
        <section id="islandwide-coverage" className="scroll-mt-24">
          <p className="text-[10px] font-bold uppercase tracking-wider text-rose-500">
            04. Incident Resolution
          </p>
          <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-slate-900">
            Damaged &amp; Delayed Shipments Protocol
          </h2>

          <div className="mt-4 rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-7 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-rose-50 text-rose-600 text-[10px] font-bold">
                <AlertCircle size={12} />
                Immediate Protection Guarantee
              </span>

              <h3 className="mt-3 text-lg sm:text-xl font-extrabold text-slate-900">
                Transit Issues Handled Within 24 Hours
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                If your parcel has not moved for 72 consecutive hours or arrives
                with physical cosmetic damage from transit handling, our
                Dedicated Logistics Desk executes an instant investigation and
                fast-track replacement.
              </p>

              <div className="mt-4 space-y-2.5 text-xs text-slate-600">
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <span>
                    <strong className="text-slate-900">
                      Delayed Past Estimated Time:
                    </strong>{" "}
                    Trigger our instant courier trace tool to issue a
                    high-priority dispatch escalate.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <span>
                    <strong className="text-slate-900">
                      Damaged Upon Arrival:
                    </strong>{" "}
                    File incident report within 24 hours of delivery with photos
                    of outer packaging for a guaranteed 1-to-1 immediate hardware
                    replacement.
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 rounded-2xl border border-slate-100 bg-slate-50/70 p-4 space-y-2.5">
              <p className="text-[11px] font-bold text-slate-500 mb-1">
                Action Channels:
              </p>

              <Link
                to="/contact"
                onClick={() => window.scrollTo(0, 0)}
                className="w-full py-2.5 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <AlertCircle size={14} />
                <span>Report Delivery Issue</span>
              </Link>

              <a
                href="https://wa.me/94778822391"
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 bg-white hover:border-blue-400 hover:text-blue-600 text-slate-700 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <MessageSquare size={14} />
                <span>Chat on WhatsApp Support</span>
              </a>

              <a
                href="tel:+94778822391"
                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 bg-white hover:border-blue-400 hover:text-blue-600 text-slate-700 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <Phone size={14} />
                <span>Call Dispatch Hotline</span>
              </a>
            </div>
          </div>
        </section>
      )}

      {/* 05. Accredited Carriers: Verified Sri Lankan Courier Partners */}
      {matchesSection("courier-partners") && (
        <section id="courier-partners" className="scroll-mt-24">
          <p className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
            05. Accredited Carriers
          </p>
          <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-slate-900">
            Verified Sri Lankan Courier Partners
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
            We maintain official enterprise level Service Level Agreements
            (SLAs) with the leading registered domestic courier providers in Sri
            Lanka. 100% Cash on Delivery (COD) and LankaQR driver settlement is
            supported nationwide.
          </p>

          <div className="mt-4 rounded-2xl border border-blue-100 bg-blue-50/50 p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-white border border-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                <QrCode size={17} />
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                  Seamless LankaQR &amp; Cash on Delivery Payment
                </h3>
                <p className="mt-0.5 text-xs text-slate-600">
                  All dispatch drivers carry authenticated Central Bank
                  authorized dynamic LankaQR POS devices.
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {["LankaQR", "Visa/Mastercard", "Exact Cash"].map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}