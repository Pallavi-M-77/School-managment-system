import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus, Mail } from "lucide-react";
import StatCard from "@/components/shared/StatCard";
import { Users, BookOpen, Award } from "lucide-react";

const teachers = [
  { id: "TCH001", name: "Mr. James Wilson", subject: "Mathematics", classes: "10A, 9B", students: 67, experience: "12 yrs", status: "active" },
  { id: "TCH002", name: "Ms. Sarah Parker", subject: "Science", classes: "10A, 10B", students: 70, experience: "8 yrs", status: "active" },
  { id: "TCH003", name: "Mrs. Emily Davis", subject: "English", classes: "9A, 9B", students: 64, experience: "15 yrs", status: "active" },
  { id: "TCH004", name: "Mr. Robert Brown", subject: "History", classes: "10A, 10B, 9A", students: 102, experience: "10 yrs", status: "active" },
  { id: "TCH005", name: "Dr. Lisa Chen", subject: "Physics", classes: "10A, 10B", students: 70, experience: "6 yrs", status: "active" },
  { id: "TCH006", name: "Mr. Alan Thompson", subject: "Computer Science", classes: "9A, 9B, 10A", students: 99, experience: "5 yrs", status: "leave" },
  { id: "TCH007", name: "Mrs. Diana Moore", subject: "Biology", classes: "10B, 9A", students: 65, experience: "9 yrs", status: "active" },
];

const TeachersPage = () => (
  <DashboardLayout>
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Teachers Management</h1>
          <p className="text-muted-foreground">Manage teaching staff</p>
        </div>
        <Button className="gap-2"><Plus className="w-4 h-4" /> Add Teacher</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard title="Total Teachers" value="86" icon={Users} colorClass="bg-primary" />
        <StatCard title="Subjects Covered" value="24" icon={BookOpen} colorClass="bg-secondary" />
        <StatCard title="Avg Experience" value="9.2 yrs" icon={Award} colorClass="bg-info" />
      </div>

      <Card className="glass-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="font-display text-lg">All Teachers</CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search teachers..." className="pl-10 bg-muted/50 border-0" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Classes</TableHead>
                <TableHead>Students</TableHead>
                <TableHead>Experience</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {teachers.map(t => (
                <TableRow key={t.id}>
                  <TableCell className="font-mono text-xs">{t.id}</TableCell>
                  <TableCell className="font-medium">{t.name}</TableCell>
                  <TableCell>{t.subject}</TableCell>
                  <TableCell><Badge variant="outline">{t.classes}</Badge></TableCell>
                  <TableCell>{t.students}</TableCell>
                  <TableCell>{t.experience}</TableCell>
                  <TableCell>
                    <Badge className={t.status === "active" ? "bg-success text-success-foreground" : "bg-warning text-warning-foreground"}>
                      {t.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon" className="h-8 w-8"><Mail className="w-3.5 h-3.5" /></Button>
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

export default TeachersPage;
