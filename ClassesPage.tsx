import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, Users, BookOpen } from "lucide-react";
import StatCard from "@/components/shared/StatCard";

const classes = [
  { name: "Grade 10A", section: "A", classTeacher: "Mr. James Wilson", students: 35, subjects: 8, avgGPA: "3.6", room: "201" },
  { name: "Grade 10B", section: "B", classTeacher: "Ms. Sarah Parker", students: 33, subjects: 8, avgGPA: "3.4", room: "202" },
  { name: "Grade 9A", section: "A", classTeacher: "Mrs. Emily Davis", students: 36, subjects: 8, avgGPA: "3.5", room: "301" },
  { name: "Grade 9B", section: "B", classTeacher: "Mr. Robert Brown", students: 32, subjects: 8, avgGPA: "3.3", room: "302" },
  { name: "Grade 8A", section: "A", classTeacher: "Dr. Lisa Chen", students: 34, subjects: 7, avgGPA: "3.7", room: "401" },
  { name: "Grade 8B", section: "B", classTeacher: "Mrs. Diana Moore", students: 30, subjects: 7, avgGPA: "3.2", room: "402" },
  { name: "Grade 7A", section: "A", classTeacher: "Mr. Alan Thompson", students: 38, subjects: 7, avgGPA: "3.4", room: "501" },
  { name: "Grade 7B", section: "B", classTeacher: "Ms. Rachel Adams", students: 35, subjects: 7, avgGPA: "3.3", room: "502" },
];

const ClassesPage = () => (
  <DashboardLayout>
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Classes Management</h1>
          <p className="text-muted-foreground">Manage classes and sections</p>
        </div>
        <Button className="gap-2"><Plus className="w-4 h-4" /> Add Class</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard title="Total Classes" value="42" icon={BookOpen} colorClass="bg-primary" />
        <StatCard title="Total Students" value="1,247" icon={Users} colorClass="bg-secondary" />
        <StatCard title="Avg Class Size" value="33" icon={Users} subtitle="students per class" colorClass="bg-info" />
      </div>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="font-display text-lg">All Classes</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Class</TableHead>
                <TableHead>Class Teacher</TableHead>
                <TableHead>Students</TableHead>
                <TableHead>Subjects</TableHead>
                <TableHead>Avg GPA</TableHead>
                <TableHead>Room</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {classes.map((c, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium">{c.name}</TableCell>
                  <TableCell>{c.classTeacher}</TableCell>
                  <TableCell>{c.students}</TableCell>
                  <TableCell>{c.subjects}</TableCell>
                  <TableCell>
                    <Badge className={
                      parseFloat(c.avgGPA) >= 3.5 ? "bg-success text-success-foreground" :
                      parseFloat(c.avgGPA) >= 3.0 ? "bg-info text-info-foreground" :
                      "bg-warning text-warning-foreground"
                    }>{c.avgGPA}</Badge>
                  </TableCell>
                  <TableCell><Badge variant="outline">Room {c.room}</Badge></TableCell>
                  <TableCell>
                    <Button variant="outline" size="sm">View Details</Button>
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

export default ClassesPage;
