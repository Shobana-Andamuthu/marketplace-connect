import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";
import { Package, FileText, Globe, CheckCircle, TrendingUp, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function ExporterOverview() {
  const { user } = useAuth();
  
  const stats = [
    { title: "Total Export Leads", value: "0", icon: FileText, color: "text-blue-500", bg: "bg-blue-500/10" },
    { title: "Active Products", value: "0", icon: Package, color: "text-amber-500", bg: "bg-amber-500/10" },
    { title: "Global Views", value: "0", icon: Globe, color: "text-emerald-500", bg: "bg-emerald-500/10" },
    { title: "Profile Visits", value: "0", icon: Users, color: "text-purple-500", bg: "bg-purple-500/10" },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-[#FF7A00] to-[#FFA03A] p-6 rounded-xl shadow-lg text-white">
        <div>
          <h1 className="text-2xl font-bold">Welcome to IndiaExports, {user?.name.split(" ")[0]}!</h1>
          <p className="opacity-90 mt-1 max-w-2xl">Expand your business globally. Manage your export leads, products, and profile settings all in one place.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" className="font-bold bg-white text-[#FF7A00] hover:bg-white/90" asChild>
            <Link to="/exporter/products">Add Product</Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <Card key={i} className="border-none shadow-md hover:shadow-lg transition-shadow">
            <CardContent className="p-6 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-full grid place-items-center shrink-0 ${s.bg} ${s.color}`}>
                <s.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">{s.title}</p>
                <h3 className="text-2xl font-extrabold text-foreground mt-0.5">{s.value}</h3>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 shadow-sm border-border/50">
          <CardHeader className="border-b border-border/50 bg-muted/20">
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-accent" /> Recent Export Inquiries
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="p-8 text-center">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium text-foreground mb-1">No inquiries yet</h3>
              <p className="text-muted-foreground mt-1 max-w-sm mx-auto text-sm">Add your export products to start receiving inquiries from global buyers.</p>
              <Button className="mt-4 bg-accent hover:bg-accent/90" asChild>
                <Link to="/exporter/products">Add Export Product</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-border/50">
          <CardHeader className="border-b border-border/50 bg-muted/20">
            <CardTitle className="text-lg flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-success" /> Verification Status
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1 text-muted-foreground">
                <span>Profile Completeness</span>
                <span className="font-bold text-foreground">60%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-success h-2 rounded-full" style={{ width: "60%" }}></div>
              </div>
            </div>
            
            <div className="space-y-3 mt-6">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-success shrink-0" />
                <div>
                  <p className="text-sm font-medium">Email Verified</p>
                  <p className="text-xs text-muted-foreground">You can receive notifications.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 opacity-50">
                <CheckCircle className="w-5 h-5 shrink-0" />
                <div>
                  <p className="text-sm font-medium">GST / Exporter Code</p>
                  <p className="text-xs text-muted-foreground cursor-pointer text-primary hover:underline">Verify now</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
