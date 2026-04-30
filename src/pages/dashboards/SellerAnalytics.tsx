import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, MousePointerClick, TrendingUp, Users } from "lucide-react";

export default function SellerAnalytics() {
  const stats = [
    { title: "Total Store Views", value: "12,450", trend: "+14.5%", icon: Eye, color: "text-blue-500", bg: "bg-blue-500/10" },
    { title: "Product Clicks", value: "3,240", trend: "+8.2%", icon: MousePointerClick, color: "text-amber-500", bg: "bg-amber-500/10" },
    { title: "Conversion Rate", value: "4.8%", trend: "+1.2%", icon: TrendingUp, color: "text-emerald-500", bg: "bg-emerald-500/10" },
    { title: "Unique Leads", value: "142", trend: "+24.0%", icon: Users, color: "text-purple-500", bg: "bg-purple-500/10" },
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div>
        <h1 className="text-2xl font-bold">Analytics & Insights</h1>
        <p className="text-muted-foreground text-sm">Track your product performance and buyer engagement.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <Card key={i} className="border-none shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className={`w-12 h-12 rounded-full grid place-items-center shrink-0 ${s.bg} ${s.color}`}>
                  <s.icon className="w-5 h-5" />
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-700">
                    {s.trend}
                  </span>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-sm font-medium text-muted-foreground">{s.title}</p>
                <h3 className="text-3xl font-extrabold text-foreground mt-1">{s.value}</h3>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mt-8">
        <Card className="lg:col-span-2 border-border/50 shadow-sm">
          <CardHeader className="border-b bg-muted/20">
            <CardTitle className="text-lg">Traffic Overview (Last 30 Days)</CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="flex flex-col justify-end h-64 border-l border-b border-border relative">
              <div className="absolute -left-12 top-0 text-xs text-muted-foreground">500</div>
              <div className="absolute -left-12 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">250</div>
              <div className="absolute -left-12 bottom-0 text-xs text-muted-foreground">0</div>
              
              <div className="flex items-end justify-between w-full h-full px-4 gap-2">
                {[40, 60, 45, 80, 55, 90, 70, 100, 85, 60, 75, 50, 65, 80].map((h, i) => (
                   <div key={i} className="w-full bg-[#FF7A00] rounded-t-sm hover:bg-[#E66A00] transition-colors group relative" style={{ height: `${h}%` }}>
                     <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-popover text-popover-foreground text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity shadow-md">
                       {h * 5}
                     </div>
                   </div>
                ))}
              </div>
            </div>
            <div className="flex justify-between w-full px-4 mt-2 text-xs text-muted-foreground">
              <span>Day 1</span>
              <span>Day 7</span>
              <span>Day 15</span>
              <span>Day 30</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 shadow-sm">
          <CardHeader className="border-b bg-muted/20">
            <CardTitle className="text-lg">Top Performing Products</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border/50">
              {[
                { name: "Industrial CNC Milling Machine", views: 1240, leads: 45 },
                { name: "Hydraulic Power Press 100 Ton", views: 980, leads: 32 },
                { name: "Digital Thermometer Wholesale", views: 850, leads: 28 },
                { name: "Surgical Gloves Latex", views: 720, leads: 15 },
              ].map((p, i) => (
                <div key={i} className="p-4 hover:bg-muted/10 transition-colors">
                  <p className="font-semibold text-sm truncate">{p.name}</p>
                  <div className="flex justify-between items-center mt-2 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {p.views}</span>
                    <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {p.leads} Leads</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
