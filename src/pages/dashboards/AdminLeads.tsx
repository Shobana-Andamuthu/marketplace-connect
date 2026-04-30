import { useEffect, useState } from "react";
import { LeadService } from "@/services/api";
import type { Lead } from "@/data/mockData";
import { Loader } from "@/components/Loader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Eye, Download } from "lucide-react";

export default function AdminLeads() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    LeadService.list().then(setLeads).finally(() => setLoading(false));
  }, []);

  const filtered = leads.filter((l) => l.buyerName.toLowerCase().includes(q.toLowerCase()) || l.buyerCompany?.toLowerCase().includes(q.toLowerCase()));

  if (loading) return <Loader />;

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Platform Inquiries</h1>
          <p className="text-muted-foreground text-sm">Monitor buyer leads flowing through the marketplace.</p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search leads..." className="pl-9 bg-card" />
          </div>
          <Button variant="outline" size="icon"><Download className="h-4 w-4" /></Button>
        </div>
      </div>

      <div className="bg-card border border-border/50 rounded-xl overflow-x-auto shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground border-b border-border/50">
            <tr>
              <th className="text-left p-4 font-medium">Lead ID</th>
              <th className="text-left p-4 font-medium">Buyer</th>
              <th className="text-left p-4 font-medium">Target Product</th>
              <th className="text-left p-4 font-medium">Date</th>
              <th className="text-center p-4 font-medium">Status</th>
              <th className="text-right p-4 font-medium">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {filtered.map((l) => (
              <tr key={l.id} className="hover:bg-muted/20 transition-colors">
                <td className="p-4 font-mono text-xs text-muted-foreground">{l.id.toUpperCase()}</td>
                <td className="p-4">
                  <p className="font-semibold">{l.buyerName}</p>
                  <p className="text-xs text-muted-foreground">{l.buyerCompany || "Individual"}</p>
                </td>
                <td className="p-4">
                  <p className="text-sm">Product ID: <span className="font-mono text-xs">{l.productId}</span></p>
                  <p className="text-xs text-muted-foreground">Qty: {l.qty}</p>
                </td>
                <td className="p-4 text-muted-foreground text-xs">{new Date(l.createdAt).toLocaleDateString()}</td>
                <td className="p-4 text-center">
                  <Badge variant={l.status === 'new' ? 'default' : l.status === 'responded' ? 'outline' : 'secondary'} className="capitalize">{l.status}</Badge>
                </td>
                <td className="p-4 text-right">
                  <Button size="icon" variant="ghost" className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"><Eye className="h-4 w-4" /></Button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center p-8 text-muted-foreground">No leads found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
