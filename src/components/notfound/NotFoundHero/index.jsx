import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Container from "../../common/Container";
import notFoundBg from "../../../assets/images/not-found-bg.webp";

export default function NotFoundHero() {
  return (
    <section className="relative flex-1 min-h-[540px] sm:min-h-[620px] lg:min-h-[680px] flex items-center justify-center overflow-hidden bg-[#ECEEF2]">
      {/* Studio Unplugged Phone Background */}
      <img
        src={notFoundBg}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-left md:object-center select-none pointer-events-none"
      />

      {/* Subtle mobile-only readability overlay */}
      <div className="absolute inset-0 bg-white/60 md:bg-transparent backdrop-blur-[1px] md:backdrop-blur-none" />

      <Container className="relative z-10 py-14 sm:py-20">
        <div className="max-w-xl mx-auto text-center flex flex-col items-center">
          {/* Eyebrow Heading in Lacquer */}
          <h1
            className="font-lacquer text-2xl sm:text-3xl md:text-4xl tracking-wider text-slate-950"
            style={{ WebkitTextStroke: "3px #DC2626", paintOrder: "stroke fill" }}
          >
            PAGE NOT FOUND
          </h1>

          {/* 4 [Socio Icon] 4 Visual Lockup */}
          <div className="mt-3 sm:mt-4 flex items-center justify-center gap-3 sm:gap-5 md:gap-7 select-none">
            <span
              className="font-lacquer text-[88px] sm:text-[120px] md:text-[152px] leading-none text-slate-950 drop-shadow-[0_0_8px_rgba(220,38,38,0.45)]"
              style={{ WebkitTextStroke: "6px #DC2626", paintOrder: "stroke fill" }}
            >
              4
            </span>

            <img
              src="/Icon.webp"
              alt="Socio.lk"
              className="w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 object-contain drop-shadow-lg"
            />

            <span
              className="font-lacquer text-[88px] sm:text-[120px] md:text-[152px] leading-none text-slate-950 drop-shadow-[0_0_8px_rgba(220,38,38,0.45)]"
              style={{ WebkitTextStroke: "6px #DC2626", paintOrder: "stroke fill" }}
            >
              4
            </span>
          </div>

          {/* Subtitle & Message */}
          <h2 className="mt-4 sm:mt-5 font-lacquer text-xl sm:text-2xl md:text-3xl tracking-wide text-slate-950">
            UH-OH! NOTHING HERE...
          </h2>

          <p className="mt-2.5 max-w-md text-xs sm:text-sm text-slate-700 font-medium leading-relaxed px-2">
            Looks like this gadget or link is missing. The page you are looking
            for might have been moved, renamed, or temporarily unplugged.
          </p>

          {/* Back to Home Button */}
          <Link
            to="/home"
            onClick={() => window.scrollTo(0, 0)}
            className="mt-6 sm:mt-7 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-md shadow-blue-600/25 transition-all hover:-translate-y-0.5"
          >
            <ArrowLeft size={16} />
            <span>Go Back Home</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}