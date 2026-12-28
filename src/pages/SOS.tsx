import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Crosshair, MapPin, Radio, ShieldCheck } from "lucide-react";
import { Logo } from "../components/ui";

export default function SOS() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", type: "Flood / water emergency", location: "Riverside Ward 4 (mock GPS)", people: "1", description: "", assistance: "" });
  const update = (key: keyof typeof form, value: string) => setForm({ ...form, [key]: value });
  const submit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="grid min-h-screen place-items-center bg-navy-950 p-5">
        <div className="card w-full max-w-lg p-8 text-center">
          <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-green-100 text-green-600"><CheckCircle2 size={42} /></div>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-green-600">SOS delivered</p>
          <h1 className="mt-2 text-3xl font-black text-navy-900">Help request confirmed</h1>
          <p className="mt-3 leading-7 text-slate-500">Your emergency report has been queued and sent to the nearest response coordinator.</p>
          <div className="mt-6 rounded-xl bg-slate-50 p-5 text-left">
            <div className="flex justify-between border-b border-slate-200 pb-3"><span className="text-sm text-slate-500">Incident ID</span><strong className="text-sm">INC-2844</strong></div>
            <div className="flex justify-between pt-3"><span className="text-sm text-slate-500">Delivery status</span><span className="badge bg-green-100 text-green-700">Received &amp; prioritized</span></div>
          </div>
          <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-4 text-left text-sm text-blue-800"><strong>Next step:</strong> Keep your phone available. A coordinator may call for details. Stay in a safe location if possible.</div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2"><Link to="/" className="btn-secondary">Back to home</Link><Link to="/victim/login" className="btn-primary">Create victim account</Link></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white"><div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4"><Logo /><Link to="/" className="text-sm font-semibold text-slate-500">Cancel</Link></div></header>
      <main className="mx-auto max-w-5xl px-5 py-8 md:py-12">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-red-100 text-red-600"><Radio size={30} /></div>
          <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-red-500">Emergency assistance</p>
          <h1 className="mt-2 text-3xl font-black text-navy-900 md:text-4xl">Send an SOS without login</h1>
          <p className="mt-3 text-slate-500">Share only the details needed for responders to locate and assist you.</p>
        </div>
        <form onSubmit={submit} className="card mx-auto mt-8 max-w-2xl p-6 md:p-8">
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700"><ShieldCheck className="shrink-0" size={20} /><span><strong>Your report is prioritized automatically.</strong> If you are in immediate danger, call your local emergency number too.</span></div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div><label className="label">Name <span className="font-normal text-slate-400">(optional)</span></label><input className="field" value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Your name" /></div>
            <div><label className="label">Emergency type</label><select className="field" value={form.type} onChange={(e) => update("type", e.target.value)}><option>Flood / water emergency</option><option>Fire</option><option>Medical emergency</option><option>Structural collapse</option><option>Missing person</option><option>Other emergency</option></select></div>
            <div className="sm:col-span-2"><label className="label">Current location</label><div className="relative"><input className="field pr-12" value={form.location} onChange={(e) => update("location", e.target.value)} required /><button type="button" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-blue-600" title="Use mock location"><Crosshair size={19} /></button></div><p className="mt-2 flex items-center gap-1 text-xs text-slate-400"><MapPin size={13} /> Mock location is used in this prototype.</p></div>
            <div><label className="label">People needing help</label><input type="number" min="1" className="field" value={form.people} onChange={(e) => update("people", e.target.value)} required /></div>
            <div><label className="label">Special assistance</label><input className="field" value={form.assistance} onChange={(e) => update("assistance", e.target.value)} placeholder="Mobility, medical, etc." /></div>
            <div className="sm:col-span-2"><label className="label">Describe the emergency</label><textarea className="field min-h-28" value={form.description} onChange={(e) => update("description", e.target.value)} placeholder="What happened? Any immediate hazards?" required /></div>
          </div>
          <button className="btn-danger mt-6 w-full py-4 text-base"><Radio size={20} /> Send emergency SOS</button>
        </form>
      </main>
    </div>
  );
}
