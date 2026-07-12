import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth, UserRole } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/use-toast";
import { BookOpen, Database, GraduationCap, Shield, User, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const roles: { role: UserRole; label: string; icon: React.ElementType; color: string; desc: string }[] = [
  { role: "admin", label: "Admin", icon: Shield, color: "bg-primary", desc: "Manage the entire school" },
  { role: "teacher", label: "Teacher", icon: BookOpen, color: "bg-secondary", desc: "Manage classes & marks" },
  { role: "student", label: "Student", icon: User, color: "bg-info", desc: "View results & schedule" },
  { role: "parent", label: "Parent", icon: Users, color: "bg-accent", desc: "Track child's progress" },
];

type DbStatus = {
  state: "checking" | "connected" | "offline";
  message: string;
  users?: number;
  students?: number;
};

const LoginPage = () => {
  const [selectedRole, setSelectedRole] = useState<UserRole>("student");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dbStatus, setDbStatus] = useState<DbStatus>({
    state: "checking",
    message: "Checking the XAMPP MySQL connection...",
  });
  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;

    const loadDbStatus = async () => {
      try {
        const response = await fetch("/api/db_status.php");
        const data = (await response.json()) as {
          success?: boolean;
          message?: string;
          checks?: { users?: number; students?: number };
        };

        if (!isMounted) return;

        if (!response.ok || !data.success) {
          throw new Error(data.message || "The database status endpoint is unavailable.");
        }

        setDbStatus({
          state: "connected",
          message: data.message || "Connected to XAMPP MySQL successfully.",
          users: data.checks?.users,
          students: data.checks?.students,
        });
      } catch {
        if (!isMounted) return;

        setDbStatus({
          state: "offline",
          message: "XAMPP MySQL is not connected yet. Start Apache and MySQL, then place `school-backend` inside `htdocs`.",
        });
      }
    };

    void loadDbStatus();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!username || !password) {
      toast({
        title: "Missing credentials",
        description: "Enter both username and password before signing in.",
        variant: "destructive",
      });
      return;
    }

    try {
      setIsSubmitting(true);
      const user = await login(username, password, selectedRole);
      toast({
        title: "Login successful",
        description: `Welcome back, ${user.name}.`,
      });
      navigate(`/${user.role}`);
    } catch (error) {
      toast({
        title: "Login failed",
        description: error instanceof Error ? error.message : "Unable to connect to the login service.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary/80" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
        <div className="relative z-10 text-primary-foreground max-w-lg">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-14 h-14 bg-primary-foreground/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
              <GraduationCap className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-display font-bold">EduPortal</h1>
              <p className="text-sm opacity-80">School Management System</p>
            </div>
          </div>
          <h2 className="text-4xl font-display font-bold leading-tight mb-4">
            Empowering Education Through Technology
          </h2>
          <p className="text-lg opacity-80 leading-relaxed">
            A comprehensive platform for administrators, teachers, students, and parents to manage academics, track results, and stay connected.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-4">
            {[
              { val: "1,200+", label: "Students" },
              { val: "85+", label: "Teachers" },
              { val: "98%", label: "Pass Rate" },
              { val: "50+", label: "Subjects" },
            ].map(s => (
              <div key={s.label} className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-4">
                <p className="text-2xl font-display font-bold">{s.val}</p>
                <p className="text-sm opacity-70">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center">
              <GraduationCap className="w-7 h-7 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-display font-bold">EduPortal</h1>
          </div>

          <h2 className="text-2xl font-display font-bold mb-1">Welcome back</h2>
          <p className="text-muted-foreground mb-8">Sign in to your portal</p>

          {/* Role selection */}
          <div className="grid grid-cols-4 gap-2 mb-8">
            {roles.map(r => (
              <button
                key={r.role}
                onClick={() => setSelectedRole(r.role)}
                className={cn(
                  "flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all duration-200",
                  selectedRole === r.role
                    ? "border-primary bg-primary/5 shadow-sm"
                    : "border-border hover:border-primary/30 bg-card"
                )}
              >
                <div className={cn("w-9 h-9 rounded-lg flex items-center justify-center", r.color)}>
                  <r.icon className="w-4.5 h-4.5 text-primary-foreground" />
                </div>
                <span className="text-xs font-medium">{r.label}</span>
              </button>
            ))}
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label>Username</Label>
              <Input
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={e => setUsername(e.target.value)}
                className="h-11"
                disabled={isSubmitting}
              />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <Label>Password</Label>
                <button type="button" className="text-xs text-primary hover:underline">Forgot password?</button>
              </div>
              <Input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="h-11"
                disabled={isSubmitting}
              />
            </div>
            <Button type="submit" className="w-full h-11 font-semibold" disabled={isSubmitting}>
              {isSubmitting ? "Signing In..." : `Sign In as ${roles.find(r => r.role === selectedRole)?.label}`}
            </Button>
          </form>

          <Card className="mt-6 border-dashed">
            <CardContent className="flex items-start gap-3 p-4">
              <div
                className={cn(
                  "mt-0.5 flex h-10 w-10 items-center justify-center rounded-xl",
                  dbStatus.state === "connected" ? "bg-success/15 text-success" : "bg-muted text-muted-foreground",
                )}
              >
                <Database className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium">
                  {dbStatus.state === "connected" ? "XAMPP MySQL Connected" : dbStatus.state === "checking" ? "Checking Database" : "Database Not Connected"}
                </p>
                <p className="text-xs text-muted-foreground">{dbStatus.message}</p>
                {dbStatus.state === "connected" ? (
                  <p className="text-xs text-muted-foreground">
                    Users: {dbStatus.users ?? 0} | Students: {dbStatus.students ?? 0}
                  </p>
                ) : null}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
