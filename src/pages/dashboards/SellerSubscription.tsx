import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Crown, Sparkles, Zap } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const plans = [
  {
    id: "free",
    name: "Starter",
    price: 0,
    icon: Sparkles,
    color: "text-slate-600",
    bg: "bg-slate-50",
    features: ["Up to 10 products", "Basic profile", "5 leads / month", "Email support"],
    current: false,
  },
  {
    id: "pro",
    name: "Professional",
    price: 2999,
    icon: Zap,
    color: "text-blue-600",
    bg: "bg-blue-50",
    features: ["Up to 100 products", "Verified badge", "Unlimited leads", "Priority support", "Featured listings (5)", "Analytics dashboard"],
    current: true,
    popular: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: 9999,
    icon: Crown,
    color: "text-amber-600",
    bg: "bg-amber-50",
    features: ["Unlimited products", "TrustSEAL Verified", "Dedicated account manager", "API access", "Featured listings (25)", "Custom branding", "Priority lead routing"],
    current: false,
  },
];

export default function SellerSubscription() {
  const upgrade = (planName: string) => {
    toast({ title: `Upgrade to ${planName}`, description: "Redirecting to payment gateway..." });
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6 rounded-xl shadow-lg">
        <h1 className="text-2xl font-bold flex items-center gap-2"><Crown className="w-6 h-6" /> Subscription & Plans</h1>
        <p className="opacity-90 text-sm mt-1">Upgrade your plan to unlock more leads, listings, and visibility.</p>
      </div>

      <Card className="border-blue-200 bg-blue-50/50">
        <CardContent className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">Current Plan</p>
            <h2 className="text-2xl font-bold mt-1">Professional</h2>
            <p className="text-sm text-muted-foreground mt-1">Renews on Dec 30, 2026 • ₹2,999/month</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">View Invoice</Button>
            <Button variant="outline" className="text-destructive border-destructive/30 hover:bg-destructive/5">Cancel Plan</Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <Card key={plan.id} className={`relative border-2 ${plan.popular ? "border-blue-500 shadow-lg" : "border-border/50"}`}>
            {plan.popular && (
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 hover:bg-blue-600">Most Popular</Badge>
            )}
            <CardHeader className="pb-4">
              <div className={`w-12 h-12 rounded-lg ${plan.bg} ${plan.color} grid place-items-center mb-3`}>
                <plan.icon className="w-6 h-6" />
              </div>
              <CardTitle className="text-xl">{plan.name}</CardTitle>
              <div className="flex items-baseline gap-1 mt-2">
                <span className="text-3xl font-extrabold">₹{plan.price.toLocaleString("en-IN")}</span>
                <span className="text-sm text-muted-foreground">/month</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Button
                disabled={plan.current}
                onClick={() => upgrade(plan.name)}
                className={`w-full ${plan.current ? "" : plan.popular ? "bg-blue-600 hover:bg-blue-700 text-white" : ""}`}
                variant={plan.current ? "outline" : plan.popular ? "default" : "outline"}
              >
                {plan.current ? "Current Plan" : `Upgrade to ${plan.name}`}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader><CardTitle className="text-lg">Billing History</CardTitle></CardHeader>
        <CardContent className="p-0">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-xs uppercase text-muted-foreground">
              <tr>
                <th className="text-left p-4">Date</th>
                <th className="text-left p-4">Description</th>
                <th className="text-left p-4">Amount</th>
                <th className="text-left p-4">Status</th>
                <th className="text-right p-4">Invoice</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {[
                { date: "Nov 30, 2026", desc: "Professional Plan - Monthly", amount: 2999, status: "Paid" },
                { date: "Oct 30, 2026", desc: "Professional Plan - Monthly", amount: 2999, status: "Paid" },
                { date: "Sep 30, 2026", desc: "Professional Plan - Monthly", amount: 2999, status: "Paid" },
              ].map((b, i) => (
                <tr key={i} className="hover:bg-muted/20">
                  <td className="p-4">{b.date}</td>
                  <td className="p-4">{b.desc}</td>
                  <td className="p-4 font-medium">₹{b.amount.toLocaleString("en-IN")}</td>
                  <td className="p-4"><Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">{b.status}</Badge></td>
                  <td className="p-4 text-right"><Button size="sm" variant="ghost" className="text-blue-600">Download</Button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
