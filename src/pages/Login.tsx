import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import {
  Tabs, TabsList, TabsTrigger, TabsContent,
} from "@/components/ui/tabs";

const Login = () => {
  const { login } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const u = await login(email || "buyer@demo.com", pw);
      toast({ title: `Welcome back, ${u.name}!` });
      nav(u.role === "admin" ? "/admin" : u.role === "seller" ? "/seller" : "/buyer");
    } finally { setBusy(false); }
  };

  return (
    <div className="min-h-[80vh] grid place-items-center px-4 py-10 bg-gradient-subtle">
      <div className="w-full max-w-md bg-card border border-border rounded-xl shadow-lg p-7">
        <Link to="/" className="flex items-center gap-2 mb-6">
          <div className="w-9 h-9 rounded-md bg-primary grid place-items-center text-primary-foreground font-extrabold">G</div>
          <span className="font-extrabold text-lg">Go<span className="text-accent">Mart</span></span>
        </Link>
        <h1 className="text-2xl font-bold mb-1">Welcome back</h1>
        <p className="text-sm text-muted-foreground mb-5">Sign in to your account</p>

        <div className="mb-5 bg-muted/50 p-3 rounded-md border text-sm text-muted-foreground">
          <p className="font-medium mb-1 text-foreground">Demo Accounts (any pbw):</p>
          <ul className="list-disc pl-4 space-y-0.5 mt-1 text-xs">
            <li><code>buyer@demo.com</code></li>
            <li><code>seller@demo.com</code></li>
            <li><code>admin@demo.com</code></li>
          </ul>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <div className="grid gap-2">
            <Label>Email</Label>
            <Input type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label>Password</Label>
            <Input type="password" placeholder="••••••••" value={pw} onChange={(e) => setPw(e.target.value)} />
          </div>
          <Button type="submit" disabled={busy} className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
            {busy ? "Signing in…" : "Sign In"}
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
