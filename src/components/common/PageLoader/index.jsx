export default function PageLoader() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50/50 px-4">
      <div className="relative flex items-center justify-center">
        <div className="w-14 h-14 rounded-full border-4 border-blue-100 border-t-blue-600 animate-spin" />
        <img
          src="/Icon.webp"
          alt="Loading Socio.lk"
          className="absolute w-7 h-7 object-contain"
        />
      </div>
      <p className="mt-3 text-xs font-semibold text-slate-500 tracking-wide">
        Loading Socio.lk...
      </p>
    </div>
  );
}