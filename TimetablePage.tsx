import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const periods = [
  { time: "8:00 - 8:45", label: "Period 1" },
  { time: "8:50 - 9:35", label: "Period 2" },
  { time: "9:40 - 10:25", label: "Period 3" },
  { time: "10:25 - 10:45", label: "Break" },
  { time: "10:45 - 11:30", label: "Period 4" },
  { time: "11:35 - 12:20", label: "Period 5" },
  { time: "12:20 - 1:00", label: "Lunch" },
  { time: "1:00 - 1:45", label: "Period 6" },
  { time: "1:50 - 2:35", label: "Period 7" },
  { time: "2:40 - 3:25", label: "Period 8" },
];

type SubjectEntry = { subject: string; teacher: string; room: string } | null;

const timetable: Record<string, (SubjectEntry)[]> = {
  Monday: [
    { subject: "Mathematics", teacher: "Mr. Wilson", room: "201" },
    { subject: "Mathematics", teacher: "Mr. Wilson", room: "201" },
    { subject: "Science", teacher: "Ms. Parker", room: "Lab 1" },
    null,
    { subject: "English", teacher: "Mrs. Davis", room: "301" },
    { subject: "History", teacher: "Mr. Brown", room: "302" },
    null,
    { subject: "Physics", teacher: "Dr. Chen", room: "Lab 2" },
    { subject: "Physics", teacher: "Dr. Chen", room: "Lab 2" },
    { subject: "Computer Sc.", teacher: "Mr. Thompson", room: "CS Lab" },
  ],
  Tuesday: [
    { subject: "English", teacher: "Mrs. Davis", room: "301" },
    { subject: "History", teacher: "Mr. Brown", room: "302" },
    { subject: "Mathematics", teacher: "Mr. Wilson", room: "201" },
    null,
    { subject: "Biology", teacher: "Mrs. Moore", room: "Lab 3" },
    { subject: "Biology", teacher: "Mrs. Moore", room: "Lab 3" },
    null,
    { subject: "Science", teacher: "Ms. Parker", room: "Lab 1" },
    { subject: "Computer Sc.", teacher: "Mr. Thompson", room: "CS Lab" },
    { subject: "P.E.", teacher: "Mr. Scott", room: "Ground" },
  ],
  Wednesday: [
    { subject: "Mathematics", teacher: "Mr. Wilson", room: "201" },
    { subject: "Science", teacher: "Ms. Parker", room: "Lab 1" },
    { subject: "English", teacher: "Mrs. Davis", room: "301" },
    null,
    { subject: "Computer Sc.", teacher: "Mr. Thompson", room: "CS Lab" },
    { subject: "Computer Sc.", teacher: "Mr. Thompson", room: "CS Lab" },
    null,
    { subject: "History", teacher: "Mr. Brown", room: "302" },
    { subject: "Physics", teacher: "Dr. Chen", room: "Lab 2" },
    { subject: "P.E.", teacher: "Mr. Scott", room: "Ground" },
  ],
  Thursday: [
    { subject: "English", teacher: "Mrs. Davis", room: "301" },
    { subject: "Mathematics", teacher: "Mr. Wilson", room: "201" },
    { subject: "Biology", teacher: "Mrs. Moore", room: "Lab 3" },
    null,
    { subject: "History", teacher: "Mr. Brown", room: "302" },
    { subject: "Physics", teacher: "Dr. Chen", room: "Lab 2" },
    null,
    { subject: "Science", teacher: "Ms. Parker", room: "Lab 1" },
    { subject: "Science", teacher: "Ms. Parker", room: "Lab 1" },
    { subject: "Mathematics", teacher: "Mr. Wilson", room: "201" },
  ],
  Friday: [
    { subject: "Mathematics", teacher: "Mr. Wilson", room: "201" },
    { subject: "Mathematics", teacher: "Mr. Wilson", room: "201" },
    { subject: "English", teacher: "Mrs. Davis", room: "301" },
    null,
    { subject: "Computer Sc.", teacher: "Mr. Thompson", room: "CS Lab" },
    { subject: "Biology", teacher: "Mrs. Moore", room: "Lab 3" },
    null,
    { subject: "Physics", teacher: "Dr. Chen", room: "Lab 2" },
    { subject: "History", teacher: "Mr. Brown", room: "302" },
    { subject: "Library", teacher: "Ms. Adams", room: "Library" },
  ],
};

const subjectColor = (subject: string) => {
  const colors: Record<string, string> = {
    "Mathematics": "bg-primary/10 text-primary border-primary/20",
    "Science": "bg-success/10 text-success border-success/20",
    "English": "bg-info/10 text-info border-info/20",
    "History": "bg-warning/10 text-warning border-warning/20",
    "Physics": "bg-secondary/10 text-secondary border-secondary/20",
    "Computer Sc.": "bg-destructive/10 text-destructive border-destructive/20",
    "Biology": "bg-success/10 text-success border-success/20",
    "P.E.": "bg-accent/10 text-accent border-accent/20",
    "Library": "bg-muted text-muted-foreground border-muted",
  };
  return colors[subject] || "bg-muted text-muted-foreground border-muted";
};

const TimetablePage = () => (
  <DashboardLayout>
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold">Timetable</h1>
        <p className="text-muted-foreground">Your weekly class schedule</p>
      </div>

      <Card className="glass-card overflow-hidden">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="p-3 text-left text-xs font-semibold text-muted-foreground w-28">Time</th>
                  {days.map(d => (
                    <th key={d} className="p-3 text-center text-xs font-semibold text-muted-foreground">{d}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {periods.map((period, pi) => {
                  const isBreak = period.label === "Break" || period.label === "Lunch";
                  return (
                    <tr key={pi} className={`border-b border-border ${isBreak ? "bg-muted/30" : ""}`}>
                      <td className="p-3">
                        <p className="text-xs font-medium">{period.label}</p>
                        <p className="text-xs text-muted-foreground">{period.time}</p>
                      </td>
                      {days.map(day => {
                        const entry = timetable[day]?.[pi];
                        if (isBreak) {
                          return (
                            <td key={day} className="p-2 text-center">
                              <span className="text-xs text-muted-foreground">{period.label}</span>
                            </td>
                          );
                        }
                        return (
                          <td key={day} className="p-2">
                            {entry ? (
                              <div className={`rounded-lg border p-2 text-center ${subjectColor(entry.subject)}`}>
                                <p className="text-xs font-semibold">{entry.subject}</p>
                                <p className="text-[10px] opacity-70">{entry.teacher}</p>
                                <Badge variant="outline" className="text-[10px] mt-1 px-1 py-0">{entry.room}</Badge>
                              </div>
                            ) : null}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  </DashboardLayout>
);

export default TimetablePage;
