import { useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, Bell, ChevronRight, CircleHelp, Home, MapPin, MessageSquare, Phone, Radio, ShieldCheck, UserRound, Users } from "lucide-react";
import { Logo, Modal, Toast } from "../components/ui";

export default function VictimDashboard() {
  const [sosOpen, setSosOpen] = useState(false);
  const [toast, setToast] = useState(false);
  const [assistanceOpen, setAssistanceOpen] = useState(false);
  const sendSos = () => { setSosOpen(false); setToast(true); };
  return (
    <div className="min-h-screen bg-slate-100">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <Logo />
          <div className="flex items-center gap-2"><button className="relative rounded-xl p-2 text-slate-500 hover:bg-slate-100"><Bell size={21} /><span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" /></button><Link to="/" className="grid h-9 w-9 place-items-center rounded-full bg-navy-900 text-sm font-bold text-white">AM</Link></div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-6 md:py-8">
        <div className="flex items-end justify-between"><div><p className="text-sm text-slate-500">Good morning,</p><h1 className="text-2xl font-black text-navy-900">Aarav Mehta</h1></div><span className="badge bg-green-100 text-green-700"><ShieldCheck size={14} className="mr-1" /> Profile verified</span></div>
        <section className="mt-6 overflow-hidden rounded-3xl bg-navy-950 p-6 text-white md:p-8">
          <div className="grid gap-6 md:grid-cols-[1fr_280px] md:items-center">
            <div><p className="text-sm font-semibold text-red-300">Are you in immediate danger?</p><h2 className="mt-2 text-3xl font-black">Press SOS for urgent help</h2><p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">Your location and profile details will be shared with the nearest coordinator. Use only during an emergency.</p><button onClick={() => setSosOpen(true)} className="mt-6 inline-flex items-center gap-3 rounded-2xl bg-red-500 px-8 py-5 text-lg font-black shadow-glow transition hover:scale-[1.02] hover:bg-red-600"><Radio size={27} /> SEND SOS NOW</button></div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5"><p className="text-xs uppercase tracking-widest text-slate-400">Emergency mode</p><p className="mt-2 text-xl font-bold">Ready to transmit</p><div className="mt-4 flex items-center gap-2 text-sm text-green-300"><span className="h-2 w-2 animate-pulse rounded-full bg-green-400" /> Offline network available</div></div>
          </div>
        </section>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <button onClick={() => setAssistanceOpen(true)} className="card flex items-center gap-4 p-5 text-left transition hover:border-blue-300"><div className="grid h-12 w-12 place-items-center rounded-xl bg-blue-100 text-blue-700"><CircleHelp /></div><div className="flex-1"><p className="font-bold text-navy-900">Request assistance</p><p className="mt-1 text-xs text-slate-500">Non-emergency support request</p></div><ChevronRight className="text-slate-400" /></button>
          <Link to="/sos" className="card flex items-center gap-4 p-5 transition hover:border-red-300"><div className="grid h-12 w-12 place-items-center rounded-xl bg-red-100 text-red-600"><AlertTriangle /></div><div className="flex-1"><p className="font-bold text-navy-900">Anonymous SOS</p><p className="mt-1 text-xs text-slate-500">Send report without login</p></div><ChevronRight className="text-slate-400" /></Link>
        </div>
        <section className="mt-6 grid gap-5 lg:grid-cols-[1.35fr_.65fr]">
          <div className="card p-5 md:p-6">
            <div className="flex items-center justify-between"><h2 className="font-black text-navy-900">Current SOS status</h2><span className="badge bg-blue-100 text-blue-700">In progress</span></div>
            <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50 p-4"><p className="text-sm font-bold text-blue-900">INC-2841 · Building collapse</p><p className="mt-1 text-xs text-blue-700">Response team Alpha-2 is on the way</p></div>
            <div className="mt-6 space-y-5">
              {[["SOS received", "10:42 AM", true], ["Coordinator assigned", "10:45 AM", true], ["Rescue team dispatched", "10:49 AM", true], ["Arrival at location", "Estimated 11:15 AM", false]].map(([label, time, done], i) => (
                <div key={String(label)} className="flex gap-4"><div className={`mt-1 h-4 w-4 rounded-full border-4 ${done ? "border-green-500 bg-white" : "border-slate-200 bg-white"}`} /><div><p className={`text-sm font-semibold ${done ? "text-navy-900" : "text-slate-400"}`}>{label}</p><p className="text-xs text-slate-400">{time}</p>{i === 2 && <p className="mt-2 rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-600">Team lead: R. Sharma · 4 responders</p>}</div></div>
              ))}
            </div>
          </div>
          <div className="space-y-5">
            <div className="card p-5"><div className="flex items-center gap-3"><MapPin className="text-blue-600" /><h2 className="font-black text-navy-900">Your location</h2></div><p className="mt-4 text-sm font-semibold">Riverside Ward 4</p><p className="mt-1 text-xs text-slate-500">Near East Community Road<br />Last updated 2 min ago</p><button className="mt-4 w-full rounded-xl bg-slate-100 py-2 text-xs font-bold text-slate-700">Update location</button></div>
            <div className="card p-5"><div className="flex items-center gap-3"><Users className="text-orange-500" /><h2 className="font-black text-navy-900">Family information</h2></div><div className="mt-4 flex items-center justify-between text-sm"><span className="text-slate-500">Family members</span><strong>4 people</strong></div><div className="mt-2 flex items-center justify-between text-sm"><span className="text-slate-500">Welfare check</span><span className="badge bg-green-100 text-green-700">Safe</span></div></div>
          </div>
        </section>
        <section className="mt-5 card p-5 md:p-6">
          <h2 className="font-black text-navy-900">Emergency instructions</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">{[["Stay calm", "Move away from immediate hazards."], ["Keep your phone charged", "Enable low-power mode if needed."], ["Follow responder guidance", "Do not return until cleared."]].map(([title, text], i) => <div key={title} className="rounded-xl bg-slate-50 p-4"><span className="text-xs font-black text-red-500">0{i + 1}</span><p className="mt-2 text-sm font-bold">{title}</p><p className="mt-1 text-xs leading-5 text-slate-500">{text}</p></div>)}</div>
        </section>
        <section className="mt-5 flex flex-col gap-3 rounded-2xl bg-blue-50 p-5 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-center gap-3"><MessageSquare className="text-blue-600" /><div><p className="text-sm font-bold text-navy-900">Need help or have an update?</p><p className="text-xs text-slate-500">Call the response desk or send a message.</p></div></div><a href="tel:112" className="btn-primary"><Phone size={17} /> Call emergency desk</a></section>
      </main>
      <nav className="sticky bottom-0 flex justify-around border-t border-slate-200 bg-white px-2 py-3 md:hidden"><Link to="/victim" className="flex flex-col items-center text-xs font-bold text-blue-700"><Home size={20} />Home</Link><button className="flex flex-col items-center text-xs text-slate-500"><MapPin size={20} />Location</button><button className="flex flex-col items-center text-xs text-slate-500"><UserRound size={20} />Profile</button></nav>
      <Modal open={sosOpen} onClose={() => setSosOpen(false)} title="Confirm emergency SOS">
        <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">This will alert the response coordinator with your current location and profile.</div>
        <div className="mt-5 grid grid-cols-2 gap-3"><button className="btn-secondary" onClick={() => setSosOpen(false)}>Cancel</button><button className="btn-danger" onClick={sendSos}><Radio size={18} /> Send SOS</button></div>
      </Modal>
      <Modal open={assistanceOpen} onClose={() => setAssistanceOpen(false)} title="Request assistance">
        <label className="label">What do you need?</label><select className="field"><option>Food and water</option><option>Medical supplies</option><option>Temporary shelter</option><option>Mobility assistance</option></select><label className="label mt-4">Additional details</label><textarea className="field min-h-24" placeholder="Tell responders what would help..." /><button onClick={() => { setAssistanceOpen(false); setToast(true); }} className="btn-primary mt-5 w-full">Submit request</button>
      </Modal>
      {toast && <Toast message="Request submitted successfully. A coordinator will respond shortly." onClose={() => setToast(false)} />}
    </div>
  );
}
