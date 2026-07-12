import { useMemo, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import StatCard from "@/components/shared/StatCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/use-toast";
import { GraduationCap, Mail, Pencil, Phone, Plus, Search, Trash2, UserCheck, Users } from "lucide-react";

type StudentRow = {
  id: string;
  name: string;
  grade: string;
  gender: string;
  attendance: string;
  gpa: string;
  status: "active" | "warning";
  parent: string;
  email?: string;
  phone?: string;
  address?: string;
};

type AddStudentResponse = {
  success?: boolean;
  status?: string;
  message?: string;
};

const ADD_STUDENT_URL = "/api/add_student.php";
const UPDATE_STUDENT_URL = "/api/update_student.php";
const DELETE_STUDENT_URL = "/api/delete_student.php";

const initialStudents: StudentRow[] = [
  { id: "STU001", name: "Alex Johnson", grade: "10A", gender: "Male", attendance: "96%", gpa: "3.8", status: "active", parent: "Mrs. Linda Johnson" },
  { id: "STU002", name: "Sarah Chen", grade: "10A", gender: "Female", attendance: "98%", gpa: "3.9", status: "active", parent: "Mr. David Chen" },
  { id: "STU003", name: "James Park", grade: "10A", gender: "Male", attendance: "94%", gpa: "3.7", status: "active", parent: "Mrs. Yuna Park" },
  { id: "STU004", name: "Maria Garcia", grade: "10B", gender: "Female", attendance: "92%", gpa: "3.5", status: "active", parent: "Mr. Carlos Garcia" },
  { id: "STU005", name: "David Kim", grade: "9A", gender: "Male", attendance: "88%", gpa: "3.2", status: "warning", parent: "Mrs. Soo Kim" },
  { id: "STU006", name: "Emily Brown", grade: "9A", gender: "Female", attendance: "95%", gpa: "3.6", status: "active", parent: "Mr. Robert Brown" },
  { id: "STU007", name: "Michael Lee", grade: "9B", gender: "Male", attendance: "78%", gpa: "2.8", status: "warning", parent: "Mrs. Jane Lee" },
  { id: "STU008", name: "Sophia Wilson", grade: "10B", gender: "Female", attendance: "97%", gpa: "3.4", status: "active", parent: "Mr. James Wilson" },
];

const createStudentId = (count: number) => `STU${String(count + 1).padStart(3, "0")}`;
const getBackendStudentId = (studentId: string) => Number(studentId.replace(/\D/g, "")) || 0;
const isNetworkError = (error: unknown) => error instanceof TypeError;
const isJsonLikeResponse = (value: string) => {
  const trimmed = value.trim();
  return trimmed.startsWith("{") || trimmed.startsWith("[");
};

const StudentsPage = () => {
  const [students, setStudents] = useState(initialStudents);
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingStudentId, setEditingStudentId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    student_name: "",
    email: "",
    phone: "",
    class_name: "",
    section_name: "",
    address: "",
  });

  const filteredStudents = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return students;

    return students.filter((student) =>
      [student.id, student.name, student.grade, student.parent, student.email, student.phone]
        .filter(Boolean)
        .some((value) => value!.toLowerCase().includes(query)),
    );
  }, [searchTerm, students]);

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData((current) => ({ ...current, [field]: value }));
  };

  const resetForm = () => {
    setFormData({
      student_name: "",
      email: "",
      phone: "",
      class_name: "",
      section_name: "",
      address: "",
    });
    setEditingStudentId(null);
  };

  const openEditDialog = (student: StudentRow) => {
    const gradeMatch = student.grade.match(/^(.+?)([A-Za-z])$/);

    setFormData({
      student_name: student.name,
      email: student.email ?? "",
      phone: student.phone ?? "",
      class_name: gradeMatch?.[1] ?? student.grade,
      section_name: gradeMatch?.[2] ?? "",
      address: student.address ?? "",
    });
    setEditingStudentId(student.id);
    setIsDialogOpen(true);
  };

  const submitStudentForm = async () => {
    if (editingStudentId) {
      try {
        const response = await fetch(UPDATE_STUDENT_URL, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id: getBackendStudentId(editingStudentId),
            ...formData,
          }),
        });

        const rawResponse = await response.text();
        const trimmedResponse = rawResponse.trim();

        if (!trimmedResponse || !isJsonLikeResponse(trimmedResponse)) {
          throw new TypeError("The update student service is unavailable.");
        }

        let data: AddStudentResponse = {};
        try {
          data = JSON.parse(trimmedResponse) as AddStudentResponse;
        } catch {
          throw new TypeError("The update student service is unavailable.");
        }

        const requestFailed =
          !response.ok ||
          data.success === false ||
          data.status?.toLowerCase() === "error";

        if (requestFailed) {
          throw new Error(data.message || "Unable to update the student right now.");
        }

        setStudents((current) =>
          current.map((student) =>
            student.id === editingStudentId
              ? {
                  ...student,
                  name: formData.student_name,
                  grade: `${formData.class_name}${formData.section_name}`,
                  email: formData.email,
                  phone: formData.phone,
                  address: formData.address,
                }
              : student,
          ),
        );

        toast({
          title: "Student updated",
          description: data.message || `${formData.student_name} was updated successfully.`,
        });
        return;
      } catch (error) {
        if (!isNetworkError(error)) {
          throw error;
        }
      }

      setStudents((current) =>
        current.map((student) =>
          student.id === editingStudentId
            ? {
                ...student,
                name: formData.student_name,
                grade: `${formData.class_name}${formData.section_name}`,
                email: formData.email,
                phone: formData.phone,
                address: formData.address,
              }
            : student,
        ),
      );

      toast({
        title: "Student updated",
        description: `${formData.student_name} was updated locally because the backend is unreachable.`,
      });
      return;
    }

    try {
      const response = await fetch(ADD_STUDENT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const rawResponse = await response.text();
      const trimmedResponse = rawResponse.trim();

      if (!trimmedResponse || !isJsonLikeResponse(trimmedResponse)) {
        throw new TypeError("The add student service is unavailable.");
      }

      let data: AddStudentResponse = {};
      try {
        data = JSON.parse(trimmedResponse) as AddStudentResponse;
      } catch {
        throw new TypeError("The add student service is unavailable.");
      }

      const requestFailed =
        !response.ok ||
        data.success === false ||
        data.status?.toLowerCase() === "error";

      if (requestFailed) {
        throw new Error(data.message || "Unable to add the student right now.");
      }

      const newStudent: StudentRow = {
        id: createStudentId(students.length),
        name: formData.student_name,
        grade: `${formData.class_name}${formData.section_name}`,
        gender: "Not set",
        attendance: "0%",
        gpa: "0.0",
        status: "active",
        parent: "Not assigned",
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
      };

      setStudents((current) => [newStudent, ...current]);
      toast({
        title: "Student added",
        description: data.message || `${formData.student_name} was added successfully.`,
      });
      return;
    } catch (error) {
      if (!isNetworkError(error)) {
        throw error;
      }
    }

    const newStudent: StudentRow = {
      id: createStudentId(students.length),
      name: formData.student_name,
      grade: `${formData.class_name}${formData.section_name}`,
      gender: "Not set",
      attendance: "0%",
      gpa: "0.0",
      status: "active",
      parent: "Not assigned",
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
    };

    setStudents((current) => [newStudent, ...current]);
    toast({
      title: "Student added",
      description: `${formData.student_name} was added locally because the backend is unreachable.`,
    });
  };

  const handleAddStudent = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const hasEmptyField = Object.values(formData).some((value) => !value.trim());
    if (hasEmptyField) {
      toast({
        title: "Missing details",
        description: "Fill in all student fields before submitting.",
        variant: "destructive",
      });
      return;
    }

    try {
      setIsSubmitting(true);
      await submitStudentForm();
      setIsDialogOpen(false);
      resetForm();
    } catch (error) {
      toast({
        title: editingStudentId ? "Update student failed" : "Add student failed",
        description: error instanceof Error ? error.message : `Unable to connect to the ${editingStudentId ? "update" : "add"} student service.`,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteStudent = async (student: StudentRow) => {
    try {
      setIsSubmitting(true);

      try {
        const response = await fetch(DELETE_STUDENT_URL, {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id: getBackendStudentId(student.id),
          }),
        });

        const rawResponse = await response.text();
        const trimmedResponse = rawResponse.trim();

        if (!trimmedResponse || !isJsonLikeResponse(trimmedResponse)) {
          throw new TypeError("The delete student service is unavailable.");
        }

        let data: AddStudentResponse = {};
        try {
          data = JSON.parse(trimmedResponse) as AddStudentResponse;
        } catch {
          throw new TypeError("The delete student service is unavailable.");
        }

        const requestFailed =
          !response.ok ||
          data.success === false ||
          data.status?.toLowerCase() === "error";

        if (requestFailed) {
          throw new Error(data.message || "Unable to delete the student right now.");
        }

        setStudents((current) => current.filter((currentStudent) => currentStudent.id !== student.id));
        toast({
          title: "Student deleted",
          description: data.message || `${student.name} was deleted successfully.`,
        });
        return;
      } catch (error) {
        if (!isNetworkError(error)) {
          throw error;
        }
      }

      setStudents((current) => current.filter((currentStudent) => currentStudent.id !== student.id));
      toast({
        title: "Student deleted",
        description: `${student.name} was deleted locally because the backend is unreachable.`,
      });
    } catch (error) {
      toast({
        title: "Delete student failed",
        description: error instanceof Error ? error.message : "Unable to connect to the delete student service.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-display font-bold">Students Management</h1>
            <p className="text-muted-foreground">Manage all enrolled students</p>
          </div>
          <Dialog
            open={isDialogOpen}
            onOpenChange={(open) => {
              setIsDialogOpen(open);
              if (!open && !isSubmitting) {
                resetForm();
              }
            }}
          >
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="w-4 h-4" /> Add Student
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-xl">
              <DialogHeader>
                <DialogTitle>{editingStudentId ? "Update Student" : "Add Student"}</DialogTitle>
                <DialogDescription>
                  {editingStudentId
                    ? "Submit the updated student details to `/api/update_student.php`."
                    : "Submit the student details to `/api/add_student.php`."}
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleAddStudent} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="student_name">Student Name</Label>
                    <Input
                      id="student_name"
                      value={formData.student_name}
                      onChange={(event) => handleInputChange("student_name", event.target.value)}
                      placeholder="Enter student name"
                      disabled={isSubmitting}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(event) => handleInputChange("email", event.target.value)}
                      placeholder="student@email.com"
                      disabled={isSubmitting}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(event) => handleInputChange("phone", event.target.value)}
                      placeholder="9876543210"
                      disabled={isSubmitting}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="class_name">Class</Label>
                    <Input
                      id="class_name"
                      value={formData.class_name}
                      onChange={(event) => handleInputChange("class_name", event.target.value)}
                      placeholder="10th"
                      disabled={isSubmitting}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="section_name">Section</Label>
                    <Input
                      id="section_name"
                      value={formData.section_name}
                      onChange={(event) => handleInputChange("section_name", event.target.value)}
                      placeholder="A"
                      disabled={isSubmitting}
                    />
                  </div>

                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="address">Address</Label>
                    <Textarea
                      id="address"
                      value={formData.address}
                      onChange={(event) => handleInputChange("address", event.target.value)}
                      placeholder="Enter address"
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                <DialogFooter>
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? (editingStudentId ? "Updating Student..." : "Adding Student...") : editingStudentId ? "Update Student" : "Save Student"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <StatCard title="Total Students" value={String(students.length)} icon={GraduationCap} colorClass="bg-primary" />
          <StatCard
            title="Active Students"
            value={String(students.filter((student) => student.status === "active").length)}
            icon={Users}
            trend={{ value: "Live count", positive: true }}
            colorClass="bg-success"
          />
          <StatCard title="Avg Attendance" value="94.2%" icon={UserCheck} colorClass="bg-info" />
        </div>

        <Card className="glass-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="font-display text-lg">All Students</CardTitle>
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search students..."
                  className="pl-10 bg-muted/50 border-0"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Grade</TableHead>
                  <TableHead>Gender</TableHead>
                  <TableHead>Attendance</TableHead>
                  <TableHead>GPA</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Parent</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell className="font-mono text-xs">{student.id}</TableCell>
                    <TableCell className="font-medium">{student.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{student.grade}</Badge>
                    </TableCell>
                    <TableCell>{student.gender}</TableCell>
                    <TableCell>{student.attendance}</TableCell>
                    <TableCell className="font-semibold">{student.gpa}</TableCell>
                    <TableCell>
                      <Badge className={student.status === "active" ? "bg-success text-success-foreground" : "bg-warning text-warning-foreground"}>
                        {student.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm">{student.parent}</TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEditDialog(student)}>
                          <Pencil className="w-3.5 h-3.5" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Mail className="w-3.5 h-3.5" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Phone className="w-3.5 h-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-destructive hover:text-destructive"
                          onClick={() => void handleDeleteStudent(student)}
                          disabled={isSubmitting}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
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
};

export default StudentsPage;
