import DashboardLayout from "@/components/layout/DashboardLayout";
import StatCard from "@/components/shared/StatCard";
import { Award, UserCheck, BookOpen, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const childResults = [
  { subject: "Mathematics", midterm: 92, final: "-", average: 92, grade: "A+" },
  { subject: "Science", midterm: 85, final: "-", average: 85, grade: "A" },
  { subject: "English", midterm: 78, final: "-", average: 78, grade: "B+" },
  { subject: "History", midterm: 90, final: "-", average: 90, grade: "A" },
  { subject: "Physics", midterm: 88, final: "-", average: 88, grade: "A" },
];

const ParentDashboard = () => (
  <DashboardLayout>
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold">Parent Dashboard</h1>
        <p className="text-muted-foreground">Monitoring Alex Johnson's progress</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Child's GPA" value="3.8" icon={Award} trend={{ value: "Improved by 0.2", positive: true }} colorClass="bg-primary" />
        <StatCard title="Attendance" value="96%" icon={UserCheck} trend={{ value: "Excellent", positive: true }} colorClass="bg-success" />
        <StatCard title="Subjects" value="8" icon={BookOpen} subtitle="Currently enrolled" colorClass="bg-secondary" />
        <StatCard title="Class Rank" value="#5 / 35" icon={TrendingUp} colorClass="bg-info" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 glass-card">
          <CardHeader>
            <CardTitle className="font-display text-lg">Academic Results</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Subject</TableHead>
                  <TableHead>Midterm</TableHead>
                  <TableHead>Final</TableHead>
                  <TableHead>Average</TableHead>
                  <TableHead>Grade</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {childResults.map((r, i) => (
                  <TableRow key={i}>
                    <TableCell className="font-medium">{r.subject}</TableCell>
                    <TableCell>{r.midterm}</TableCell>
                    <TableCell>{r.final}</TableCell>
                    <TableCell className="font-semibold">{r.average}</TableCell>
                    <TableCell>
                      <Badge className={
                        r.grade.startsWith("A") ? "bg-success text-success-foreground" :
                        "bg-info text-info-foreground"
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
            <CardTitle className="font-display text-lg">Attendance Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center p-4">
              <div className="w-28 h-28 mx-auto rounded-full border-8 border-success flex items-center justify-center mb-3">
                <span className="text-2xl font-display font-bold">96%</span>
              </div>
              <p className="text-sm text-muted-foreground">Overall Attendance</p>
            </div>
            {[
              { label: "Days Present", value: 72, total: 75 },
              { label: "Days Absent", value: 2, total: 75 },
              { label: "Late Arrivals", value: 1, total: 75 },
            ].map(a => (
              <div key={a.label} className="flex justify-between items-center py-2 border-b border-border last:border-0">
                <span className="text-sm">{a.label}</span>
                <span className="text-sm font-semibold">{a.value} / {a.total}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  </DashboardLayout>
);

export default ParentDashboard;
