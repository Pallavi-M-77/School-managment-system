import DashboardLayout from "@/components/layout/DashboardLayout";
import StatCard from "@/components/shared/StatCard";
import { Award, BookOpen, UserCheck, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const recentResults = [
  { subject: "Mathematics", type: "Midterm", score: 92, total: 100, grade: "A+" },
  { subject: "Science", type: "Quiz 3", score: 18, total: 20, grade: "A" },
  { subject: "English", type: "Midterm", score: 78, total: 100, grade: "B+" },
  { subject: "History", type: "Assignment", score: 45, total: 50, grade: "A" },
  { subject: "Physics", type: "Lab", score: 28, total: 30, grade: "A" },
];

const subjects = [
  { name: "Mathematics", progress: 85, teacher: "Mr. Wilson" },
  { name: "Science", progress: 78, teacher: "Ms. Parker" },
  { name: "English", progress: 72, teacher: "Mrs. Davis" },
  { name: "History", progress: 90, teacher: "Mr. Brown" },
];

const StudentDashboard = () => (
  <DashboardLayout>
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold">Student Dashboard</h1>
        <p className="text-muted-foreground">Here's how you're doing, Alex</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Overall GPA" value="3.8" icon={Award} trend={{ value: "0.2 up from last term", positive: true }} colorClass="bg-primary" />
        <StatCard title="Subjects" value="8" icon={BookOpen} subtitle="Current semester" colorClass="bg-secondary" />
        <StatCard title="Attendance" value="96%" icon={UserCheck} trend={{ value: "Above class average", positive: true }} colorClass="bg-success" />
        <StatCard title="Class Rank" value="#5" icon={TrendingUp} subtitle="Out of 35 students" colorClass="bg-info" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 glass-card">
          <CardHeader>
            <CardTitle className="font-display text-lg">Recent Results</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Subject</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Score</TableHead>
                  <TableHead>Grade</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentResults.map((r, i) => (
                  <TableRow key={i}>
                    <TableCell className="font-medium">{r.subject}</TableCell>
                    <TableCell><Badge variant="outline">{r.type}</Badge></TableCell>
                    <TableCell>{r.score}/{r.total}</TableCell>
                    <TableCell>
                      <Badge className={
                        r.grade.startsWith("A") ? "bg-success text-success-foreground" :
                        r.grade.startsWith("B") ? "bg-info text-info-foreground" :
                        "bg-warning text-warning-foreground"
                      }>{r.grade}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="font-display text-lg">Subject Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            {subjects.map(s => (
              <div key={s.name} className="space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{s.name}</span>
                  <span className="text-muted-foreground">{s.progress}%</span>
                </div>
                <Progress value={s.progress} className="h-2" />
                <p className="text-xs text-muted-foreground">{s.teacher}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  </DashboardLayout>
);

export default StudentDashboard;
