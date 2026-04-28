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
  const [role, setRole] = useState<"buyer" | "seller" | "admin">("buyer");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const u = await login(email || `${role}@demo.com`, pw, role);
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

        <Tabs value={role} onValueChange={(v) => setRole(v as any)} className="mb-5">
          <TabsList className="grid grid-cols-3 w-full">
            <TabsTrigger value="buyer">Buyer</TabsTrigger>
            <TabsTrigger value="seller">Seller</TabsTrigger>
            <TabsTrigger value="admin">Admin</TabsTrigger>
          </TabsList>
          <TabsContent value={role}>
            <p className="text-xs text-muted-foreground mt-2">
              Demo credentials: <code className="bg-muted px-1 rounded">{role}@demo.com</code> / any password
            </p>
          </TabsContent>
        </Tabs>

        <form onSubmit={submit} className="space-y-4">
          <div className="grid gap-2">
            <Label>Email</Label>
            <Input type="email" placeholder={`${role}@demo.com`} value={email} onChange={(e) => setEmail(e.target.value)} />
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
