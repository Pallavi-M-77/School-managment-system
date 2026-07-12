import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const examResults = [
  { rank: 1, name: "Sarah Chen", math: 98, sci: 95, eng: 92, hist: 94, total: 379, grade: "A+" },
  { rank: 2, name: "James Park", math: 95, sci: 92, eng: 90, hist: 96, total: 373, grade: "A+" },
  { rank: 3, name: "Maria Garcia", math: 92, sci: 90, eng: 88, hist: 91, total: 361, grade: "A" },
  { rank: 4, name: "David Kim", math: 90, sci: 88, eng: 92, hist: 85, total: 355, grade: "A" },
  { rank: 5, name: "Alex Johnson", math: 92, sci: 85, eng: 78, hist: 90, total: 345, grade: "A" },
  { rank: 6, name: "Emily Brown", math: 80, sci: 82, eng: 85, hist: 88, total: 335, grade: "B+" },
  { rank: 7, name: "Michael Lee", math: 78, sci: 80, eng: 82, hist: 80, total: 320, grade: "B+" },
  { rank: 8, name: "Sophia Wilson", math: 75, sci: 78, eng: 80, hist: 76, total: 309, grade: "B" },
];

const ResultsPage = ({ role }: { role: "admin" | "student" | "parent" }) => (
  <DashboardLayout>
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">
            {role === "admin" ? "Results Management" : role === "student" ? "My Results" : "Child's Results"}
          </h1>
          <p className="text-muted-foreground">View detailed academic performance</p>
        </div>
        <div className="flex gap-3">
          <Select defaultValue="2024-1">
            <SelectTrigger className="w-40"><SelectValue placeholder="Term" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="2024-1">Term 1, 2024</SelectItem>
              <SelectItem value="2023-2">Term 2, 2023</SelectItem>
              <SelectItem value="2023-1">Term 1, 2023</SelectItem>
            </SelectContent>
          </Select>
          {role === "admin" && (
            <Select defaultValue="10a">
              <SelectTrigger className="w-40"><SelectValue placeholder="Class" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="10a">Grade 10A</SelectItem>
                <SelectItem value="10b">Grade 10B</SelectItem>
                <SelectItem value="9a">Grade 9A</SelectItem>
              </SelectContent>
            </Select>
          )}
        </div>
      </div>

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="detailed">Detailed Marks</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-4">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="font-display">Class Rankings — Grade 10A Midterm Exam</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-16">Rank</TableHead>
                    <TableHead>Student</TableHead>
                    <TableHead>Math</TableHead>
                    <TableHead>Science</TableHead>
                    <TableHead>English</TableHead>
                    <TableHead>History</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Grade</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {examResults.map(r => (
                    <TableRow key={r.rank} className={r.name === "Alex Johnson" && role !== "admin" ? "bg-primary/5" : ""}>
                      <TableCell>
                        <span className={`inline-flex w-7 h-7 rounded-full items-center justify-center text-xs font-bold ${
                          r.rank <= 3 ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"
                        }`}>{r.rank}</span>
                      </TableCell>
                      <TableCell className="font-medium">{r.name}</TableCell>
                      <TableCell>{r.math}</TableCell>
                      <TableCell>{r.sci}</TableCell>
                      <TableCell>{r.eng}</TableCell>
                      <TableCell>{r.hist}</TableCell>
                      <TableCell className="font-bold">{r.total}/400</TableCell>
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
        </TabsContent>

        <TabsContent value="detailed" className="mt-4">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="font-display">Detailed Subject Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">Select a student to view detailed marks breakdown with quiz, assignment, midterm, and final scores.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  </DashboardLayout>
);

export default ResultsPage;
