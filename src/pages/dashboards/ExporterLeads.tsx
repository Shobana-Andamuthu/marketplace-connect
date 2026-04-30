import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MessageSquare, Phone, Eye } from "lucide-react";
import { useState, useEffect } from "react";
import { LeadService } from "@/services/api";
import type { Lead } from "@/data/mockData";
import { useAuth } from "@/context/AuthContext";

export default function ExporterLeads() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const { user } = useAuth();
  
  // Since we rely on mock data, we will just fetch all leads and slice some for the exporter to view.
  useEffect(() => {
    LeadService.list().then(l => setLeads(l.slice(0, 5)));
  }, []);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Lead Management</h1>
          <p className="text-muted-foreground text-sm mt-1">View and reply to inquiries from global buyers.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">Export CSV</Button>
          <Button className="bg-accent hover:bg-accent/90" size="sm">Refresh</Button>
        </div>
      </div>

      <Card className="shadow-md overflow-hidden border-border/50">
        <CardHeader className="bg-muted/30 border-b border-border/50 p-4">
          <CardTitle className="text-base font-semibold">Recent Buy Leads</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/10">
              <TableRow>
                <TableHead>Buyer Details</TableHead>
                <TableHead>Expected Quantity</TableHead>
                <TableHead>Inquiry Message</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leads.map((l) => (
                <TableRow key={l.id} className="cursor-pointer hover:bg-muted/40 transition-colors">
                  <TableCell>
                    <div className="font-semibold text-primary">{l.buyerName}</div>
                    <div className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 inline-block mr-0.5" />
                      {l.buyerCompany || "Individual Buyer"}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="font-medium">{l.qty} Units</div>
                  </TableCell>
                  <TableCell className="max-w-[200px]">
                    <div className="truncate text-sm text-foreground/80" title={l.message}>
                      {l.message}
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-xs">{new Date(l.createdAt).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Badge variant={l.status === 'new' ? 'default' : l.status === 'responded' ? 'outline' : 'secondary'} className="capitalize">
                      {l.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-blue-600 hover:text-blue-700 hover:bg-blue-50"><Phone className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-green-600 hover:text-green-700 hover:bg-green-50"><MessageSquare className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground"><Eye className="h-4 w-4" /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {leads.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                    No leads found. Keep enriching your catalog!
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
