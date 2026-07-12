import DashboardLayout from "@/components/layout/DashboardLayout";
import StatCard from "@/components/shared/StatCard";
import { BookOpen, Users, ClipboardList, UserCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const myClasses = [
  { name: "Mathematics", grade: "Grade 10A", students: 35, nextClass: "9:00 AM" },
  { name: "Mathematics", grade: "Grade 9B", students: 32, nextClass: "11:00 AM" },
  { name: "Physics", grade: "Grade 10A", students: 35, nextClass: "2:00 PM" },
];

const pendingTasks = [
  { task: "Submit Grade 10A midterm marks", due: "Today", priority: "high" },
  { task: "Review Grade 9B assignments", due: "Tomorrow", priority: "medium" },
  { task: "Parent-teacher meeting prep", due: "Mar 25", priority: "low" },
];

const TeacherDashboard = () => (
  <DashboardLayout>
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold">Teacher Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, Mr. Wilson</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="My Classes" value="6" icon={BookOpen} colorClass="bg-primary" />
        <StatCard title="Total Students" value="198" icon={Users} colorClass="bg-secondary" />
        <StatCard title="Pending Marks" value="2" icon={ClipboardList} subtitle="Due this week" colorClass="bg-warning" />
        <StatCard title="Avg Attendance" value="92%" icon={UserCheck} trend={{ value: "3% up", positive: true }} colorClass="bg-success" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="font-display text-lg">Today's Schedule</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Subject</TableHead>
                  <TableHead>Class</TableHead>
                  <TableHead>Students</TableHead>
                  <TableHead>Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {myClasses.map((c, i) => (
                  <TableRow key={i}>
                    <TableCell className="font-medium">{c.name}</TableCell>
                    <TableCell>{c.grade}</TableCell>
                    <TableCell>{c.students}</TableCell>
                    <TableCell><Badge variant="outline">{c.nextClass}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="font-display text-lg">Pending Tasks</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {pendingTasks.map((t, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                <div>
                  <p className="text-sm font-medium">{t.task}</p>
                  <p className="text-xs text-muted-foreground">Due: {t.due}</p>
                </div>
                <Badge className={
                  t.priority === "high" ? "bg-destructive text-destructive-foreground" :
                  t.priority === "medium" ? "bg-warning text-warning-foreground" :
                  "bg-muted text-muted-foreground"
                }>
                  {t.priority}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  </DashboardLayout>
);

export default TeacherDashboard;
