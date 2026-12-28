import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Radio } from "lucide-react";
import { Logo } from "./ui";

export default function AuthLayout({ title, subtitle, children, sideTitle, sideText }: { title: string; subtitle: string; children: ReactNode; sideTitle: string; sideText: string }) {
  return (
    <div className="min-h-screen bg-slate-100 lg:grid lg:grid-cols-[minmax(0,1fr)_520px]">
      <div className="relative hidden overflow-hidden bg-navy-950 p-12 lg:flex lg:flex-col lg:justify-between">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, #2563eb 0, transparent 35%), radial-gradient(circle at 80% 80%, #ef4444 0, transparent 30%)" }} />
        <Logo inverse />
        <div className="relative max-w-xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs font-semibold text-blue-200">
            <Radio size={14} /> Offline-first emergency network
          </div>
          <h1 className="text-5xl font-black leading-tight text-white">{sideTitle}</h1>
          <p className="mt-5 text-lg leading-8 text-slate-300">{sideText}</p>
          <div className="mt-10 grid grid-cols-3 gap-4">
            {["Sync-ready", "Secure access", "24/7 response"].map((item) => (
              <div key={item} className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm font-semibold text-slate-200">{item}</div>
            ))}
          </div>
        </div>
        <p className="relative text-xs text-slate-500">REACH prototype · Demo environment</p>
      </div>
      <main className="flex min-h-screen items-center justify-center p-5 sm:p-10">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center justify-between lg:hidden"><Logo /><Link to="/" className="rounded-lg p-2 text-slate-500"><ArrowLeft /></Link></div>
          <Link to="/" className="mb-8 hidden items-center gap-2 text-sm font-semibold text-slate-500 hover:text-navy-900 lg:flex"><ArrowLeft size={17} /> Back to welcome</Link>
          <h2 className="text-3xl font-black text-navy-900">{title}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
      </main>
    </div>
  );
}
