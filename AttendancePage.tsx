import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UserCheck, UserX, Clock } from "lucide-react";
import StatCard from "@/components/shared/StatCard";

const attendanceData = [
  { date: "2024-03-18", day: "Monday", status: "present", checkIn: "7:45 AM", checkOut: "3:30 PM" },
  { date: "2024-03-17", day: "Sunday", status: "holiday", checkIn: "-", checkOut: "-" },
  { date: "2024-03-16", day: "Saturday", status: "holiday", checkIn: "-", checkOut: "-" },
  { date: "2024-03-15", day: "Friday", status: "present", checkIn: "7:50 AM", checkOut: "3:25 PM" },
  { date: "2024-03-14", day: "Thursday", status: "present", checkIn: "7:42 AM", checkOut: "3:30 PM" },
  { date: "2024-03-13", day: "Wednesday", status: "absent", checkIn: "-", checkOut: "-" },
  { date: "2024-03-12", day: "Tuesday", status: "present", checkIn: "7:55 AM", checkOut: "3:30 PM" },
  { date: "2024-03-11", day: "Monday", status: "late", checkIn: "8:15 AM", checkOut: "3:30 PM" },
  { date: "2024-03-10", day: "Sunday", status: "holiday", checkIn: "-", checkOut: "-" },
  { date: "2024-03-09", day: "Saturday", status: "holiday", checkIn: "-", checkOut: "-" },
  { date: "2024-03-08", day: "Friday", status: "present", checkIn: "7:48 AM", checkOut: "3:30 PM" },
  { date: "2024-03-07", day: "Thursday", status: "present", checkIn: "7:40 AM", checkOut: "3:25 PM" },
];

const statusBadge = (status: string) => {
  switch (status) {
    case "present": return <Badge className="bg-success text-success-foreground">Present</Badge>;
    case "absent": return <Badge className="bg-destructive text-destructive-foreground">Absent</Badge>;
    case "late": return <Badge className="bg-warning text-warning-foreground">Late</Badge>;
    case "holiday": return <Badge variant="outline">Holiday</Badge>;
    default: return <Badge variant="outline">{status}</Badge>;
  }
};

interface AttendancePageProps {
  role: "admin" | "teacher" | "student" | "parent";
}

const AttendancePage = ({ role }: AttendancePageProps) => {
  const title = role === "admin" ? "Attendance Management" :
                role === "teacher" ? "Class Attendance" :
                role === "parent" ? "Child's Attendance" : "My Attendance";

  const workingDays = attendanceData.filter(d => d.status !== "holiday");
  const presentDays = workingDays.filter(d => d.status === "present").length;
  const absentDays = workingDays.filter(d => d.status === "absent").length;
  const lateDays = workingDays.filter(d => d.status === "late").length;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-display font-bold">{title}</h1>
            <p className="text-muted-foreground">Track and manage attendance records</p>
          </div>
          <div className="flex gap-3">
            <Select defaultValue="march">
              <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="march">March 2024</SelectItem>
                <SelectItem value="feb">February 2024</SelectItem>
                <SelectItem value="jan">January 2024</SelectItem>
              </SelectContent>
            </Select>
            {(role === "admin" || role === "teacher") && (
              <Select defaultValue="10a">
                <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="10a">Grade 10A</SelectItem>
                  <SelectItem value="10b">Grade 10B</SelectItem>
                  <SelectItem value="9a">Grade 9A</SelectItem>
                </SelectContent>
              </Select>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatCard title="Days Present" value={presentDays} icon={UserCheck} subtitle={`${Math.round((presentDays / workingDays.length) * 100)}% attendance`} colorClass="bg-success" />
          <StatCard title="Days Absent" value={absentDays} icon={UserX} colorClass="bg-destructive" />
          <StatCard title="Late Arrivals" value={lateDays} icon={Clock} colorClass="bg-warning" />
        </div>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="font-display text-lg">Attendance Log</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Day</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Check In</TableHead>
                  <TableHead>Check Out</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {attendanceData.map((row, i) => (
                  <TableRow key={i}>
                    <TableCell className="font-medium">{row.date}</TableCell>
                    <TableCell>{row.day}</TableCell>
                    <TableCell>{statusBadge(row.status)}</TableCell>
                    <TableCell>{row.checkIn}</TableCell>
                    <TableCell>{row.checkOut}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default AttendancePage;
