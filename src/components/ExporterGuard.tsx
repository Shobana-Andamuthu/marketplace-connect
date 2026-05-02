import { Link, useNavigate } from "react-router-dom";
import { Lock, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { MobileLoginModal } from "@/components/MobileLoginModal";

/**
 * Guards the public Exporter portal. Frontend-only — requires any signed-in user.
 */
export const ExporterGuard = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();
  const nav = useNavigate();
  const [loginOpen, setLoginOpen] = useState(false);

  if (user) return <>{children}</>;

  return (
    <div className="min-h-[80vh] bg-gradient-to-b from-primary/5 to-background py-12">
      <div className="container-page max-w-2xl">
        <div className="bg-card border rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-primary text-primary-foreground p-6 md:p-8 text-center">
            <div className="w-14 h-14 rounded-full bg-white/15 grid place-items-center mx-auto mb-3">
              <Lock className="h-7 w-7" />
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold">Sign in to access GoMart Export</h1>
            <p className="text-sm md:text-base text-primary-foreground/85 mt-2 max-w-md mx-auto">
              The Exporter portal is available to signed-in members only.
            </p>
          </div>

          <div className="p-6 md:p-8 text-center space-y-4">
            <p className="text-sm text-muted-foreground">
              Continue with your mobile number to explore verified exporters and submit requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-2 justify-center">
              <Button
                onClick={() => setLoginOpen(true)}
                className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
              >
                Sign In <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
              <Button variant="outline" onClick={() => nav("/")}>Back to Home</Button>
            </div>
            <div className="pt-4 border-t text-xs text-muted-foreground">
              New to GoMart? <Link to="/register" className="text-primary font-semibold hover:underline">Create an account</Link>
            </div>
          </div>
        </div>
      </div>

      <MobileLoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        title="Sign in to GoMart Export"
        description="Enter your mobile number to continue"
      />
    </div>
  );
};
