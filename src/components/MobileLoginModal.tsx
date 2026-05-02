import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Phone, ShieldCheck } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { toast } from "@/hooks/use-toast";

interface Props {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  mode?: "buyer" | "seller";
  onSuccessRedirect?: string;
}

export const MobileLoginModal = ({
  open,
  onClose,
  title = "Sign In to Continue",
  description = "Enter your mobile number to access your GoMart account",
  mode = "buyer",
  onSuccessRedirect,
}: Props) => {
  const { loginWithMobile } = useAuth();
  const nav = useNavigate();
  const [mobile, setMobile] = useState("");
  const [busy, setBusy] = useState(false);

  const reset = () => { setMobile(""); };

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
      const u = await loginWithMobile(mobile, mode);
      toast({ title: `Welcome, ${u.name}!`, description: "You're signed in." });
      onClose();
      reset();
      if (onSuccessRedirect) nav(onSuccessRedirect);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(o) => { if (!o) { onClose(); reset(); } }}>
      <DialogContent className="sm:max-w-md p-0 overflow-hidden">
        <div className="gradient-hero text-primary-foreground p-6">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-9 h-9 rounded-md bg-white/15 backdrop-blur grid place-items-center font-extrabold">G</div>
            <span className="font-extrabold text-lg">Go<span className="text-accent">Mart</span></span>
          </div>
          <DialogHeader className="text-left space-y-1 mt-3">
            <DialogTitle className="text-xl text-white">{title}</DialogTitle>
            <DialogDescription className="text-white/80">{description}</DialogDescription>
          </DialogHeader>
        </div>
        <div className="p-6">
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
                Your number is stored securely on this device only.
              </p>
            </div>
            <Button
              type="submit"
              disabled={busy}
              className="w-full h-12 bg-accent text-accent-foreground hover:bg-accent/90 font-bold text-base"
            >
              {busy ? "Please wait…" : "Continue"}
            </Button>
            <p className="text-xs text-center text-muted-foreground">
              By continuing, you agree to GoMart's Terms &amp; Privacy Policy.
            </p>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};
