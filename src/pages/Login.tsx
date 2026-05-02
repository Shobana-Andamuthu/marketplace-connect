import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { Phone, ShieldCheck } from "lucide-react";

const Login = () => {
  const { loginWithMobile } = useAuth();
  const nav = useNavigate();
  const [mobile, setMobile] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      toast({
        title: "Invalid mobile number",
        description: "Enter a valid 10-digit Indian mobile number.",
        variant: "destructive",
      });
      return;
    }
    setBusy(true);
    try {
      const u = await loginWithMobile(mobile, "buyer");
      toast({ title: `Welcome, ${u.name}!` });
      // Buyers go to home page, others to their dashboard
      const dest =
        u.role === "seller" ? "/seller" :
        u.role === "admin" ? "/admin" :
        u.role === "exporter" ? "/exporter" :
        "/";
      nav(dest);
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
        <h1 className="text-2xl font-bold mb-1">Sign in to GoMart</h1>
        <p className="text-sm text-muted-foreground mb-5">Use your mobile number to continue</p>

        <form onSubmit={submit} className="space-y-4">
          <div className="grid gap-2">
            <Label>Mobile Number</Label>
            <div className="flex items-stretch border border-input rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-ring">
              <div className="bg-muted px-3 flex items-center gap-1.5 border-r border-input">
                <Phone className="h-4 w-4 text-primary" />
                <span className="font-semibold text-sm">+91</span>
              </div>
              <Input
                autoFocus
                type="tel"
                maxLength={10}
                inputMode="numeric"
                required
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
                placeholder="10-digit mobile number"
                className="border-0 h-12 text-base focus-visible:ring-0"
              />
            </div>
            <p className="text-xs text-muted-foreground flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-success" />
              Stored securely on this device.
            </p>
          </div>
          <Button
            type="submit"
            disabled={busy}
            className="w-full h-12 bg-accent text-accent-foreground hover:bg-accent/90 font-bold text-base"
          >
            {busy ? "Please wait…" : "Continue"}
          </Button>
        </form>
        <div className="mt-5 text-sm text-center text-muted-foreground">
          New to GoMart? <Link to="/register" className="text-primary font-medium hover:underline">Create an account</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
