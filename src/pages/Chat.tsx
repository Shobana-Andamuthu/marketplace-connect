import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type Msg = { id: string; from: "me" | "them"; text: string; time: string };
type Thread = { id: string; name: string; lastMsg: string; time: string; avatar: string; messages: Msg[] };

const seedThreads: Thread[] = [
  {
    id: "t1", name: "Shakti Industrial Works", lastMsg: "Sure, I'll send the quotation today.", time: "10:42",
    avatar: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=80&q=70",
    messages: [
      { id: "m1", from: "me", text: "Hi, interested in your CNC milling machine. Can you share the spec sheet?", time: "10:30" },
      { id: "m2", from: "them", text: "Hello! Sure, sharing the brochure now. Are you looking at the VMC-650 model?", time: "10:33" },
      { id: "m3", from: "me", text: "Yes that one. Need 2 units delivered to Pune.", time: "10:38" },
      { id: "m4", from: "them", text: "Sure, I'll send the quotation today.", time: "10:42" },
    ],
  },
  {
    id: "t2", name: "Bharat Electronics Hub", lastMsg: "We can offer 12% bulk discount.", time: "Yesterday",
    avatar: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=80&q=70",
    messages: [
      { id: "m1", from: "them", text: "We can offer 12% bulk discount.", time: "16:20" },
    ],
  },
  {
    id: "t3", name: "Krishna Textiles", lastMsg: "Sample dispatched today via Bluedart.", time: "Mon",
    avatar: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=80&q=70",
    messages: [
      { id: "m1", from: "them", text: "Sample dispatched today via Bluedart.", time: "11:00" },
    ],
  },
];

const Chat = () => {
  const [threads, setThreads] = useState<Thread[]>(seedThreads);
  const [activeId, setActiveId] = useState(seedThreads[0].id);
  const [text, setText] = useState("");
  const scroller = useRef<HTMLDivElement>(null);
  const active = threads.find((t) => t.id === activeId)!;

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [activeId, active.messages.length]);

  const send = () => {
    if (!text.trim()) return;
    const newMsg: Msg = { id: `m${Date.now()}`, from: "me", text, time: "now" };
    setThreads((cur) => cur.map((t) => t.id === activeId ? { ...t, messages: [...t.messages, newMsg], lastMsg: text, time: "now" } : t));
    setText("");
    // simulate reply
    setTimeout(() => {
      setThreads((cur) => cur.map((t) => t.id === activeId
        ? { ...t, messages: [...t.messages, { id: `m${Date.now()}r`, from: "them", text: "Thanks for your message — we'll respond shortly.", time: "now" }] }
        : t));
    }, 1200);
  };

  return (
    <div className="container-page py-6">
      <h1 className="text-2xl font-bold mb-4">Messages</h1>
      <div className="grid md:grid-cols-[300px_1fr] border border-border rounded-lg overflow-hidden bg-card h-[calc(100vh-200px)] min-h-[500px]">
        <div className="border-r border-border overflow-y-auto">
          {threads.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveId(t.id)}
              className={cn("w-full text-left flex gap-3 p-3 hover:bg-muted transition-colors border-b border-border",
                activeId === t.id && "bg-muted")}
            >
              <img src={t.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
              <div className="min-w-0 flex-1">
                <div className="flex justify-between items-baseline">
                  <span className="font-medium text-sm truncate">{t.name}</span>
                  <span className="text-xs text-muted-foreground">{t.time}</span>
                </div>
                <p className="text-xs text-muted-foreground truncate">{t.lastMsg}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="flex flex-col min-w-0">
          <div className="p-3 border-b border-border flex items-center gap-3">
            <img src={active.avatar} alt="" className="w-9 h-9 rounded-full object-cover" />
            <div>
              <div className="font-semibold text-sm">{active.name}</div>
              <div className="text-xs text-success">● Online</div>
            </div>
          </div>
          <div ref={scroller} className="flex-1 overflow-y-auto p-4 space-y-3 bg-muted/20">
            {active.messages.map((m) => (
              <div key={m.id} className={cn("max-w-[75%] px-3 py-2 rounded-lg text-sm shadow-sm",
                m.from === "me" ? "ml-auto bg-primary text-primary-foreground rounded-br-none" : "bg-card border border-border rounded-bl-none")}>
                <div>{m.text}</div>
                <div className={cn("text-[10px] mt-1 opacity-70", m.from === "me" ? "text-primary-foreground/70" : "text-muted-foreground")}>{m.time}</div>
              </div>
            ))}
          </div>
          <div className="p-3 border-t border-border flex gap-2">
            <Input
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Type a message…"
            />
            <Button onClick={send} className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
