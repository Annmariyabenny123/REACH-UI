import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AlertCircle, ArrowRight, Check, Radio } from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import { PasswordInput } from "../components/ui";

function FormError({ message }: { message: string }) {
  return message ? <p className="mt-2 flex items-center gap-1 text-xs font-medium text-red-600"><AlertCircle size={14} /> {message}</p> : null;
}

export function CoordinatorLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!email.includes("@") || password.length < 6) { setError("Enter a valid email and a password of at least 6 characters."); return; }
    navigate("/coordinator");
  };
  return (
    <AuthLayout title="Coordinator login" subtitle="Access the emergency operations dashboard." sideTitle="Coordinate response. Save lives." sideText="Manage incidents, resources and field teams from one resilient command center.">
      <form onSubmit={submit} className="space-y-5">
        <div><label className="label">Email or username</label><input className="field" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="coordinator@reach.org" required /></div>
        <PasswordInput label="Password" value={password} onChange={setPassword} />
        <FormError message={error} />
        <div className="flex items-center justify-between text-sm"><label className="flex items-center gap-2 text-slate-600"><input type="checkbox" className="h-4 w-4 rounded" /> Remember me</label><button type="button" className="font-semibold text-blue-700">Forgot password?</button></div>
        <button className="btn-primary w-full">Sign in to dashboard <ArrowRight size={17} /></button>
        <p className="text-center text-sm text-slate-500">New coordinator? <Link className="font-semibold text-blue-700" to="/coordinator/register">Create an account</Link></p>
      </form>
    </AuthLayout>
  );
}

export function CoordinatorRegister() {
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: "", email: "", phone: "", org: "", designation: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const update = (key: keyof typeof values, value: string) => setValues({ ...values, [key]: value });
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!values.email.includes("@") || values.password.length < 8) { setError("Use a valid email and a password with at least 8 characters."); return; }
    if (values.password !== values.confirm) { setError("Passwords do not match."); return; }
    navigate("/coordinator/login");
  };
  return (
    <AuthLayout title="Coordinator registration" subtitle="Create a verified operations account." sideTitle="Built for coordinated action." sideText="Access role-based tools for incident response and community safety.">
      <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
        {[
          ["name", "Full name", "Enter full name"], ["email", "Email address", "name@organization.org"], ["phone", "Phone number", "+91 98765 43210"], ["org", "Organization / department", "Emergency Department"], ["designation", "Designation", "Response Coordinator"]
        ].map(([key, label, placeholder]) => (
          <div key={key} className={key === "designation" ? "sm:col-span-2" : ""}><label className="label">{label}</label><input className="field" value={values[key as keyof typeof values]} onChange={(e) => update(key as keyof typeof values, e.target.value)} placeholder={placeholder} required /></div>
        ))}
        <PasswordInput label="Password" value={values.password} onChange={(v) => update("password", v)} />
        <PasswordInput label="Confirm password" value={values.confirm} onChange={(v) => update("confirm", v)} />
        <div className="sm:col-span-2"><FormError message={error} /><button className="btn-primary mt-3 w-full">Create coordinator account <ArrowRight size={17} /></button></div>
        <p className="text-center text-sm text-slate-500 sm:col-span-2">Already registered? <Link className="font-semibold text-blue-700" to="/coordinator/login">Sign in</Link></p>
      </form>
    </AuthLayout>
  );
}

export function VictimLogin() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (phone.replace(/\D/g, "").length < 10 || password.length < 6) { setError("Enter a valid phone number and password."); return; }
    navigate("/victim");
  };
  return (
    <AuthLayout title="Victim login" subtitle="Access your assistance and rescue status." sideTitle="Help is one step away." sideText="Report emergencies, track response progress, and receive clear safety guidance in stressful moments.">
      <form onSubmit={submit} className="space-y-5">
        <div><label className="label">Phone number</label><input className="field" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98765 43210" required /></div>
        <PasswordInput label="Password" value={password} onChange={setPassword} />
        <FormError message={error} />
        <button className="btn-primary w-full">Continue to dashboard <ArrowRight size={17} /></button>
        <Link to="/sos" className="btn-danger w-full"><Radio size={18} /> Send emergency SOS without login</Link>
        <p className="text-center text-sm text-slate-500">Need an account? <Link className="font-semibold text-blue-700" to="/victim/register">Register as victim</Link></p>
      </form>
    </AuthLayout>
  );
}

export function VictimRegister() {
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: "", phone: "", age: "", address: "", family: "", emergency: "", assistance: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const update = (key: keyof typeof values, value: string) => setValues({ ...values, [key]: value });
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (values.phone.replace(/\D/g, "").length < 10) { setError("Enter a valid 10-digit phone number."); return; }
    if (values.password.length < 6 || values.password !== values.confirm) { setError("Use at least 6 characters and ensure passwords match."); return; }
    navigate("/victim/login");
  };
  return (
    <AuthLayout title="Victim registration" subtitle="Create a simple profile for faster assistance." sideTitle="Your safety profile." sideText="Keep essential details ready so responders can understand your needs faster.">
      <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
        {[
          ["name", "Full name", "Your name"], ["phone", "Phone number", "+91 98765 43210"], ["age", "Age", "Age"], ["family", "Family members", "Number of people"], ["emergency", "Emergency contact", "+91 98765 43210"], ["address", "Current address", "House / area / landmark"]
        ].map(([key, label, placeholder]) => (
          <div key={key} className={key === "address" ? "sm:col-span-2" : ""}><label className="label">{label}</label><input className="field" value={values[key as keyof typeof values]} onChange={(e) => update(key as keyof typeof values, e.target.value)} placeholder={placeholder} required={key !== "address"} /></div>
        ))}
        <div className="sm:col-span-2"><label className="label">Special assistance requirements <span className="font-normal text-slate-400">(optional)</span></label><textarea className="field min-h-20" value={values.assistance} onChange={(e) => update("assistance", e.target.value)} placeholder="Mobility, medical, or accessibility needs" /></div>
        <PasswordInput label="Password" value={values.password} onChange={(v) => update("password", v)} />
        <PasswordInput label="Confirm password" value={values.confirm} onChange={(v) => update("confirm", v)} />
        <div className="sm:col-span-2"><FormError message={error} /><button className="btn-primary mt-3 w-full"><Check size={17} /> Create victim account</button></div>
        <p className="text-center text-sm text-slate-500 sm:col-span-2">Already registered? <Link className="font-semibold text-blue-700" to="/victim/login">Sign in</Link></p>
      </form>
    </AuthLayout>
  );
}
