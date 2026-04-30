import { useEffect, useState } from "react";
import { UserService } from "@/services/api";
import type { User } from "@/data/mockData";
import { Loader } from "@/components/Loader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Trash2, Search, CheckCircle2, XCircle } from "lucide-react";
import { toast } from "@/hooks/use-toast";

export default function AdminUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("all");

  useEffect(() => { 
    UserService.list().then(setUsers).finally(() => setLoading(false)); 
  }, []);

  const remove = async (id: string) => {
    if (!confirm("Are you sure you want to delete this user?")) return;
    await UserService.remove(id);
    setUsers((cur) => cur.filter((u) => u.id !== id));
    toast({ title: "User deleted" });
  };

  const toggleVerify = (id: string) => {
    toast({ title: "Verification status updated" });
    // In a real app, make an API call to update seller/exporter verification status.
  };

  const filtered = users.filter((u) => {
    const matchesQ = u.name.toLowerCase().includes(q.toLowerCase()) || u.email.toLowerCase().includes(q.toLowerCase()) || (u.company || "").toLowerCase().includes(q.toLowerCase());
    const matchesTab = tab === "all" || u.role === tab;
    return matchesQ && matchesTab;
  });

  if (loading) return <Loader />;

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">User Management</h1>
          <p className="text-muted-foreground text-sm">Manage buyers, sellers, exporters, and verification approvals.</p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, email, company..." className="pl-9 bg-card" />
        </div>
      </div>

      <Tabs value={tab} onValueChange={setTab} className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="all">All Users</TabsTrigger>
          <TabsTrigger value="buyer">Buyers</TabsTrigger>
          <TabsTrigger value="seller">Sellers</TabsTrigger>
          <TabsTrigger value="exporter">Exporters</TabsTrigger>
          <TabsTrigger value="admin">Admins</TabsTrigger>
        </TabsList>
        
        <div className="bg-card border border-border/50 rounded-xl overflow-x-auto shadow-sm">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground border-b border-border/50">
              <tr>
                <th className="text-left p-4 font-medium">User Info</th>
                <th className="text-left p-4 font-medium">Role</th>
                <th className="text-left p-4 font-medium">Company</th>
                <th className="text-center p-4 font-medium">Status / Verification</th>
                <th className="text-right p-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {filtered.map((u) => {
                const isSellerOrExport = u.role === 'seller' || u.role === 'exporter';
                // Mock random verification status for demo
                const isVerified = (u.id.charCodeAt(1) % 2) === 0;

                return (
                  <tr key={u.id} className="hover:bg-muted/20 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-primary/10 text-primary grid place-items-center text-sm font-bold">
                          {u.name[0]?.toUpperCase()}
                        </div>
                        <div>
                          <p className="font-semibold">{u.name}</p>
                          <p className="text-xs text-muted-foreground">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge variant="secondary" className={`capitalize ${
                        u.role === 'exporter' ? 'bg-purple-100 text-purple-700 hover:bg-purple-100' :
                        u.role === 'seller' ? 'bg-blue-100 text-blue-700 hover:bg-blue-100' :
                        u.role === 'admin' ? 'bg-red-100 text-red-700 hover:bg-red-100' : ''
                      }`}>
                        {u.role}
                      </Badge>
                    </td>
                    <td className="p-4">
                      {u.company ? <span className="font-medium">{u.company}</span> : <span className="text-muted-foreground text-xs">—</span>}
                    </td>
                    <td className="p-4 text-center">
                      {isSellerOrExport ? (
                        isVerified ? (
                          <div className="flex justify-center items-center gap-1.5 text-success">
                            <CheckCircle2 className="w-4 h-4" /> <span className="text-xs font-semibold uppercase tracking-wide">Verified</span>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center gap-1">
                            <div className="flex justify-center items-center gap-1.5 text-amber-500">
                              <XCircle className="w-4 h-4" /> <span className="text-xs font-semibold uppercase tracking-wide">Pending</span>
                            </div>
                            <Button size="sm" variant="outline" className="h-6 text-[10px] px-2 uppercase font-bold" onClick={() => toggleVerify(u.id)}>
                              Approve
                            </Button>
                          </div>
                        )
                      ) : (
                        <div className="flex justify-center items-center gap-1.5 text-muted-foreground">
                          <CheckCircle2 className="w-4 h-4 opacity-50" /> <span className="text-xs font-medium">Active</span>
                        </div>
                      )}
                    </td>
                    <td className="p-4 text-right">
                      {u.role !== 'admin' && (
                        <Button size="icon" variant="ghost" onClick={() => remove(u.id)} className="text-destructive hover:text-destructive hover:bg-red-50">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center p-8 text-muted-foreground">
                    No users found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Tabs>
    </div>
  );
}
