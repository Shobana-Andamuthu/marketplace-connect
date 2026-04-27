import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { LeadService } from "@/services/api";
import type { Product } from "@/data/mockData";
import { useAuth } from "@/context/AuthContext";
import { useNotifications } from "@/context/NotificationContext";

export const LeadModal = ({ product, open, onClose }: { product: Product | null; open: boolean; onClose: () => void }) => {
  const { user } = useAuth();
  const { push } = useNotifications();
  const [qty, setQty] = useState(product?.moq || 1);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!product) return null;

  const submit = async () => {
    setSubmitting(true);
    try {
      await LeadService.create({
        productId: product.id, qty, message,
        buyerName: user?.name || "Guest", buyerCompany: user?.company || "—",
      });
      push({ title: "Inquiry sent", message: `Your inquiry for ${product.name} was sent.`, kind: "lead" });
      toast({ title: "Inquiry sent ✓", description: "The seller will get back to you within 24 hours." });
      onClose();
      setMessage("");
    } catch {
      toast({ title: "Could not send inquiry", description: "Please try again.", variant: "destructive" });
    } finally { setSubmitting(false); }
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Get Best Price</DialogTitle>
          <DialogDescription className="line-clamp-2">{product.name}</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-2">
          <div className="grid gap-2">
            <Label>Quantity ({product.unit})</Label>
            <Input type="number" min={product.moq} value={qty} onChange={(e) => setQty(Number(e.target.value))} />
            <span className="text-xs text-muted-foreground">MOQ: {product.moq} {product.unit}</span>
          </div>
          <div className="grid gap-2">
            <Label>Message to seller</Label>
            <Textarea
              rows={4}
              placeholder="Specify delivery location, customisation, certifications…"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button onClick={submit} disabled={submitting} className="bg-accent text-accent-foreground hover:bg-accent/90">
            {submitting ? "Sending…" : "Send Inquiry"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
