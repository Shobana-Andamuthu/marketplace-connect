import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Message sent!", description: "Our team will reach out within 24 hours." });
    setForm({ name: "", email: "", message: "" });
  };
  return (
    <div className="bg-muted/20">
      <section className="gradient-hero text-primary-foreground py-14">
        <div className="container-page">
          <h1 className="text-4xl font-extrabold mb-2">Contact Us</h1>
          <p className="text-white/85">We'd love to hear from you. Our team is here to help.</p>
        </div>
      </section>
      <section className="container-page py-12 grid md:grid-cols-3 gap-8">
        <div className="space-y-6 md:col-span-1">
          {[
            { icon: Phone, t: "Phone", v: "+91 98765 43210" },
            { icon: Mail, t: "Email", v: "support@gomart.in" },
            { icon: MapPin, t: "Office", v: "Sector 62, Noida, UP 201301" },
          ].map((c) => (
            <div key={c.t} className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-md bg-accent-soft text-accent grid place-items-center shrink-0">
                <c.icon className="h-5 w-5" />
              </div>
              <div>
                <div className="font-semibold">{c.t}</div>
                <div className="text-sm text-muted-foreground">{c.v}</div>
              </div>
            </div>
          ))}
        </div>
        <form onSubmit={submit} className="md:col-span-2 bg-card border border-border rounded-xl p-6 shadow-sm space-y-4">
          <h2 className="text-xl font-bold">Send us a message</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="grid gap-2"><Label>Name</Label>
              <Input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="grid gap-2"><Label>Email</Label>
              <Input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
          </div>
          <div className="grid gap-2"><Label>Message</Label>
            <Textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
          </div>
          <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">Send Message</Button>
        </form>
      </section>
    </div>
  );
};

export default Contact;
