import { useState } from "react";
import {
  Info,
  CheckCircle2,
  ShieldCheck,
  Shield,
  ChevronDown,
  QrCode,
  CreditCard,
  Wallet,
  Banknote,
  FileText,
  Cpu,
  AlertCircle,
} from "lucide-react";
import { TERMS_CLAUSES } from "../../../data/termsData";

const PAYMENT_CARDS = [
  {
    title: "LankaQR Direct",
    desc: "Instant clearance with 0% gateway fee via Commercial Bank, HNB, Sampath, or BOC apps.",
    icon: QrCode,
  },
  {
    title: "Visa & Mastercard",
    desc: "3D Secure verified processing with 0% installment schemes up to 24 months on selected banks.",
    icon: CreditCard,
  },
  {
    title: "Koko & Mintpay 3x",
    desc: "Debit card split payment in 3 monthly installments without interest. Requires active KYC.",
    icon: Wallet,
  },
  {
    title: "Cash on Delivery",
    desc: "Available for order totals up to LKR 100,000 across Greater Colombo and designated urban hubs.",
    icon: Banknote,
  },
];

const CANCELLATION_ROWS = [
  {
    stage: "Order Placed",
    condition: "Payment authorized or COD pending verification call",
    window: "Free instant cancellation via profile",
    windowClass: "text-emerald-600 font-semibold",
  },
  {
    stage: "Processing & Serial Lock",
    condition: "Device IMEI / Serial recorded into Socio Warranty Database",
    window: "Allowed prior to handover to courier dispatch",
    windowClass: "text-slate-600",
  },
  {
    stage: "In Transit via Courier",
    condition: "Consignment booked with PromptX / Koombiyo Express",
    window: "Subject to two-way freight fee deduction",
    windowClass: "text-rose-600 font-semibold",
  },
];

const RMA_STEPS = [
  {
    step: "STEP 01",
    title: "Initiate RMA Ticket",
    desc: "Submit invoice copy & defect video via Socio Portal within warranty term.",
  },
  {
    step: "STEP 02",
    title: "Diagnostic Intake",
    desc: "Hand over at service centers or use complimentary return courier pickup.",
  },
  {
    step: "STEP 03",
    title: "Lab Assessment",
    desc: "Hardware inspection completed within 48 to 72 business hours.",
  },
  {
    step: "STEP 04",
    title: "Unit Replacement",
    desc: "Brand new retail unit issued, or 100% store credit if obsolete.",
  },
];

const ELIGIBILITY_ROWS = [
  {
    badge: "COVERED",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    text: "Factory hardware malfunctions, internal battery death under 80% within 12 months, Bluetooth chip dropouts, unprovoked logic-board failures.",
  },
  {
    badge: "COVERED",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    text: "Dead pixels on displays exceeding ISO 13406-2 Class II specifications (more than 3 sub-pixel anomalies).",
  },
  {
    badge: "EXCLUDED",
    badgeClass: "bg-rose-50 text-rose-700 border-rose-200",
    text: "Physical drop damage, liquid ingress / water submersions beyond IP ratings, third-party unapproved repair attempts, burnt circuits caused by domestic thunder strikes without surge protectors.",
  },
  {
    badge: "7-DAY RETURN",
    badgeClass: "bg-slate-100 text-slate-700 border-slate-200",
    text: "Unopened, factory plastic seal intact products can be returned within 7 calendar days for full refund minus delivery charge.",
  },
];

