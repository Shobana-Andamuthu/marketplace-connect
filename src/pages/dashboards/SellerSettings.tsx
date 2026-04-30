import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Crown, Store, User } from "lucide-react";

export default function SellerSettings() {
  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-in pb-12">
      <div>
        <h1 className="text-2xl font-bold">Profile & Account Settings</h1>
        <p className="text-muted-foreground text-sm">Manage your seller profile, business details, and active subscriptions.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Profile Details */}
          <Card className="border-border/50 shadow-sm">
            <CardHeader className="bg-muted/20 border-b">
              <CardTitle className="text-lg flex items-center gap-2"><Store className="w-5 h-5" /> Business Profile</CardTitle>
              <CardDescription>Public information displayed on your seller storefront.</CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Company Name</Label>
                  <Input defaultValue="Shakti Industrial Works" />
                </div>
                <div className="space-y-2">
                  <Label>GSTIN</Label>
                  <Input defaultValue="27AADCS1485Q1ZA" disabled className="bg-muted" />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label>About Company</Label>
                  <Textarea className="h-24" defaultValue="Leading manufacturer of industrial CNC machines and precision tools serving 30+ countries." />
                </div>
                <div className="space-y-2">
                  <Label>Primary Contact Person</Label>
                  <Input defaultValue="Rajiv Sharma" />
                </div>
                <div className="space-y-2">
                  <Label>Registered Email</Label>
                  <Input defaultValue="contact@shaktiworks.com" />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label>Business Address</Label>
                  <Textarea className="h-16" defaultValue="Plot No 45, MIDC Industrial Area, Andheri East, Mumbai, Maharashtra 400093" />
                </div>
              </div>
              <div className="flex justify-end pt-2">
                <Button className="bg-[#FF7A00] hover:bg-[#E66A00] text-white">Save Changes</Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
          {/* Subscription details */}
          <Card className="border-border/50 shadow-md bg-gradient-to-br from-slate-900 to-slate-800 text-white border-none overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Crown className="w-24 h-24" />
            </div>
            <CardHeader className="relative z-10 pb-0">
              <CardTitle className="text-lg flex items-center gap-2 text-amber-400">
                <Crown className="w-5 h-5 fill-amber-400" /> Premium Plus Plan
              </CardTitle>
              <CardDescription className="text-slate-300">Active Subscription</CardDescription>
            </CardHeader>
            <CardContent className="p-6 relative z-10 space-y-4">
              <div className="space-y-1">
                <h2 className="text-3xl font-bold">₹14,999<span className="text-sm font-normal text-slate-400">/year</span></h2>
                <p className="text-xs text-slate-300">Renews on Oct 24, 2026</p>
              </div>
              <div className="space-y-2 pt-2 border-t border-slate-700 h-28 overflow-y-auto">
                <div className="flex items-center gap-2 text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Top tier search ranking
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Unlimited product listings
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Verified Trust Seal
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Verified Trust Seal
                </div>
              </div>
              <Button className="w-full bg-white text-slate-900 hover:bg-slate-200 font-bold mt-2">Manage Plan</Button>
            </CardContent>
          </Card>

          <Card className="border-border/50 shadow-sm">
             <CardHeader className="bg-muted/20 border-b pb-4">
              <CardTitle className="text-base flex items-center gap-2"><User className="w-4 h-4" /> Account Manager</CardTitle>
            </CardHeader>
            <CardContent className="p-5">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-muted rounded-full overflow-hidden shrink-0">
                   <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&q=80" alt="Manager" className="w-full h-full object-cover" />
                 </div>
                 <div>
                   <p className="font-semibold text-sm">Prakash R.</p>
                   <p className="text-xs text-muted-foreground">+91 98765 43210</p>
                   <p className="text-xs text-primary hover:underline cursor-pointer mt-0.5">Contact Support</p>
                 </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
