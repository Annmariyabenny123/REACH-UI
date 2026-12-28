import { Link } from "react-router-dom";
import { ArrowRight, Radio, ShieldCheck, Users, WifiOff, Zap } from "lucide-react";
import { Logo } from "../components/ui";

export default function Welcome() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <Logo />
          <div className="hidden items-center gap-2 rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700 sm:flex">
            <span className="h-2 w-2 rounded-full bg-green-500" /> Network operational
          </div>
        </div>
      </header>
      <main>
        <section className="relative overflow-hidden bg-navy-950 px-5 py-16 text-white md:py-24">
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 15% 20%, #2563eb 0, transparent 32%), radial-gradient(circle at 85% 80%, #ef4444 0, transparent 28%)" }} />
          <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.15fr_.85fr] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-3 py-1.5 text-xs font-semibold text-blue-200">
                <Radio size={14} /> Resilient Emergency Assistance & Communication Hub
              </div>
              <h1 className="mt-6 max-w-3xl text-4xl font-black leading-tight tracking-tight md:text-6xl">When networks fail,<br /><span className="text-red-400">REACH connects.</span></h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 md:text-lg">A unified offline-first emergency platform helping communities report distress, coordinate responders, and stay safe when every second matters.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/sos" className="btn-danger shadow-glow"><Zap size={18} /> Emergency SOS</Link>
                <a href="#roles" className="btn-secondary border-white/10 bg-white/10 text-white hover:bg-white/20">Choose your role <ArrowRight size={17} /></a>
              </div>
              <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-300">
                <span className="flex items-center gap-2"><ShieldCheck size={18} className="text-green-400" /> Secure & verified</span>
                <span className="flex items-center gap-2"><WifiOff size={18} className="text-blue-300" /> Works offline</span>
                <span className="flex items-center gap-2"><Users size={18} className="text-orange-300" /> Community ready</span>
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
              <div className="rounded-2xl bg-white p-6 text-navy-900">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold">Live response overview</p>
                  <span className="badge bg-green-100 text-green-700">● Live</span>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  {[["24", "Active incidents"], ["18", "Teams deployed"], ["7", "Shelters online"], ["94%", "Response coverage"]].map(([value, label]) => (
                    <div key={label} className="rounded-xl bg-slate-50 p-4">
                      <p className="text-2xl font-black">{value}</p><p className="mt-1 text-xs text-slate-500">{label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 rounded-xl border border-red-100 bg-red-50 p-4">
                  <div className="flex items-start gap-3"><span className="mt-1 h-2.5 w-2.5 rounded-full bg-red-500" /><div><p className="text-sm font-bold text-red-700">Critical incident detected</p><p className="mt-1 text-xs text-red-600">Riverside Ward 4 · 12 people need assistance</p></div></div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="roles" className="mx-auto max-w-7xl px-5 py-16 md:py-20">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-500">Select your access</p>
            <h2 className="mt-3 text-3xl font-black text-navy-900 md:text-4xl">How will you use REACH?</h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-500">Choose the experience designed for your role. This prototype uses demo data and local frontend interactions.</p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="card group p-7 transition hover:-translate-y-1 hover:shadow-xl">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-blue-100 text-blue-700"><ShieldCheck size={28} /></div>
              <h3 className="mt-6 text-2xl font-black text-navy-900">Coordinator</h3>
              <p className="mt-3 leading-7 text-slate-500">Manage incidents, deploy rescue teams, allocate resources, monitor shelters, and coordinate response operations.</p>
              <div className="mt-6 flex flex-wrap gap-2">{["Incident management", "Live map", "Resource planning"].map((tag) => <span key={tag} className="badge bg-slate-100 text-slate-600">{tag}</span>)}</div>
              <Link to="/coordinator/login" className="btn-primary mt-7 w-full">Coordinator Login <ArrowRight size={17} /></Link>
            </article>
            <article className="card group p-7 transition hover:-translate-y-1 hover:shadow-xl">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-red-100 text-red-600"><Users size={28} /></div>
              <h3 className="mt-6 text-2xl font-black text-navy-900">Victim / Citizen</h3>
              <p className="mt-3 leading-7 text-slate-500">Request immediate assistance, track rescue status, update your location, and receive safety instructions.</p>
              <div className="mt-6 flex flex-wrap gap-2">{["One-tap SOS", "Status tracking", "Safety guidance"].map((tag) => <span key={tag} className="badge bg-slate-100 text-slate-600">{tag}</span>)}</div>
              <Link to="/victim/login" className="btn-danger mt-7 w-full">Victim Login <ArrowRight size={17} /></Link>
            </article>
          </div>
        </section>
      </main>
      <footer className="border-t border-slate-200 bg-white px-5 py-6 text-center text-xs text-slate-500">REACH · Resilient Emergency Assistance and Communication Hub · Frontend prototype</footer>
    </div>
  );
}