export default function TermsContent({ searchQuery, onClearSearch }) {
  const [voltageOpen, setVoltageOpen] = useState(true);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchesClause = (clauseId) => {
    if (!normalizedQuery) return true;
    const clause = TERMS_CLAUSES.find((c) => c.id === clauseId);
    if (!clause) return true;
    return (
      clause.title.toLowerCase().includes(normalizedQuery) ||
      clause.eyebrow.toLowerCase().includes(normalizedQuery) ||
      clause.keywords.toLowerCase().includes(normalizedQuery)
    );
  };

  const visibleCount = TERMS_CLAUSES.filter((c) => matchesClause(c.id)).length;

  if (visibleCount === 0) {
    return (
      <div className="rounded-2xl border border-slate-200/80 bg-white p-8 sm:p-12 text-center shadow-xs">
        <AlertCircle size={38} className="mx-auto text-slate-300 mb-3" />
        <h2 className="text-base sm:text-lg font-bold text-slate-800">
          No clauses match &ldquo;{searchQuery}&rdquo;
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1 mb-5">
          Try searching for warranty, Koko, TRCSL, delivery, or clear your search
          to read all 7 clauses.
        </p>
        <button
          type="button"
          onClick={onClearSearch}
          className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs sm:text-sm font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
        >
          Show All Clauses
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {normalizedQuery && (
        <div className="rounded-xl border border-blue-100 bg-blue-50/70 px-4 py-2.5 flex items-center justify-between gap-2 text-xs">
          <span className="text-slate-700">
            Showing <strong>{visibleCount}</strong> matching clause(s) for{" "}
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

      {/* Clause 01 */}
      {matchesClause("clause-1") && (
        <article
          id="clause-1"
          className="scroll-mt-24 rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-8 shadow-xs"
        >
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-600">
              01
            </span>
            <span>Fundamental Agreement</span>
          </div>

          <h2 className="mt-2.5 text-xl sm:text-2xl font-extrabold text-slate-900">
            1. Introduction &amp; Acceptance
          </h2>

          <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50/70 p-4 flex items-start gap-3">
            <Info size={17} className="text-blue-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-blue-700">
                Plain English Summary
              </p>
              <p className="mt-1 text-xs text-slate-700 leading-relaxed">
                By visiting, browsing, or purchasing authentic electronics from
                Socio.lk (operated by Socio Internet Pvt Ltd, Sri Lanka), you
                legally agree to be bound by these Terms of Service. If you
                disagree with any segment of these rules, please discontinue use
                of our site and mobile checkout.
              </p>
            </div>
          </div>

          <div className="mt-4 space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <p>
              These Terms of Service constitute a legally enforceable digital
              contract between you (the &ldquo;Customer&rdquo;,
              &ldquo;Buyer&rdquo;, or &ldquo;User&rdquo;) and Socio Internet
              Private Limited (&ldquo;Socio.lk&rdquo;, &ldquo;we&rdquo;,
              &ldquo;us&rdquo;, or &ldquo;our&rdquo;), a registered entity under
              the Companies Act No. 07 of 2007 of the Democratic Socialist
              Republic of Sri Lanka (PV 00293812).
            </p>
            <p>
              By accessing any portion of our retail portal, making an order via
              LankaQR, Credit Card, Cash on Delivery (COD), or Buy Now Pay Later
              (BNPL) partners, you confirm that you are at least 18 years of age
              or possess legal parental/guardian consent, and hold full capacity
              to enter into binding agreements.
            </p>
            <p>
              We reserve the right to amend, revise, or update these terms at any
              given time to comply with local directives from the{" "}
              <strong className="text-slate-800">
                Consumer Affairs Authority (CAA)
              </strong>
              , the{" "}
              <strong className="text-slate-800">
                Telecommunications Regulatory Commission of Sri Lanka (TRCSL)
              </strong>
              , or the Central Bank of Sri Lanka (CBSL). Continued interaction
              after updates are posted designates implicit acceptance of amended
              terms.
            </p>
          </div>
        </article>
      )}

      {/* Clause 02 */}
      {matchesClause("clause-2") && (
        <article
          id="clause-2"
          className="scroll-mt-24 rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-8 shadow-xs"
        >
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-600">
              02
            </span>
            <span>User Governance</span>
          </div>

          <h2 className="mt-2.5 text-xl sm:text-2xl font-extrabold text-slate-900">
            2. Access &amp; Account Security
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-600">
            To make seamless purchases, trace warranty history, and redeem Socio
            Reward Points, users must maintain an authenticated profile.
          </p>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 sm:p-5">
              <h3 className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2">
                <FileText size={15} className="text-blue-600 shrink-0" />
                Your Customer Responsibility
              </h3>
              <ul className="mt-3 space-y-2.5 text-xs text-slate-600 leading-relaxed">
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    size={14}
                    className="text-blue-600 shrink-0 mt-0.5"
                  />
                  <span>
                    Provide genuine Sri Lankan NIC / Passport numbers when
                    verifying high-value tech purchases.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    size={14}
                    className="text-blue-600 shrink-0 mt-0.5"
                  />
                  <span>
                    Safeguard two-factor authentication (2FA) SMS codes
                    delivered to your Dialog, Mobitel, Airtel, or Hutch numbers.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    size={14}
                    className="text-blue-600 shrink-0 mt-0.5"
                  />
                  <span>
                    Report unauthorized cart actions or suspicious account
                    access immediately to{" "}
                    <a
                      href="mailto:security@socio.lk"
                      className="text-blue-600 hover:underline font-medium"
                    >
                      security@socio.lk
                    </a>
                    .
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 sm:p-5">
              <h3 className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2">
                <Shield size={15} className="text-blue-600 shrink-0" />
                Socio Verification Protocol
              </h3>
              <ul className="mt-3 space-y-2.5 text-xs text-slate-600 leading-relaxed">
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    size={14}
                    className="text-blue-600 shrink-0 mt-0.5"
                  />
                  <span>
                    Zero storage of raw CVV numbers; all payment transactions
                    are routed through CBSL-licensed gateways.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    size={14}
                    className="text-blue-600 shrink-0 mt-0.5"
                  />
                  <span>
                    Automated fraud detection checks against suspicious
                    multi-unit high-demand GPU or smartphone checkouts.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    size={14}
                    className="text-blue-600 shrink-0 mt-0.5"
                  />
                  <span>
                    Immediate account suspension in instances of duplicate
                    chargeback abuse or counterfeit claims.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </article>
      )}

      {/* Clause 03 */}
      {matchesClause("clause-3") && (
        <article
          id="clause-3"
          className="scroll-mt-24 rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-8 shadow-xs"
        >
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-600">
              03
            </span>
            <span>Product Assurance</span>
          </div>

          <h2 className="mt-2.5 text-xl sm:text-2xl font-extrabold text-slate-900">
            3. Our Products &amp; Authenticity Guarantee
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
            Socio.lk is an authorized premium dealer of consumer technology in
            Sri Lanka. We strictly forbid parallel gray-market counterfeits,
            refurbished goods disguised as brand new, or unauthorized
            radio-frequency transceivers.
          </p>

          <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0">
                <ShieldCheck size={17} />
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                  100% Genuine Origin &amp; TRCSL Registration
                </h3>
                <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                  Every smartphone, smartwatch, cellular tablet, and wireless
                  networking gear carries genuine Telecommunications Regulatory
                  Commission of Sri Lanka (TRCSL) certification with official
                  manufacturer serial numbers.
                </p>
              </div>
            </div>
            <span className="self-start sm:self-center px-3 py-1 rounded-full bg-white border border-blue-100 text-[10px] font-bold text-blue-600 shrink-0">
              Official Partner
            </span>
          </div>

          {/* Interactive Collapsible Spec Box */}
          <div className="mt-4 rounded-xl border border-slate-200/80 overflow-hidden">
            <button
              type="button"
              onClick={() => setVoltageOpen((prev) => !prev)}
              aria-expanded={voltageOpen}
              className="w-full px-4 py-3 bg-slate-50/80 hover:bg-slate-100/70 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 text-xs font-bold text-slate-800">
                <Cpu size={14} className="text-blue-600 shrink-0" />
                Regional Voltage &amp; Plug Compliance (Type G Sri Lanka Spec)
              </span>
              <ChevronDown
                size={15}
                className={`text-slate-400 shrink-0 transition-transform ${
                  voltageOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {voltageOpen && (
              <div className="p-4 text-xs text-slate-600 leading-relaxed bg-white border-t border-slate-100 space-y-2">
                <p>
                  All AC-powered accessories, desktop chargers (such as Anker
                  GaN, UGREEN Nexode, Baseus PowerCombo), and high-output
                  charging stations shipped within Sri Lanka conform strictly to
                  the mandatory 230V, 50Hz Type G (Square 3-pin fused) plug
                  standard certified by the Sri Lanka Standards Institution
                  (SLSI).
                </p>
                <p className="text-[11px] text-slate-400">
                  *Note: Products utilizing international 2-pin Type C plugs
                  come supplied with SLSI-compliant fused safety adapter sleeves
                  at zero supplementary surcharge.
                </p>
              </div>
            )}
          </div>
        </article>
      )}

      {/* Clause 04 */}
      {matchesClause("clause-4") && (
        <article
          id="clause-4"
          className="scroll-mt-24 rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-8 shadow-xs"
        >
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-600">
              04
            </span>
            <span>Financial Terms</span>
          </div>

          <h2 className="mt-2.5 text-xl sm:text-2xl font-extrabold text-slate-900">
            4. Orders, Pricing &amp; Billing
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-600">
            All prices displayed on Socio.lk are quoted in Sri Lankan Rupees
            (LKR) and include applicable statutory Value Added Tax (VAT) and
            Social Security Contribution Levy (SSCL) unless explicitly
            designated otherwise.
          </p>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
            {PAYMENT_CARDS.map(({ title, desc, icon: Icon }) => (
              <div
                key={title}
                className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3.5"
              >
                <Icon size={16} className="text-blue-600 mb-2" />
                <h3 className="text-xs font-bold text-slate-900">{title}</h3>
                <p className="mt-1 text-[11px] text-slate-500 leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>

          {/* Mobile-Safe Scrollable Table */}
          <div className="mt-5 rounded-xl border border-slate-200/80 overflow-x-auto">
            <table className="w-full min-w-[540px] text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3 px-4">Stage</th>
                  <th className="py-3 px-4">Condition</th>
                  <th className="py-3 px-4">Cancellation Window</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {CANCELLATION_ROWS.map((row) => (
                  <tr key={row.stage}>
                    <td className="py-3 px-4 font-bold text-slate-900">
                      {row.stage}
                    </td>
                    <td className="py-3 px-4 text-slate-600">{row.condition}</td>
                    <td className={`py-3 px-4 ${row.windowClass}`}>
                      {row.window}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
      )}

      {/* Clause 05 */}
      {matchesClause("clause-5") && (
        <article
          id="clause-5"
          className="scroll-mt-24 rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-8 shadow-xs"
        >
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-600">
              05
            </span>
            <span>Fulfillment &amp; Logistics</span>
          </div>

          <h2 className="mt-2.5 text-xl sm:text-2xl font-extrabold text-slate-900">
            5. Shipping, Islandwide Delivery &amp; Risk
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-600">
            Socio.lk delivers across all 25 administrative districts in Sri Lanka
            through trusted logistics carriers with real-time GPS tracking and
            tamper-evident packaging.
          </p>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                  Colombo &amp; Suburbs (1–15)
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold shrink-0">
                  24 Hours
                </span>
              </div>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                Guaranteed next-day dispatch for orders confirmed before 3:00 PM
                on working business days. Flat delivery rate of LKR 350. Free
                shipping on carts over LKR 15,000.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                  Outstation &amp; Regional Zones
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold shrink-0">
                  2–3 Business Days
                </span>
              </div>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                Coverage across Kandy, Galle, Jaffna, Kurunegala, Ratnapura, and
                beyond. Every parcel is insured against in-transit damage until
                customer signature acknowledgement.
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 flex items-start gap-3">
            <ShieldCheck size={17} className="text-slate-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-xs font-bold text-slate-900">
                Open-Box Verification &amp; Tamper Seals
              </h3>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                If the outer cardboard seal is broken or shows liquid/impact
                damage upon arrival,{" "}
                <strong className="text-slate-900">
                  do not accept the package.
                </strong>{" "}
                Instruct the courier rider to mark it as &ldquo;Refused due to
                Seal Tampering&rdquo; and telephone our hotline immediately.
                Risk of loss passes to you only upon signed acceptance.
              </p>
            </div>
          </div>
        </article>
      )}

      {/* Clause 06 */}
      {matchesClause("clause-6") && (
        <article
          id="clause-6"
          className="scroll-mt-24 rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-8 shadow-xs"
        >
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-600">
              06
            </span>
            <span>Customer Protection</span>
          </div>

          <h2 className="mt-2.5 text-xl sm:text-2xl font-extrabold text-slate-900">
            6. Replacement Warranty &amp; Returns
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-600">
            Every tech hardware purchase carries our renowned 1-to-1 Official
            Hardware Replacement Warranty for manufacturer defects, supported
            directly by our specialized diagnostic labs in Colombo 04 and
            Ratnapura.
          </p>

          <p className="mt-5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Warranty Claim Procedure (4-Step Resolution)
          </p>

          <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
            {RMA_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-blue-100 bg-blue-50/40 p-3.5"
              >
                <p className="text-[10px] font-extrabold text-blue-600">
                  {item.step}
                </p>
                <h3 className="mt-1 text-xs font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-1 text-[11px] text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 sm:p-5">
            <h3 className="text-xs font-bold text-slate-900 mb-3">
              Eligibility Evaluation Matrix
            </h3>
            <div className="space-y-2.5">
              {ELIGIBILITY_ROWS.map((row, idx) => (
                <div
                  key={idx}
                  className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-3 text-xs"
                >
                  <span
                    className={`self-start px-2 py-0.5 rounded-md border text-[10px] font-bold shrink-0 ${row.badgeClass}`}
                  >
                    {row.badge}
                  </span>
                  <span className="text-slate-600 leading-relaxed">
                    {row.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </article>
      )}

      {/* Clause 07 */}
      {matchesClause("clause-7") && (
        <article
          id="clause-7"
          className="scroll-mt-24 rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-8 shadow-xs"
        >
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-600">
              07
            </span>
            <span>Legal Governance</span>
          </div>

          <h2 className="mt-2.5 text-xl sm:text-2xl font-extrabold text-slate-900">
            7. Intellectual Property &amp; Dispute Resolution
          </h2>

          <div className="mt-3 space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <p>
              The Socio.lk brand, trade dress, website design, graphics, custom
              software tools, and product photography remain the exclusive
              intellectual property of Socio Internet Private Limited under the
              Intellectual Property Act No. 36 of 2003 of Sri Lanka. Unauthorized
              scraping or republishing is strictly actionable.
            </p>
            <p>
              These Terms of Service are governed exclusively by and construed
              in accordance with the laws of Sri Lanka. Any customer grievance
              or dispute shall first be referred to our Dispute Resolution
              Officer via{" "}
              <a
                href="mailto:disputes@socio.lk"
                className="text-blue-600 hover:underline font-medium"
              >
                disputes@socio.lk
              </a>
              .
            </p>
            <p>
              If unresolved amicably within thirty (30) business days, matters
              shall be subject to the statutory jurisdiction of the Consumer
              Affairs Authority (CAA) of Sri Lanka or adjudicated before the
              competent courts of Colombo, Sri Lanka.
            </p>
          </div>

          <div className="mt-6 rounded-2xl bg-[#0F172A] text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-white">
                Corporate Legal &amp; Compliance Secretariat
              </h3>
              <p className="mt-1 text-[11px] sm:text-xs text-slate-300">
                Socio Internet Pvt Ltd, Level 14, West Tower, World Trade
                Center, Colombo 01
              </p>
              <p className="mt-1 text-[11px] font-semibold text-blue-400">
                Direct: legal@socio.lk | Tel: +94 11 200 4880
              </p>
            </div>

            <a
              href="mailto:legal@socio.lk?subject=Legal%20Inquiry%20-%20Socio.lk"
              className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center justify-center gap-2 shrink-0 transition-colors"
            >
              <span>Draft Legal Notice</span>
            </a>
          </div>
        </article>
      )}
    </div>
  );
}