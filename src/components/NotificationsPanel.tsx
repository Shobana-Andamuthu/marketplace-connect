import { Bell, X, FileText, MessageSquare, CheckCircle2 } from "lucide-react";
import { useNotifications } from "@/context/NotificationContext";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import React from "react";

const iconMap = { lead: FileText, message: MessageSquare, system: CheckCircle2 };

export const NotificationsPanel = React.forwardRef<HTMLDivElement, { onClose?: () => void }>(({ onClose, ...props }, ref) => {
  const { notifications, markAllRead } = useNotifications();

  return (
    <div ref={ref} className="bg-card w-full rounded-md shadow-lg flex flex-col max-h-[85vh] sm:max-h-[500px]" {...props}>
      <div className="flex items-center justify-between p-3 border-b">
        <div className="flex items-center gap-2">
          <Bell className="h-4 w-4 text-muted-foreground" />
          <h3 className="font-semibold text-sm">Notifications</h3>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="sm" className="h-8 text-xs h-auto px-2 py-1" onClick={markAllRead}>Mark all read</Button>
          {onClose && (
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="p-8 text-center text-sm text-muted-foreground">No notifications yet</div>
        ) : (
          notifications.map((n) => {
            const Icon = iconMap[n.kind];
            return (
              <div key={n.id} className={cn("p-3 border-b border-border flex gap-3 hover:bg-muted/50 transition-colors last:border-b-0", !n.read && "bg-accent-soft/40")}>
                <div className="w-8 h-8 rounded-full bg-primary/10 text-primary grid place-items-center shrink-0 mt-0.5">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-medium text-sm leading-none">{n.title}</span>
                    <span className="text-[10px] text-muted-foreground shrink-0">{n.time}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-snug">{n.message}</p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
});

NotificationsPanel.displayName = "NotificationsPanel";
