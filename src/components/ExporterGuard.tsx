import { Link, useNavigate } from "react-router-dom";
import { Lock, ShieldCheck, Mail, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/context/AuthContext";
import { toast } from "@/hooks/use-toast";

/**
 * Guards the public Exporter portal. Only users with role "exporter" or "admin"
 * can view it. Others see a request-access screen.
 */
export const ExporterGuard = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();
  const nav = useNavigate();
  const [company, setCompany] = useState("");
  const [details, setDetails] = useState("");
  const [busy, setBusy] = useState(false);

  // Authorized: exporters and admins
  if (user && (user.role === "exporter" || user.role === "admin")) {
    return <>{children}</>;
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setTimeout(() => {
      toast({
        title: "Access request submitted ✓",
        description: "Our team will verify your business and email you within 24-48 hours.",
      });
      setBusy(false);
      setCompany("");
      setDetails("");
    }, 800);
  };

  return (
    <div className="min-h-[80vh] bg-gradient-to-b from-primary/5 to-background py-12">
      <div className="container-page max-w-2xl">
        <div className="bg-card border rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-primary text-primary-foreground p-6 md:p-8 text-center">
            <div className="w-14 h-14 rounded-full bg-white/15 grid place-items-center mx-auto mb-3">
              <Lock className="h-7 w-7" />
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold">Exporter Portal — Restricted</h1>
            <p className="text-sm md:text-base text-primary-foreground/85 mt-2 max-w-md mx-auto">
              GoMart Export is available only to verified exporter accounts and authorized partners.
            </p>
          </div>

          <div className="p-6 md:p-8">
            {!user ? (
              <div className="text-center space-y-4">
                <p className="text-sm text-muted-foreground">
                  Please sign in with an authorized exporter account to continue.
                </p>
                <div className="flex flex-col sm:flex-row gap-2 justify-center">
                  <Button onClick={() => nav("/login")} className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
                    Sign In <ArrowRight className="h-4 w-4 ml-1" />
                  </Button>
                  <Button variant="outline" asChild>
                    <Link to="/">Back to Home</Link>
                  </Button>
                </div>
                <div className="pt-4 border-t text-xs text-muted-foreground">
                  Don't have an exporter account? <Link to="/register" className="text-primary font-semibold hover:underline">Apply to become an exporter</Link>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 border mb-5">
                  <ShieldCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <div className="font-semibold">Your current role: <span className="capitalize text-primary">{user.role}</span></div>
                    <p className="text-muted-foreground text-xs mt-0.5">
                      Only <b>Exporter</b> and <b>Admin</b> roles can access this portal. Submit a request below to apply for exporter access.
                    </p>
                  </div>
                </div>

                <form onSubmit={submit} className="space-y-3.5">
                  <div className="grid gap-1.5">
                    <Label className="text-xs font-semibold">Company / Business Name</Label>
                    <Input required placeholder="e.g. Acme Exports Pvt Ltd" value={company} onChange={(e) => setCompany(e.target.value)} className="h-11" />
                  </div>
                  <div className="grid gap-1.5">
                    <Label className="text-xs font-semibold">Why do you need exporter access?</Label>
                    <Textarea
                      required
                      rows={4}
                      placeholder="Brief description of your export business, products, target markets..."
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      className="resize-none"
                    />
                  </div>
                  <Button type="submit" disabled={busy} className="w-full h-11 bg-primary text-primary-foreground hover:bg-primary/90 font-bold">
                    {busy ? "Submitting..." : (<><Mail className="h-4 w-4 mr-2" /> Request Exporter Access</>)}
                  </Button>
                  <p className="text-[11px] text-center text-muted-foreground">
                    Our team will verify your business and respond within 24-48 hours.
                  </p>
                </form>

                <div className="text-center mt-5 pt-5 border-t">
                  <Button variant="ghost" asChild className="text-sm">
                    <Link to="/">← Back to GoMart</Link>
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
