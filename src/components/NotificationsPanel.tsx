import { Bell, X, FileText, MessageSquare, CheckCircle2 } from "lucide-react";
import { useNotifications } from "@/context/NotificationContext";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const iconMap = { lead: FileText, message: MessageSquare, system: CheckCircle2 };

export const NotificationsPanel = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const { notifications, markAllRead } = useNotifications();
  if (!open) return null;
  return (
    <>
      <div className="fixed inset-0 bg-black/30 z-40 animate-fade-in" onClick={onClose} />
      <aside className="fixed top-0 right-0 h-full w-full sm:w-96 bg-card border-l border-border z-50 shadow-lg animate-slide-in-right flex flex-col">
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center gap-2"><Bell className="h-5 w-5" /><h3 className="font-semibold">Notifications</h3></div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm" onClick={markAllRead}>Mark all read</Button>
            <Button variant="ghost" size="icon" onClick={onClose}><X className="h-4 w-4" /></Button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {notifications.length === 0 ? (
            <div className="p-8 text-center text-sm text-muted-foreground">No notifications yet</div>
          ) : (
            notifications.map((n) => {
              const Icon = iconMap[n.kind];
              return (
                <div key={n.id} className={cn("p-4 border-b border-border flex gap-3 hover:bg-muted/50 transition-colors", !n.read && "bg-accent-soft/40")}>
                  <div className="w-9 h-9 rounded-full bg-primary/10 text-primary grid place-items-center shrink-0">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-medium text-sm">{n.title}</span>
                      <span className="text-xs text-muted-foreground shrink-0">{n.time}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-0.5">{n.message}</p>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </aside>
    </>
  );
};
