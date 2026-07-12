import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const events = [
  { date: "Mar 19", title: "Parent-Teacher Meeting", type: "meeting", time: "10:00 AM - 12:00 PM" },
  { date: "Mar 20", title: "Science Fair", type: "event", time: "9:00 AM - 4:00 PM" },
  { date: "Mar 22", title: "Mid-term Exams Begin", type: "exam", time: "All Day" },
  { date: "Mar 25", title: "Sports Day", type: "event", time: "8:00 AM - 2:00 PM" },
  { date: "Mar 28", title: "Mid-term Exams End", type: "exam", time: "All Day" },
  { date: "Apr 1", title: "Spring Break Begins", type: "holiday", time: "All Day" },
  { date: "Apr 10", title: "Spring Break Ends", type: "holiday", time: "All Day" },
  { date: "Apr 15", title: "Result Day", type: "exam", time: "10:00 AM" },
  { date: "Apr 20", title: "Annual Day Celebration", type: "event", time: "5:00 PM - 9:00 PM" },
];

const typeColor = (type: string) => {
  switch (type) {
    case "exam": return "bg-destructive text-destructive-foreground";
    case "event": return "bg-primary text-primary-foreground";
    case "meeting": return "bg-warning text-warning-foreground";
    case "holiday": return "bg-success text-success-foreground";
    default: return "bg-muted text-muted-foreground";
  }
};

const CalendarPage = ({ title }: { title: string }) => (
  <DashboardLayout>
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold">{title}</h1>
        <p className="text-muted-foreground">Upcoming events and important dates</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Exams", count: events.filter(e => e.type === "exam").length, color: "bg-destructive" },
          { label: "Events", count: events.filter(e => e.type === "event").length, color: "bg-primary" },
          { label: "Meetings", count: events.filter(e => e.type === "meeting").length, color: "bg-warning" },
          { label: "Holidays", count: events.filter(e => e.type === "holiday").length, color: "bg-success" },
        ].map(s => (
          <Card key={s.label} className="glass-card">
            <CardContent className="p-4 flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg ${s.color} flex items-center justify-center text-primary-foreground font-bold`}>{s.count}</div>
              <span className="text-sm font-medium">{s.label}</span>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="font-display text-lg">Upcoming Events</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {events.map((event, i) => (
            <div key={i} className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors border-b border-border last:border-0">
              <div className="w-14 text-center shrink-0">
                <p className="text-sm font-bold text-primary">{event.date.split(" ")[0]}</p>
                <p className="text-lg font-display font-bold">{event.date.split(" ")[1]}</p>
              </div>
              <div className="flex-1">
                <p className="font-medium text-sm">{event.title}</p>
                <p className="text-xs text-muted-foreground">{event.time}</p>
              </div>
              <Badge className={typeColor(event.type)}>{event.type}</Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  </DashboardLayout>
);

export default CalendarPage;
