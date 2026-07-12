import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { Save } from "lucide-react";

const initialStudents = [
  { id: 1, name: "Sarah Chen", quiz1: 18, quiz2: 19, midterm: 92, assignment: 48 },
  { id: 2, name: "James Park", quiz1: 17, quiz2: 18, midterm: 88, assignment: 46 },
  { id: 3, name: "Maria Garcia", quiz1: 16, quiz2: 17, midterm: 85, assignment: 44 },
  { id: 4, name: "David Kim", quiz1: 19, quiz2: 16, midterm: 90, assignment: 42 },
  { id: 5, name: "Alex Johnson", quiz1: 18, quiz2: 20, midterm: 92, assignment: 45 },
  { id: 6, name: "Emily Brown", quiz1: 14, quiz2: 15, midterm: 78, assignment: 40 },
];

const MarksEntryPage = () => {
  const [students] = useState(initialStudents);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-display font-bold">Marks Entry</h1>
            <p className="text-muted-foreground">Enter and manage student marks</p>
          </div>
          <Button className="gap-2"><Save className="w-4 h-4" /> Save All</Button>
        </div>

        <div className="flex gap-3">
          <Select defaultValue="10a">
            <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="10a">Grade 10A</SelectItem>
              <SelectItem value="9b">Grade 9B</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="math">
            <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="math">Mathematics</SelectItem>
              <SelectItem value="physics">Physics</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="midterm">
            <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="midterm">Midterm Exam</SelectItem>
              <SelectItem value="final">Final Exam</SelectItem>
              <SelectItem value="quiz">Quiz</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="font-display">Grade 10A — Mathematics — Midterm</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">#</TableHead>
                  <TableHead>Student</TableHead>
                  <TableHead>Quiz 1 (20)</TableHead>
                  <TableHead>Quiz 2 (20)</TableHead>
                  <TableHead>Midterm (100)</TableHead>
                  <TableHead>Assignment (50)</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Grade</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.map((s, i) => {
                  const total = s.quiz1 + s.quiz2 + s.midterm + s.assignment;
                  const pct = Math.round((total / 190) * 100);
                  const grade = pct >= 90 ? "A+" : pct >= 80 ? "A" : pct >= 70 ? "B+" : pct >= 60 ? "B" : "C";
                  return (
                    <TableRow key={s.id}>
                      <TableCell>{i + 1}</TableCell>
                      <TableCell className="font-medium">{s.name}</TableCell>
                      <TableCell><Input type="number" defaultValue={s.quiz1} className="w-16 h-8 text-center" /></TableCell>
                      <TableCell><Input type="number" defaultValue={s.quiz2} className="w-16 h-8 text-center" /></TableCell>
                      <TableCell><Input type="number" defaultValue={s.midterm} className="w-20 h-8 text-center" /></TableCell>
                      <TableCell><Input type="number" defaultValue={s.assignment} className="w-16 h-8 text-center" /></TableCell>
                      <TableCell className="font-bold">{total}/190</TableCell>
                      <TableCell>
                        <Badge className={
                          grade.startsWith("A") ? "bg-success text-success-foreground" :
                          grade.startsWith("B") ? "bg-info text-info-foreground" :
                          "bg-warning text-warning-foreground"
                        }>{grade}</Badge>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default MarksEntryPage;
