import { Link } from "react-router-dom";
import {
  ShieldCheck,
  CreditCard,
  RefreshCw,
  Truck,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import Container from "../../common/Container";
import LazyImage from "../../common/LazyImage";
import kokoLogo from "../../../assets/icons/koko-logo.webp";
import appleLogo from "../../../assets/icons/apple.webp";
import ankerLogo from "../../../assets/icons/anker.webp";
import spigenLogo from "../../../assets/icons/spigen.webp";
import baseusLogo from "../../../assets/icons/baseus.webp";
import ugreenLogo from "../../../assets/icons/ugreen.webp";
import sonyLogo from "../../../assets/icons/sony.webp";

const BRAND_STRIP = [
  { name: "Apple", logo: appleLogo, showText: true },
  { name: "ANKER", logo: ankerLogo, showText: false },
  { name: "spigen", logo: spigenLogo, showText: true },
  { name: "Baseus", logo: baseusLogo, showText: true },
  { name: "UGREEN", logo: ugreenLogo, showText: true },
  { name: "SONY", logo: sonyLogo, showText: false },
];

export default function WhySocioBento() {
  return (
    <section className="mt-10 sm:mt-14">
      <Container>
        <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-9">
          <p className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
            The Socio.lk Standard
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900">
            Built for Sri Lankan Tech Lovers
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-500">
            Genuine sealed imports, instant split payments, and zero-hassle
            warranty support across all 25 districts.
          </p>
        </div>

        {/* 12-Col Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
          {/* Card 1: Dark Feature Card */}
          <div className="lg:col-span-6 rounded-3xl bg-gradient-to-br from-[#0B1426] to-[#132952] text-white p-6 sm:p-8 flex flex-col justify-between shadow-md">
            <div>
              <div className="w-10 h-10 rounded-xl bg-white/10 text-blue-400 flex items-center justify-center mb-4">
                <ShieldCheck size={20} />
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold">
                100% Authentic &amp; TRCSL Verified
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                Every device arrives factory-sealed with an official serial code
                you can verify directly on Apple, Anker, or Sony portals.
              </p>
            </div>

            <div className="mt-6 rounded-2xl bg-white/10 border border-white/10 p-3.5 flex items-center justify-between gap-2 text-xs">
              <span className="font-mono text-slate-200 truncate">
                Serial Check: ANK-735-LK
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold shrink-0">
                <CheckCircle2 size={12} />
                VERIFIED
              </span>
            </div>
          </div>

          {/* Card 2: Koko & Mintpay */}
          <div className="lg:col-span-3 rounded-3xl border border-blue-100 bg-[#EFF5FF] p-6 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-white text-blue-600 flex items-center justify-center mb-4 shadow-2xs">
                <CreditCard size={19} />
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                0% Interest Split Pay
              </h3>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                Split your purchase into 3 easy monthly installments with instant
                SMS approval.
              </p>
            </div>

            <div className="mt-5 rounded-xl bg-white border border-blue-100 px-3.5 py-2.5 flex items-center justify-between">
              <LazyImage
                src={kokoLogo}
                alt="KOKO"
                className="h-4 w-auto object-contain"
              />
              <span className="text-[11px] font-bold text-emerald-600">
                3× 0% Interest
              </span>
            </div>
          </div>

          {/* Card 3: 1-to-1 Replacement */}
          <div className="lg:col-span-3 rounded-3xl border border-emerald-100 bg-[#ECF9F0] p-6 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-white text-emerald-600 flex items-center justify-center mb-4 shadow-2xs">
                <RefreshCw size={19} />
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                1-to-1 Instant Swap
              </h3>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                No long repair waiting weeks. Eligible hardware claims get
                brand-new unit replacements.
              </p>
            </div>

            <Link
              to="/terms"
              onClick={() => window.scrollTo(0, 0)}
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:underline"
            >
              <span>Warranty Policy</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          {/* Card 4: Express Delivery */}
          <div className="lg:col-span-4 rounded-3xl border border-slate-200/80 bg-white p-6 flex flex-col justify-between shadow-2xs">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Truck size={19} />
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold">
                  25 Districts
                </span>
              </div>
              <h3 className="text-base font-extrabold text-slate-900">
                24h Colombo &amp; Islandwide
              </h3>
              <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
                Tamper-evident sealed parcels with live SMS waybill tracking and
                COD support.
              </p>
            </div>

            <Link
              to="/shipping"
              onClick={() => window.scrollTo(0, 0)}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:underline"
            >
              <span>View Delivery Rates</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          {/* Card 5: Authorized Brand Partners */}
          <div className="md:col-span-2 lg:col-span-8 rounded-3xl border border-slate-200/80 bg-white p-6 flex flex-col justify-between shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-extrabold text-slate-900">
                Official Authorized Retail Partners
              </h3>
              <Link
                to="/about"
                onClick={() => window.scrollTo(0, 0)}
                className="text-xs font-bold text-blue-600 hover:underline"
              >
                About Socio.lk →
              </Link>
            </div>

            <div className="mt-5 grid grid-cols-3 sm:grid-cols-6 gap-4 items-center justify-items-center">
              {BRAND_STRIP.map((brand) => (
                <div
                  key={brand.name}
                  className="flex items-center gap-1.5 select-none"
                >
                  <LazyImage
                    src={brand.logo}
                    alt={brand.name}
                    className="h-5 w-auto max-w-[85px] object-contain"
                  />
                  {brand.showText && (
                    <span className="text-xs font-bold text-slate-800">
                      {brand.name}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}