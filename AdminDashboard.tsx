import DashboardLayout from "@/components/layout/DashboardLayout";
import StatCard from "@/components/shared/StatCard";
import { Users, GraduationCap, BookOpen, UserCheck, TrendingUp, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const recentActivity = [
  { text: "New student enrollment: Maria Garcia (Grade 10)", time: "2 min ago", type: "info" },
  { text: "Mr. Wilson submitted Grade 8 Math results", time: "15 min ago", type: "success" },
  { text: "Parent meeting scheduled for March 25", time: "1 hr ago", type: "warning" },
  { text: "Annual exam schedule published", time: "3 hrs ago", type: "info" },
];

const AdminDashboard = () => (
  <DashboardLayout>
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground">Overview of school operations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Students" value="1,247" icon={GraduationCap} trend={{ value: "12% from last year", positive: true }} colorClass="bg-primary" />
        <StatCard title="Total Teachers" value="86" icon={Users} trend={{ value: "3 new this term", positive: true }} colorClass="bg-secondary" />
        <StatCard title="Active Classes" value="42" icon={BookOpen} subtitle="Across all grades" colorClass="bg-info" />
        <StatCard title="Attendance Today" value="94.2%" icon={UserCheck} trend={{ value: "1.5% vs yesterday", positive: true }} colorClass="bg-success" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Performance Overview */}
        <Card className="lg:col-span-2 glass-card">
          <CardHeader>
            <CardTitle className="font-display text-lg">Grade Performance Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { grade: "Grade 10", avg: 82, students: 180 },
              { grade: "Grade 9", avg: 78, students: 195 },
              { grade: "Grade 8", avg: 85, students: 172 },
              { grade: "Grade 7", avg: 76, students: 168 },
              { grade: "Grade 6", avg: 88, students: 155 },
            ].map(g => (
              <div key={g.grade} className="flex items-center gap-4">
                <span className="text-sm font-medium w-20">{g.grade}</span>
                <Progress value={g.avg} className="flex-1 h-2.5" />
                <span className="text-sm font-semibold w-12 text-right">{g.avg}%</span>
                <span className="text-xs text-muted-foreground w-20 text-right">{g.students} students</span>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="font-display text-lg">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentActivity.map((a, i) => (
              <div key={i} className="flex gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors">
                <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${
                  a.type === "success" ? "bg-success" : a.type === "warning" ? "bg-warning" : "bg-info"
                }`} />
                <div>
                  <p className="text-sm">{a.text}</p>
                  <p className="text-xs text-muted-foreground">{a.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="font-display text-lg flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-success" /> Top Performing Subjects
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {["Mathematics - 89%", "Science - 87%", "English - 85%", "History - 83%"].map((s, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <span className="text-sm">{s.split(" - ")[0]}</span>
                <span className="text-sm font-semibold text-success">{s.split(" - ")[1]}</span>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="font-display text-lg flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-warning" /> Attention Needed
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              "15 students below 50% average",
              "3 teachers absent today",
              "Fee collection pending: 23 students",
              "Lab equipment maintenance due",
            ].map((s, i) => (
              <div key={i} className="flex items-center gap-2 py-2 border-b border-border last:border-0">
                <div className="w-1.5 h-1.5 rounded-full bg-warning" />
                <span className="text-sm">{s}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  </DashboardLayout>
);

export default AdminDashboard;
