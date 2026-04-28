import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const Register = () => {
  const { register } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", company: "", role: "buyer" as "buyer" | "seller" });
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const u = await register(form);
      toast({ title: `Welcome, ${u.name}!`, description: "Your account is ready." });
      nav(u.role === "seller" ? "/seller" : "/buyer");
    } finally { setBusy(false); }
  };

  return (
    <div className="min-h-[80vh] grid place-items-center px-4 py-10 bg-gradient-subtle">
      <div className="w-full max-w-md bg-card border border-border rounded-xl shadow-lg p-7">
        <Link to="/" className="flex items-center gap-2 mb-6">
          <div className="w-9 h-9 rounded-md bg-primary grid place-items-center text-primary-foreground font-extrabold">G</div>
          <span className="font-extrabold text-lg">Go<span className="text-accent">Mart</span></span>
        </Link>
        <h1 className="text-2xl font-bold mb-1">Create your account</h1>
        <p className="text-sm text-muted-foreground mb-5">Free for buyers and sellers</p>

        <form onSubmit={submit} className="space-y-4">
          <div className="grid gap-2"><Label>I want to</Label>
            <RadioGroup value={form.role} onValueChange={(v) => setForm({ ...form, role: v as any })} className="grid grid-cols-2 gap-2">
              <Label className="flex items-center gap-2 border border-border rounded-md p-3 cursor-pointer hover:border-accent has-[:checked]:border-accent has-[:checked]:bg-accent-soft">
                <RadioGroupItem value="buyer" /> Buy products
              </Label>
              <Label className="flex items-center gap-2 border border-border rounded-md p-3 cursor-pointer hover:border-accent has-[:checked]:border-accent has-[:checked]:bg-accent-soft">
                <RadioGroupItem value="seller" /> Sell products
              </Label>
            </RadioGroup>
          </div>
          <div className="grid gap-2"><Label>Full name</Label>
            <Input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="grid gap-2"><Label>Business email</Label>
            <Input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div className="grid gap-2"><Label>Company name</Label>
            <Input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
          </div>
          <Button type="submit" disabled={busy} className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
            {busy ? "Creating account…" : "Create Account"}
          </Button>
        </form>
        <div className="mt-5 text-sm text-center text-muted-foreground">
          Already a member? <Link to="/login" className="text-primary font-medium hover:underline">Sign in</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
