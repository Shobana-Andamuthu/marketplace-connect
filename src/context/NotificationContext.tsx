import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export type Notification = {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  kind: "lead" | "system" | "message";
};

type Ctx = {
  notifications: Notification[];
  unread: number;
  push: (n: Omit<Notification, "id" | "time" | "read">) => void;
  markAllRead: () => void;
};

const NotificationCtx = createContext<Ctx | undefined>(undefined);

const seed: Notification[] = [
  { id: "n1", title: "New lead received", message: "Arjun Mehta is interested in CNC Milling Machine.", time: "2h ago", read: false, kind: "lead" },
  { id: "n2", title: "Message from buyer", message: "Sneha Iyer sent you a message.", time: "5h ago", read: false, kind: "message" },
  { id: "n3", title: "Profile verified", message: "Your seller profile is now verified ✅", time: "1d ago", read: true, kind: "system" },
];

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
  const [notifications, setNotifications] = useState<Notification[]>(seed);

  const push: Ctx["push"] = (n) =>
    setNotifications((cur) => [{ id: `n${Date.now()}`, time: "just now", read: false, ...n }, ...cur]);

  const markAllRead = () => setNotifications((cur) => cur.map((n) => ({ ...n, read: true })));

  const value = useMemo(
    () => ({ notifications, unread: notifications.filter((n) => !n.read).length, push, markAllRead }),
    [notifications]
  );
  return <NotificationCtx.Provider value={value}>{children}</NotificationCtx.Provider>;
};

export const useNotifications = () => {
  const c = useContext(NotificationCtx);
  if (!c) throw new Error("useNotifications must be inside NotificationProvider");
  return c;
};
