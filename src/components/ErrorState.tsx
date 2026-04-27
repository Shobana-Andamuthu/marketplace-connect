import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export const ErrorState = ({ message = "Something went wrong.", onRetry }: { message?: string; onRetry?: () => void }) => (
  <div className="flex flex-col items-center justify-center py-14 px-4 text-center">
    <div className="w-14 h-14 rounded-full bg-destructive/10 text-destructive grid place-items-center mb-3">
      <AlertTriangle className="h-6 w-6" />
    </div>
    <h3 className="font-semibold">Oops — {message}</h3>
    {onRetry && <Button variant="outline" onClick={onRetry} className="mt-4">Try again</Button>}
  </div>
);
