import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { Send } from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;
  defaultProduct?: string;
}

export const PostRequirementModal = ({ open, onClose, defaultProduct = "" }: Props) => {
  const [product, setProduct] = useState(defaultProduct);
  const [qty, setQty] = useState("");
  const [mobile, setMobile] = useState("");
  const [desc, setDesc] = useState("");
  const [busy, setBusy] = useState(false);

  const reset = () => {
    setProduct(defaultProduct);
    setQty("");
    setMobile("");
    setDesc("");
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mobile.length !== 10) {
      toast({ title: "Invalid Mobile", description: "Please enter a valid 10-digit mobile number", variant: "destructive" });
      return;
    }
    setBusy(true);
    // Simulate API call
    setTimeout(() => {
      toast({ title: "Requirement Submitted", description: "Verified suppliers will contact you shortly!" });
      setBusy(false);
      reset();
      onClose();
    }, 1000);
  };

  return (
    <Dialog open={open} onOpenChange={(o) => { if (!o) { onClose(); reset(); } }}>
      <DialogContent className="sm:max-w-md p-0 overflow-hidden border-t-8 border-t-accent">
        <div className="p-6 bg-gradient-to-b from-accent/5 to-transparent">
          <DialogHeader className="mb-4">
            <DialogTitle className="text-2xl font-bold flex items-center gap-2">
              Tell us what you need
            </DialogTitle>
            <DialogDescription>
              Get quotes from top verified suppliers instantly.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={submit} className="space-y-4">
            <div className="grid gap-2">
              <Label>Product / Service Name</Label>
              <Input 
                autoFocus 
                required 
                placeholder="e.g. Cotton T-Shirts, CNC Machine" 
                value={product} 
                onChange={e => setProduct(e.target.value)} 
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>Quantity</Label>
                <Input 
                  required 
                  placeholder="e.g. 500" 
                  value={qty} 
                  onChange={e => setQty(e.target.value)} 
                />
              </div>
              <div className="grid gap-2">
                <Label>Mobile Number</Label>
                <div className="flex">
                  <div className="bg-muted px-3 flex items-center border border-border border-r-0 rounded-l-md text-sm text-muted-foreground font-semibold">+91</div>
                  <Input 
                    required 
                    maxLength={10}
                    placeholder="10-digit number" 
                    value={mobile} 
                    onChange={e => setMobile(e.target.value.replace(/\D/g, ""))} 
                    className="rounded-l-none"
                  />
                </div>
              </div>
            </div>

            <div className="grid gap-2">
              <Label>Additional Details (Optional)</Label>
              <Textarea 
                placeholder="Describe your requirement in detail for better quotes..." 
                value={desc} 
                onChange={e => setDesc(e.target.value)} 
                className="resize-none h-20"
              />
            </div>

            <Button type="submit" disabled={busy} className="w-full h-12 text-base font-bold bg-accent text-accent-foreground hover:bg-accent/90 mt-2">
              {busy ? "Submitting..." : (
                <>Submit Requirement <Send className="w-4 h-4 ml-2" /></>
              )}
            </Button>
            <p className="text-center text-[10px] text-muted-foreground mt-2">
              By submitting, you agree to our Terms of Use and Privacy Policy.
            </p>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};
