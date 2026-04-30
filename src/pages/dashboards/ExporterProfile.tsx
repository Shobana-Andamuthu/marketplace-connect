import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default function ExporterProfile() {
  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Profile & Verification</h1>
        <p className="text-muted-foreground text-sm">Manage your export company details and trust seals.</p>
      </div>

      <Card className="border-border/50 shadow-sm">
        <CardHeader className="bg-muted/30 border-b">
          <CardTitle>Company Details</CardTitle>
          <CardDescription>Public information that global buyers will see.</CardDescription>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Company Name</Label>
              <Input defaultValue="India Exports Ltd" placeholder="Legal company name" />
            </div>
            <div className="space-y-2">
              <Label>Year Established</Label>
              <Input type="number" defaultValue="2010" placeholder="e.g. 2005" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label>About Company</Label>
              <Textarea placeholder="Describe your manufacturing capacity, export markets, and capabilities." className="h-24" />
            </div>
            <div className="space-y-2">
              <Label>Primary Export Markets</Label>
              <Input placeholder="e.g. USA, UK, UAE" />
            </div>
            <div className="space-y-2">
              <Label>Certifications (comma separated)</Label>
              <Input placeholder="e.g. ISO 9001, CE" />
            </div>
          </div>
          <div className="flex justify-end pt-4">
            <Button className="bg-primary px-8">Save Changes</Button>
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/50 shadow-sm">
        <CardHeader className="bg-muted/30 border-b">
          <CardTitle>Verification Documents</CardTitle>
          <CardDescription>Upload necessary documents to earn the "Verified Exporter" badge.</CardDescription>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
          <div className="flex items-center justify-between p-4 border rounded-md">
            <div>
              <p className="font-semibold text-sm">IEC Code (Import Export Code)</p>
              <p className="text-xs text-muted-foreground">Required for international trade</p>
            </div>
            <Button variant="outline" size="sm">Upload PDF</Button>
          </div>
          <div className="flex items-center justify-between p-4 border rounded-md">
            <div>
              <p className="font-semibold text-sm">GST Certificate</p>
              <p className="text-xs text-muted-foreground">Business registration proof</p>
            </div>
            <Button variant="outline" size="sm">Upload PDF</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
