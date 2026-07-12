import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Send } from "lucide-react";
import { useState } from "react";

const conversations = [
  { id: 1, name: "Mr. James Wilson", role: "Teacher", lastMsg: "Please submit the assignment by Friday.", time: "2 hrs ago", unread: 2 },
  { id: 2, name: "Ms. Sarah Parker", role: "Teacher", lastMsg: "Alex did great on the science quiz!", time: "5 hrs ago", unread: 0 },
  { id: 3, name: "Admin Office", role: "Admin", lastMsg: "Fee receipt has been generated.", time: "1 day ago", unread: 1 },
  { id: 4, name: "Mrs. Linda Johnson", role: "Parent", lastMsg: "Thank you for the update.", time: "2 days ago", unread: 0 },
];

const chatMessages = [
  { sender: "Mr. James Wilson", text: "Hello! Just wanted to update you about Alex's progress in Mathematics.", time: "10:30 AM", isMe: false },
  { sender: "You", text: "Thank you! How is he doing?", time: "10:35 AM", isMe: true },
  { sender: "Mr. James Wilson", text: "He scored 92 on the midterm which is excellent. He's showing great improvement.", time: "10:40 AM", isMe: false },
  { sender: "You", text: "That's wonderful to hear! Is there anything we should focus on at home?", time: "10:45 AM", isMe: true },
  { sender: "Mr. James Wilson", text: "Please submit the assignment by Friday. Other than that, he's on track!", time: "11:00 AM", isMe: false },
];

const MessagesPage = ({ title }: { title: string }) => {
  const [selected, setSelected] = useState(0);
  const [newMsg, setNewMsg] = useState("");

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-display font-bold">{title}</h1>
          <p className="text-muted-foreground">Communicate with teachers, parents, and staff</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-220px)]">
          {/* Conversations List */}
          <Card className="glass-card overflow-hidden">
            <CardHeader className="pb-3">
              <Input placeholder="Search conversations..." className="bg-muted/50 border-0" />
            </CardHeader>
            <CardContent className="p-0 overflow-y-auto">
              {conversations.map((c, i) => (
                <button
                  key={c.id}
                  onClick={() => setSelected(i)}
                  className={`w-full flex items-start gap-3 p-4 text-left border-b border-border transition-colors ${
                    selected === i ? "bg-primary/5" : "hover:bg-muted/50"
                  }`}
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary shrink-0">
                    {c.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium truncate">{c.name}</p>
                      <span className="text-xs text-muted-foreground">{c.time}</span>
                    </div>
                    <p className="text-xs text-muted-foreground truncate">{c.lastMsg}</p>
                  </div>
                  {c.unread > 0 && (
                    <Badge className="bg-primary text-primary-foreground text-xs px-1.5 py-0.5 min-w-[20px] text-center">{c.unread}</Badge>
                  )}
                </button>
              ))}
            </CardContent>
          </Card>

          {/* Chat Area */}
          <Card className="lg:col-span-2 glass-card flex flex-col overflow-hidden">
            <CardHeader className="border-b border-border pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                  {conversations[selected].name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                </div>
                <div>
                  <CardTitle className="font-display text-base">{conversations[selected].name}</CardTitle>
                  <p className="text-xs text-muted-foreground">{conversations[selected].role}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.isMe ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[70%] rounded-2xl px-4 py-2.5 ${
                    msg.isMe
                      ? "bg-primary text-primary-foreground rounded-br-md"
                      : "bg-muted rounded-bl-md"
                  }`}>
                    <p className="text-sm">{msg.text}</p>
                    <p className={`text-xs mt-1 ${msg.isMe ? "text-primary-foreground/60" : "text-muted-foreground"}`}>{msg.time}</p>
                  </div>
                </div>
              ))}
            </CardContent>
            <div className="p-4 border-t border-border">
              <div className="flex gap-2">
                <Input
                  value={newMsg}
                  onChange={e => setNewMsg(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1"
                  onKeyDown={e => e.key === "Enter" && setNewMsg("")}
                />
                <Button size="icon" onClick={() => setNewMsg("")}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default MessagesPage;
