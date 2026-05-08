import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { Phone } from "lucide-react";

const Register = () => {
  const { register } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    company: "",
    role: "buyer" as "buyer" | "seller",
  });
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[6-9]\d{9}$/.test(form.mobile)) {
      toast({ title: "Invalid mobile number", description: "Enter a valid 10-digit number.", variant: "destructive" });
      return;
    }
    setBusy(true);
    try {
      const u = await register(form);
      toast({ title: `Welcome, ${u.name}!`, description: "Your account is ready." });
      // Buyers land on home page; sellers go to their dashboard
      nav(u.role === "seller" ? "/seller" : "/");
    } finally {
      setBusy(false);
    }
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
          <div className="grid gap-2">
            <Label>Full name</Label>
            <Input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="grid gap-2">
            <Label>Mobile number</Label>
            <div className="flex items-stretch border border-input rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-ring">
              <div className="bg-muted px-3 flex items-center gap-1.5 border-r border-input">
                <Phone className="h-4 w-4 text-primary" />
                <span className="font-semibold text-sm">+91</span>
              </div>
              <Input
                required
                type="tel"
                maxLength={10}
                inputMode="numeric"
                value={form.mobile}
                onChange={(e) => setForm({ ...form, mobile: e.target.value.replace(/\D/g, "") })}
                placeholder="10-digit mobile number"
                className="border-0 h-11 focus-visible:ring-0"
              />
            </div>
          </div>
          <div className="grid gap-2">
            <Label>Company name (optional)</Label>
            <Input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
          </div>
          <div className="grid gap-2">
            <Label>I am a</Label>
            <div className="grid grid-cols-2 gap-2">
              {(["buyer", "seller"] as const).map((r) => (
                <button
                  type="button"
                  key={r}
                  onClick={() => setForm({ ...form, role: r })}
                  className={`h-10 rounded-md border text-sm font-semibold capitalize transition-colors ${
                    form.role === r
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background hover:bg-muted"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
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
