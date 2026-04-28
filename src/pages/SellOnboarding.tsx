import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Phone, ShieldCheck, CheckCircle2, Store, TrendingUp, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { useAuth } from "@/context/AuthContext";
import bannerIndustrial from "@/assets/banner-industrial.jpg";

const SellOnboarding = () => {
  const { register } = useAuth();
  const nav = useNavigate();
  const [step, setStep] = useState(1);
  const [busy, setBusy] = useState(false);
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [biz, setBiz] = useState({ name: "", company: "", city: "", gst: "" });
  const [prod, setProd] = useState({ title: "", category: "", description: "" });

  const submitMobile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      toast({ title: "Invalid mobile", description: "Enter a valid 10-digit Indian mobile.", variant: "destructive" });
      return;
    }
    toast({ title: "OTP sent", description: `Demo OTP: 123456 sent to +91 ${mobile}` });
    setStep(2);
  };
  const verify = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 6) return toast({ title: "Enter 6-digit OTP", variant: "destructive" });
    setStep(3);
  };
  const submitBiz = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(4);
  };
  const finish = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await register({ name: biz.name, email: `${mobile}@gomart.in`, role: "seller", company: biz.company });
      toast({ title: "🎉 Welcome to GoMart!", description: "Your seller account is ready." });
      nav("/seller");
    } finally { setBusy(false); }
  };

  const steps = ["Mobile", "Verify", "Business", "First Product"];

  return (
    <div className="min-h-screen bg-muted/30 grid lg:grid-cols-[1fr_1.1fr]">
      {/* Left panel */}
      <div className="relative hidden lg:flex flex-col justify-between text-primary-foreground p-10 overflow-hidden">
        <div className="absolute inset-0 gradient-hero" />
        <img src={bannerIndustrial} alt="" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-30" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-md bg-accent text-accent-foreground grid place-items-center font-extrabold">G</div>
            <span className="font-extrabold text-2xl">Go<span className="text-accent">Mart</span></span>
          </div>
          <h1 className="text-4xl font-extrabold leading-tight mb-3">
            Sell to 2 Lakh+<br />Verified Buyers
          </h1>
          <p className="text-white/85 text-lg max-w-sm">
            Join 50,000+ manufacturers growing their business on India's trusted B2B marketplace.
          </p>
        </div>
        <div className="relative space-y-4">
          {[
            { icon: Users, t: "Instant Buyer Leads", d: "Get qualified inquiries every day" },
            { icon: Store, t: "Free Business Page", d: "Showcase products to verified buyers" },
            { icon: TrendingUp, t: "Grow 3x Faster", d: "Pan-India reach, zero upfront cost" },
          ].map((b) => (
            <div key={b.t} className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-md bg-white/15 backdrop-blur grid place-items-center shrink-0">
                <b.icon className="h-5 w-5 text-accent" />
              </div>
              <div>
                <div className="font-semibold">{b.t}</div>
                <div className="text-sm text-white/75">{b.d}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right form */}
      <div className="flex flex-col p-6 md:p-10 overflow-y-auto">
        <div className="max-w-md w-full mx-auto flex-1 flex flex-col">
          {/* Stepper */}
          <div className="flex items-center justify-between mb-8">
            {steps.map((s, i) => {
              const n = i + 1;
              const active = step === n;
              const done = step > n;
              return (
                <div key={s} className="flex-1 flex items-center">
                  <div className={`w-8 h-8 rounded-full grid place-items-center text-xs font-bold shrink-0 ${done ? "bg-success text-success-foreground" : active ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"}`}>
                    {done ? <CheckCircle2 className="h-4 w-4" /> : n}
                  </div>
                  {i < steps.length - 1 && <div className={`flex-1 h-0.5 mx-1 ${done ? "bg-success" : "bg-border"}`} />}
                </div>
              );
            })}
          </div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Step {step} of 4</div>
          <h2 className="text-2xl font-bold mb-6">
            {step === 1 && "Enter your mobile number"}
            {step === 2 && "Verify your mobile"}
            {step === 3 && "Tell us about your business"}
            {step === 4 && "Add your first product"}
          </h2>

          {step === 1 && (
            <form onSubmit={submitMobile} className="space-y-4">
              <div className="grid gap-2">
                <Label>Mobile Number</Label>
                <div className="flex items-stretch border border-input rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-ring">
                  <div className="bg-muted px-3 flex items-center gap-1.5 border-r border-input">
                    <Phone className="h-4 w-4 text-primary" /><span className="font-semibold text-sm">+91</span>
                  </div>
                  <Input autoFocus type="tel" maxLength={10} inputMode="numeric" required
                    value={mobile} onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
                    placeholder="10-digit mobile number" className="border-0 h-12 text-base focus-visible:ring-0" />
                </div>
                <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-success" /> We'll send an OTP to verify
                </p>
              </div>
              <Button type="submit" className="w-full h-12 bg-accent text-accent-foreground hover:bg-accent/90 font-bold">
                Start Selling
              </Button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={verify} className="space-y-4">
              <div className="grid gap-2">
                <Label>Enter OTP sent to +91 {mobile}</Label>
                <Input autoFocus maxLength={6} inputMode="numeric" required
                  value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  placeholder="6-digit OTP" className="h-12 text-base text-center tracking-[0.5em] font-bold" />
                <button type="button" onClick={() => setStep(1)} className="text-xs text-primary text-left hover:underline">Change number</button>
              </div>
              <Button type="submit" className="w-full h-12 bg-accent text-accent-foreground hover:bg-accent/90 font-bold">Verify & Continue</Button>
            </form>
          )}

          {step === 3 && (
            <form onSubmit={submitBiz} className="space-y-4">
              <div className="grid gap-2"><Label>Your Full Name</Label>
                <Input required value={biz.name} onChange={(e) => setBiz({ ...biz, name: e.target.value })} className="h-11" />
              </div>
              <div className="grid gap-2"><Label>Company / Business Name</Label>
                <Input required value={biz.company} onChange={(e) => setBiz({ ...biz, company: e.target.value })} className="h-11" />
              </div>
              <div className="grid md:grid-cols-2 gap-3">
                <div className="grid gap-2"><Label>City</Label>
                  <Input required value={biz.city} onChange={(e) => setBiz({ ...biz, city: e.target.value })} className="h-11" placeholder="Mumbai" />
                </div>
                <div className="grid gap-2"><Label>GST (optional)</Label>
                  <Input value={biz.gst} onChange={(e) => setBiz({ ...biz, gst: e.target.value })} className="h-11" placeholder="27AAAAA0000A1Z5" />
                </div>
              </div>
              <Button type="submit" className="w-full h-12 bg-accent text-accent-foreground hover:bg-accent/90 font-bold">Continue</Button>
            </form>
          )}

          {step === 4 && (
            <form onSubmit={finish} className="space-y-4">
              <div className="grid gap-2"><Label>Product / Service Name</Label>
                <Input required value={prod.title} onChange={(e) => setProd({ ...prod, title: e.target.value })} className="h-11" placeholder="e.g. Industrial CNC Lathe Machine" />
              </div>
              <div className="grid gap-2"><Label>Category</Label>
                <Input required value={prod.category} onChange={(e) => setProd({ ...prod, category: e.target.value })} className="h-11" placeholder="Industrial Machinery" />
              </div>
              <div className="grid gap-2"><Label>Short Description</Label>
                <Textarea rows={3} value={prod.description} onChange={(e) => setProd({ ...prod, description: e.target.value })} placeholder="Key features, specifications..." />
              </div>
              <Button type="submit" disabled={busy} className="w-full h-12 bg-accent text-accent-foreground hover:bg-accent/90 font-bold">
                {busy ? "Creating your store…" : "Finish & Go to Dashboard"}
              </Button>
              <button type="button" onClick={finish} className="text-xs text-muted-foreground hover:text-primary w-full text-center">Skip for now — I'll add products later</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default SellOnboarding;
