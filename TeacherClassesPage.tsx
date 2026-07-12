import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Users, BookOpen } from "lucide-react";

const myClasses = [
  { name: "Grade 10A - Mathematics", students: 35, schedule: "Mon, Wed, Fri - 9:00 AM", avgScore: 85, room: "201" },
  { name: "Grade 9B - Mathematics", students: 32, schedule: "Mon, Wed, Fri - 11:00 AM", avgScore: 78, room: "301" },
  { name: "Grade 10A - Physics", students: 35, schedule: "Tue, Thu - 2:00 PM", avgScore: 82, room: "Lab 1" },
  { name: "Grade 9A - Mathematics", students: 36, schedule: "Tue, Thu - 9:00 AM", avgScore: 80, room: "302" },
  { name: "Grade 10B - Mathematics", students: 33, schedule: "Tue, Thu - 11:00 AM", avgScore: 76, room: "202" },
  { name: "Grade 8A - Mathematics", students: 34, schedule: "Mon, Wed - 2:00 PM", avgScore: 88, room: "401" },
];

const classStudents = [
  { name: "Sarah Chen", attendance: "98%", lastScore: 98, grade: "A+" },
  { name: "James Park", attendance: "94%", lastScore: 95, grade: "A+" },
  { name: "Alex Johnson", attendance: "96%", lastScore: 92, grade: "A" },
  { name: "Maria Garcia", attendance: "92%", lastScore: 88, grade: "A" },
  { name: "David Kim", attendance: "88%", lastScore: 85, grade: "A" },
  { name: "Emily Brown", attendance: "95%", lastScore: 80, grade: "B+" },
];

const TeacherClassesPage = () => (
  <DashboardLayout>
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold">My Classes</h1>
        <p className="text-muted-foreground">View and manage your assigned classes</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {myClasses.map((c, i) => (
          <Card key={i} className="glass-card hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-primary-foreground" />
                </div>
                <Badge variant="outline">Room {c.room}</Badge>
              </div>
              <h3 className="font-display font-semibold text-sm mb-1">{c.name}</h3>
              <p className="text-xs text-muted-foreground mb-3">{c.schedule}</p>
              <div className="flex items-center gap-2 text-xs mb-2">
                <Users className="w-3.5 h-3.5" />
                <span>{c.students} students</span>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Class Avg</span>
                  <span className="font-medium">{c.avgScore}%</span>
                </div>
                <Progress value={c.avgScore} className="h-1.5" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="font-display text-lg">Grade 10A - Mathematics — Student List</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>#</TableHead>
                <TableHead>Student</TableHead>
                <TableHead>Attendance</TableHead>
                <TableHead>Last Score</TableHead>
                <TableHead>Grade</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {classStudents.map((s, i) => (
                <TableRow key={i}>
                  <TableCell>{i + 1}</TableCell>
                  <TableCell className="font-medium">{s.name}</TableCell>
                  <TableCell>{s.attendance}</TableCell>
                  <TableCell>{s.lastScore}/100</TableCell>
                  <TableCell>
                    <Badge className={
                      s.grade.startsWith("A") ? "bg-success text-success-foreground" : "bg-info text-info-foreground"
                    }>{s.grade}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  </DashboardLayout>
);

export default TeacherClassesPage;
