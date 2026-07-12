import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { BookOpen, User } from "lucide-react";

const subjects = [
  { name: "Mathematics", teacher: "Mr. James Wilson", schedule: "Mon, Wed, Fri - 9:00 AM", progress: 85, grade: "A", room: "201", chapters: "12/15" },
  { name: "Science", teacher: "Ms. Sarah Parker", schedule: "Mon, Wed - 10:00 AM", progress: 78, grade: "A", room: "Lab 1", chapters: "10/14" },
  { name: "English", teacher: "Mrs. Emily Davis", schedule: "Tue, Thu - 9:00 AM", progress: 72, grade: "B+", room: "301", chapters: "8/12" },
  { name: "History", teacher: "Mr. Robert Brown", schedule: "Tue, Thu - 11:00 AM", progress: 90, grade: "A+", room: "302", chapters: "11/12" },
  { name: "Physics", teacher: "Dr. Lisa Chen", schedule: "Mon, Fri - 2:00 PM", progress: 80, grade: "A", room: "Lab 2", chapters: "9/13" },
  { name: "Computer Science", teacher: "Mr. Alan Thompson", schedule: "Wed, Fri - 11:00 AM", progress: 92, grade: "A+", room: "CS Lab", chapters: "10/10" },
  { name: "Biology", teacher: "Mrs. Diana Moore", schedule: "Tue, Thu - 2:00 PM", progress: 75, grade: "B+", room: "Lab 3", chapters: "9/14" },
  { name: "Physical Education", teacher: "Mr. Kevin Scott", schedule: "Wed - 3:00 PM", progress: 100, grade: "A", room: "Ground", chapters: "-" },
];

const SubjectsPage = () => (
  <DashboardLayout>
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold">My Subjects</h1>
        <p className="text-muted-foreground">All your enrolled subjects for this semester</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {subjects.map((s, i) => (
          <Card key={i} className="glass-card hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-primary-foreground" />
                </div>
                <Badge className={
                  s.grade.startsWith("A") ? "bg-success text-success-foreground" : "bg-info text-info-foreground"
                }>{s.grade}</Badge>
              </div>
              <h3 className="font-display font-semibold mb-1">{s.name}</h3>
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                <User className="w-3 h-3" />
                <span>{s.teacher}</span>
              </div>
              <p className="text-xs text-muted-foreground mb-3">{s.schedule}</p>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Syllabus Progress</span>
                  <span className="font-medium">{s.chapters} chapters</span>
                </div>
                <Progress value={s.progress} className="h-1.5" />
              </div>
              <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground">
                <span>Room: {s.room}</span>
                <span>{s.progress}% complete</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </DashboardLayout>
);

export default SubjectsPage;
