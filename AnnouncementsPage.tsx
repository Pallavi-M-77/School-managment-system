import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Bell, Megaphone, Pin } from "lucide-react";
import { useState } from "react";

const announcements = [
  { id: 1, title: "Annual Day Celebration", content: "The annual day celebration will be held on April 20th. All students and parents are invited to attend. Cultural performances will begin at 5 PM.", date: "Mar 18, 2024", author: "Dr. Sarah Mitchell", target: "All", pinned: true, type: "event" },
  { id: 2, title: "Mid-term Exam Schedule", content: "Mid-term exams will be conducted from March 22-28. Please ensure students prepare well. Timetable has been shared with class teachers.", date: "Mar 15, 2024", author: "Admin Office", target: "All", pinned: true, type: "exam" },
  { id: 3, title: "Fee Payment Reminder", content: "This is a reminder to complete the pending fee payment for Term 1 by March 30th. Late fees will be applicable after the deadline.", date: "Mar 14, 2024", author: "Accounts Dept.", target: "Parents", pinned: false, type: "notice" },
  { id: 4, title: "Sports Day Registration", content: "Registration for Sports Day events is now open. Students can sign up with their PE teachers for various track and field events.", date: "Mar 12, 2024", author: "Sports Dept.", target: "Students", pinned: false, type: "event" },
  { id: 5, title: "New Library Books Available", content: "Over 200 new books have been added to the library. Students can start borrowing from Monday onwards.", date: "Mar 10, 2024", author: "Library", target: "Students", pinned: false, type: "notice" },
];

const typeIcon = (type: string) => {
  switch (type) {
    case "event": return "bg-primary";
    case "exam": return "bg-destructive";
    case "notice": return "bg-info";
    default: return "bg-muted";
  }
};

const AnnouncementsPage = () => {
  const [showForm, setShowForm] = useState(false);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-display font-bold">Announcements</h1>
            <p className="text-muted-foreground">Manage school announcements and notices</p>
          </div>
          <Button className="gap-2" onClick={() => setShowForm(!showForm)}>
            <Plus className="w-4 h-4" /> New Announcement
          </Button>
        </div>

        {showForm && (
          <Card className="glass-card border-primary/30">
            <CardHeader>
              <CardTitle className="font-display text-lg">Create Announcement</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input placeholder="Announcement title..." />
              <Textarea placeholder="Write your announcement..." rows={4} />
              <div className="flex gap-3">
                <Button>Publish</Button>
                <Button variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="space-y-4">
          {announcements.map(a => (
            <Card key={a.id} className="glass-card hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-lg ${typeIcon(a.type)} flex items-center justify-center shrink-0`}>
                    {a.type === "event" ? <Megaphone className="w-5 h-5 text-primary-foreground" /> : <Bell className="w-5 h-5 text-primary-foreground" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-display font-semibold">{a.title}</h3>
                      {a.pinned && <Pin className="w-3.5 h-3.5 text-warning" />}
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{a.content}</p>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span>{a.date}</span>
                      <span>•</span>
                      <span>{a.author}</span>
                      <span>•</span>
                      <Badge variant="outline" className="text-xs">{a.target}</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AnnouncementsPage;
