import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Flame, ArrowRight } from "lucide-react";
import Container from "../../common/Container";
import LazyImage from "../../common/LazyImage";
import ankerImg from "../../../assets/images/product-anker-charger.webp";

export default function FlashDealCountdown() {
  // Initial 05h 42m 18s flash deal countdown in seconds
  const [secondsLeft, setSecondsLeft] = useState(5 * 3600 + 42 * 60 + 18);

  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 5 * 3600));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((secondsLeft % 3600) / 60)).padStart(
    2,
    "0"
  );
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  return (
    <section className="mt-10 sm:mt-14">
      <Container>
        <div className="rounded-3xl border border-blue-100 bg-gradient-to-r from-[#EFF5FF] via-white to-[#ECF9F0] p-5 sm:p-8 lg:p-10 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left Offer Details */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-[11px] font-bold text-rose-600">
                <Flame size={13} />
                Deal of the Day • Limited Stock
              </span>

              <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                Anker 735 Nano II 65W GaN —{" "}
                <span className="text-blue-600">24% Flash Drop</span>
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 max-w-xl mx-auto lg:mx-0">
                Grab Sri Lanka&apos;s bestselling 3-Port 65W laptop &amp; phone
                charger at Rs. 12,500 before the timer runs out.
              </p>

              {/* Live Ticking Timer */}
              <div className="mt-5 flex items-center justify-center lg:justify-start gap-2.5 sm:gap-3">
                {[
                  { label: "HRS", value: hours },
                  { label: "MIN", value: minutes },
                  { label: "SEC", value: seconds },
                ].map((unit, idx) => (
                  <div key={unit.label} className="flex items-center gap-2.5">
                    <div className="w-14 sm:w-16 rounded-2xl bg-slate-900 text-white py-2.5 text-center shadow-sm">
                      <p className="text-lg sm:text-xl font-extrabold font-mono leading-none">
                        {unit.value}
                      </p>
                      <p className="text-[9px] text-slate-400 font-bold tracking-wider mt-1">
                        {unit.label}
                      </p>
                    </div>
                    {idx < 2 && (
                      <span className="text-lg font-extrabold text-slate-400">
                        :
                      </span>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3">
                <Link
                  to="/product/1"
                  onClick={() => window.scrollTo(0, 0)}
                  className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 shadow-sm transition-colors"
                >
                  <span>Claim Deal Now</span>
                  <ArrowRight size={15} />
                </Link>
                <Link
                  to="/shop"
                  onClick={() => window.scrollTo(0, 0)}
                  className="px-6 py-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold text-center transition-colors"
                >
                  Explore All Deals
                </Link>
              </div>
            </div>

            {/* Right Spotlight Card */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative rounded-2xl bg-white border border-slate-200/80 p-5 sm:p-6 shadow-sm max-w-xs w-full text-center">
                <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-bold">
                  SAVE Rs. 4,000
                </span>
                <LazyImage
                  src={ankerImg}
                  alt="Anker 735 Nano II 65W"
                  className="h-36 sm:h-44 w-auto object-contain mx-auto"
                />
                <p className="mt-3 text-xs font-bold text-slate-900">
                  Anker 735 Nano II 65W
                </p>
                <p className="mt-0.5 text-lg font-extrabold text-blue-600">
                  Rs. 12,500{" "}
                  <span className="text-xs font-normal text-slate-400 line-through">
                    Rs. 16,500
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}