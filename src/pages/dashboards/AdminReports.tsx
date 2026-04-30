import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, Download, TrendingUp, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminReports() {
  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">System Reports</h1>
          <p className="text-muted-foreground text-sm">Downloadable reports and marketplace growth charts.</p>
        </div>
        <Button className="bg-[#FF7A00] hover:bg-[#E66A00] text-white">
          <Download className="h-4 w-4 mr-2" /> Export PDF
        </Button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mt-6">
        <Card className="border-border/50 shadow-sm">
          <CardHeader className="bg-muted/20 border-b">
            <CardTitle className="text-lg flex items-center gap-2"><BarChart3 className="w-5 h-5" /> Transaction Volume (Monthly)</CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="flex items-end justify-between w-full h-48 border-b border-border mb-2 pt-4 px-2 gap-4">
              {[30, 45, 60, 40, 80, 100].map((h, i) => (
                 <div key={i} className="w-full bg-blue-500/80 rounded-t-sm hover:bg-blue-600 transition-colors relative group" style={{ height: `${h}%` }}>
                   <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-popover text-popover-foreground text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity shadow-md">
                     {h * 12}
                   </div>
                 </div>
              ))}
            </div>
            <div className="flex justify-between w-full text-xs text-muted-foreground">
              <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 shadow-sm">
          <CardHeader className="bg-muted/20 border-b">
            <CardTitle className="text-lg flex items-center gap-2"><Users className="w-5 h-5" /> User Signups</CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="flex items-end justify-between w-full h-48 border-b border-border mb-2 pt-4 px-2 gap-4">
              {[20, 35, 25, 50, 70, 90].map((h, i) => (
                 <div key={i} className="w-full bg-purple-500/80 rounded-t-sm hover:bg-purple-600 transition-colors relative group" style={{ height: `${h}%` }}>
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-popover text-popover-foreground text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity shadow-md">
                     {h * 5}
                   </div>
                 </div>
              ))}
            </div>
            <div className="flex justify-between w-full text-xs text-muted-foreground">
              <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
        {[
          { label: "Buyer Growth", value: "+24%", trend: "up" },
          { label: "Seller Growth", value: "+12%", trend: "up" },
          { label: "Lead Conversion Rate", value: "8.4%", trend: "up" },
          { label: "Churn Rate", value: "1.2%", trend: "down" },
        ].map((s, i) => (
          <Card key={i} className="border-border/50 bg-muted/10 shadow-sm">
            <CardContent className="p-6 text-center">
              <p className="text-sm font-medium text-muted-foreground">{s.label}</p>
              <h3 className="text-2xl font-bold mt-2">{s.value}</h3>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
