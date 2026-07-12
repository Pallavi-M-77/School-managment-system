import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download, FileText } from "lucide-react";

const termReports = [
  { term: "Term 1, 2024", status: "current", gpa: "3.8", rank: "5/35", attendance: "96%" },
  { term: "Term 2, 2023", status: "completed", gpa: "3.6", rank: "8/35", attendance: "94%" },
  { term: "Term 1, 2023", status: "completed", gpa: "3.5", rank: "10/34", attendance: "92%" },
];

const subjectBreakdown = [
  { subject: "Mathematics", midterm: 92, final: 88, avg: 90, grade: "A+" },
  { subject: "Science", midterm: 85, final: 82, avg: 84, grade: "A" },
  { subject: "English", midterm: 78, final: 80, avg: 79, grade: "B+" },
  { subject: "History", midterm: 90, final: 92, avg: 91, grade: "A+" },
  { subject: "Physics", midterm: 88, final: 85, avg: 87, grade: "A" },
  { subject: "Computer Science", midterm: 95, final: 93, avg: 94, grade: "A+" },
];

const ReportsPage = ({ role }: { role: "student" | "parent" }) => (
  <DashboardLayout>
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold">{role === "parent" ? "Child's Reports" : "My Reports"}</h1>
        <p className="text-muted-foreground">Comprehensive academic performance reports</p>
      </div>

      {/* Term Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {termReports.map((t, i) => (
          <Card key={i} className={`glass-card ${t.status === "current" ? "ring-2 ring-primary" : ""}`}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display font-semibold text-sm">{t.term}</h3>
                <Badge className={t.status === "current" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}>
                  {t.status === "current" ? "Current" : "Completed"}
                </Badge>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="text-xl font-display font-bold">{t.gpa}</p>
                  <p className="text-xs text-muted-foreground">GPA</p>
                </div>
                <div>
                  <p className="text-xl font-display font-bold">{t.rank}</p>
                  <p className="text-xs text-muted-foreground">Rank</p>
                </div>
                <div>
                  <p className="text-xl font-display font-bold">{t.attendance}</p>
                  <p className="text-xs text-muted-foreground">Attend.</p>
                </div>
              </div>
              {t.status === "completed" && (
                <Button variant="outline" size="sm" className="w-full mt-3 gap-2">
                  <Download className="w-3.5 h-3.5" /> Download Report
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Subject Breakdown */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="font-display text-lg flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" /> Current Term Subject Breakdown
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {subjectBreakdown.map(s => (
            <div key={s.subject} className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/30 transition-colors">
              <div className="w-36 shrink-0">
                <p className="text-sm font-medium">{s.subject}</p>
                <p className="text-xs text-muted-foreground">Grade: {s.grade}</p>
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Average: {s.avg}%</span>
                  <span>Mid: {s.midterm} | Final: {s.final}</span>
                </div>
                <Progress value={s.avg} className="h-2" />
              </div>
              <Badge className={
                s.grade.startsWith("A") ? "bg-success text-success-foreground" :
                "bg-info text-info-foreground"
              }>{s.avg}%</Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  </DashboardLayout>
);

export default ReportsPage;
