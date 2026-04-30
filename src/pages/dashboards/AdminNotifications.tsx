import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Bell, Send, Mail, MessageSquare, Smartphone, Trash2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";

type Broadcast = {
  id: string;
  title: string;
  body: string;
  audience: "all" | "buyers" | "sellers" | "exporters";
  channel: "in-app" | "email" | "sms";
  status: "sent" | "scheduled" | "draft";
  date: string;
};

const initial: Broadcast[] = [
  { id: "n1", title: "New Year Sale Live!", body: "Up to 30% off on bulk orders across categories.", audience: "all", channel: "in-app", status: "sent", date: "2026-12-29" },
  { id: "n2", title: "Verify Your GST Now", body: "Sellers must complete GST verification by Jan 15.", audience: "sellers", channel: "email", status: "sent", date: "2026-12-20" },
  { id: "n3", title: "Welcome to GoMart Export", body: "Reach 100+ countries with verified exporters.", audience: "exporters", channel: "in-app", status: "scheduled", date: "2027-01-05" },
];

export default function AdminNotifications() {
  const [list, setList] = useState<Broadcast[]>(initial);
  const [form, setForm] = useState({ title: "", body: "", audience: "all", channel: "in-app" });
  const [settings, setSettings] = useState({ welcomeEmail: true, leadAlert: true, weeklyDigest: false, smsAlerts: true });

  const send = () => {
    if (!form.title || !form.body) {
      toast({ title: "Title and message are required", variant: "destructive" });
      return;
    }
    const newItem: Broadcast = {
      id: `n${Date.now()}`,
      title: form.title,
      body: form.body,
      audience: form.audience as Broadcast["audience"],
      channel: form.channel as Broadcast["channel"],
      status: "sent",
      date: new Date().toISOString().split("T")[0],
    };
    setList([newItem, ...list]);
    setForm({ title: "", body: "", audience: "all", channel: "in-app" });
    toast({ title: "Notification broadcasted", description: `Sent to ${newItem.audience}` });
  };

  const remove = (id: string) => setList(list.filter((n) => n.id !== id));

  const channelIcon = (c: string) => c === "email" ? Mail : c === "sms" ? Smartphone : MessageSquare;

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white p-6 rounded-xl shadow-lg">
        <h1 className="text-2xl font-bold flex items-center gap-2"><Bell className="w-6 h-6 text-amber-400" /> Notifications Management</h1>
        <p className="opacity-80 text-sm mt-1">Broadcast updates, alerts, and announcements to platform users.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle className="text-lg flex items-center gap-2"><Send className="w-4 h-4" /> Send Broadcast</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Title</Label>
              <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. New Feature Launch" />
            </div>
            <div className="space-y-2">
              <Label>Message</Label>
              <Textarea rows={4} value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} placeholder="Your announcement..." />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Audience</Label>
                <Select value={form.audience} onValueChange={(v) => setForm({ ...form, audience: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Users</SelectItem>
                    <SelectItem value="buyers">Buyers Only</SelectItem>
                    <SelectItem value="sellers">Sellers Only</SelectItem>
                    <SelectItem value="exporters">Exporters Only</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Channel</Label>
                <Select value={form.channel} onValueChange={(v) => setForm({ ...form, channel: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="in-app">In-App</SelectItem>
                    <SelectItem value="email">Email</SelectItem>
                    <SelectItem value="sms">SMS</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button onClick={send} className="bg-blue-600 hover:bg-blue-700 text-white w-full sm:w-auto">
              <Send className="w-4 h-4 mr-2" /> Broadcast Now
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-lg">Auto-Notifications</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {[
              { key: "welcomeEmail", label: "Welcome email on signup" },
              { key: "leadAlert", label: "New lead alerts to sellers" },
              { key: "weeklyDigest", label: "Weekly digest to buyers" },
              { key: "smsAlerts", label: "SMS for urgent inquiries" },
            ].map((opt) => (
              <div key={opt.key} className="flex items-center justify-between gap-4 py-1">
                <Label className="text-sm font-normal">{opt.label}</Label>
                <Switch
                  checked={settings[opt.key as keyof typeof settings]}
                  onCheckedChange={(c) => setSettings({ ...settings, [opt.key]: c })}
                />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle className="text-lg">Recent Broadcasts</CardTitle></CardHeader>
        <CardContent className="p-0">
          <div className="divide-y">
            {list.map((n) => {
              const Icon = channelIcon(n.channel);
              return (
                <div key={n.id} className="p-4 hover:bg-muted/20 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 grid place-items-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold">{n.title}</span>
                      <Badge variant="outline" className="text-xs capitalize">{n.audience}</Badge>
                      <Badge variant="outline" className={`text-xs capitalize ${
                        n.status === "sent" ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                        n.status === "scheduled" ? "bg-amber-50 text-amber-700 border-amber-200" :
                        "bg-slate-50 text-slate-600 border-slate-200"
                      }`}>{n.status}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1 truncate">{n.body}</p>
                    <p className="text-xs text-muted-foreground mt-1">{n.date} • {n.channel.toUpperCase()}</p>
                  </div>
                  <Button size="icon" variant="ghost" onClick={() => remove(n.id)} className="text-destructive hover:bg-red-50 shrink-0"><Trash2 className="w-4 h-4" /></Button>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
