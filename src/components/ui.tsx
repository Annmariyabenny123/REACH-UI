import { ReactNode, useState } from "react";
import { AlertTriangle, CheckCircle2, Eye, EyeOff, X } from "lucide-react";

export function Logo({ compact = false, inverse = false }: { compact?: boolean; inverse?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-red-500 text-white shadow-glow">
        <span className="text-xl font-black">R</span>
        <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-white bg-green-400" />
      </div>
      {!compact && (
        <div>
          <p className={`text-xl font-black tracking-tight ${inverse ? "text-white" : "text-navy-900"}`}>REACH</p>
          <p className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${inverse ? "text-slate-300" : "text-slate-500"}`}>Emergency Hub</p>
        </div>
      )}
    </div>
  );
}

export function PageHeader({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-black tracking-tight text-navy-900 md:text-3xl">{title}</h1>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>
      {action}
    </div>
  );
}

export function StatCard({ label, value, icon, tone, detail }: { label: string; value: string; icon: ReactNode; tone: string; detail: string }) {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-2 text-3xl font-black text-navy-900">{value}</p>
        </div>
        <div className={`grid h-11 w-11 place-items-center rounded-xl ${tone}`}>{icon}</div>
      </div>
      <p className="mt-3 text-xs font-medium text-slate-500">{detail}</p>
    </div>
  );
}

export function PasswordInput({ label, value, onChange, placeholder = "Enter password" }: { label: string; value: string; onChange: (value: string) => void; placeholder?: string }) {
  const [visible, setVisible] = useState(false);
  return (
    <div>
      <label className="label">{label}</label>
      <div className="relative">
        <input className="field pr-12" type={visible ? "text" : "password"} value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} required />
        <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-400 hover:bg-slate-100" onClick={() => setVisible(!visible)} aria-label={visible ? "Hide password" : "Show password"}>
          {visible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>
  );
}

export function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-navy-950/70 p-4 backdrop-blur-sm" onMouseDown={onClose}>
      <div className="card max-h-[90vh] w-full max-w-lg overflow-auto p-6" onMouseDown={(event) => event.stopPropagation()}>
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-navy-900">{title}</h2>
          <button className="rounded-lg p-2 text-slate-400 hover:bg-slate-100" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
}

export function Toast({ message, kind = "success", onClose }: { message: string; kind?: "success" | "alert"; onClose: () => void }) {
  return (
    <div className="fixed bottom-5 right-5 z-[60] flex max-w-sm items-center gap-3 rounded-xl bg-navy-900 px-4 py-3 text-sm font-medium text-white shadow-2xl">
      {kind === "success" ? <CheckCircle2 className="text-green-400" size={20} /> : <AlertTriangle className="text-orange-400" size={20} />}
      <span className="flex-1">{message}</span>
      <button onClick={onClose}><X size={17} /></button>
    </div>
  );
}
