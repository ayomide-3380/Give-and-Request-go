import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";

type AuthMode = "signin" | "signup" | "reset";

const AuthForm = () => {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [matricNumber, setMatricNumber] = useState("");
  const [faculty, setFaculty] = useState("");
  const [department, setDepartment] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<AuthMode>("signin");


  /* SIGN UP */

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:8000/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          fullName,
          email,
          matricNumber,
          faculty,
          department,
          password
        })
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Signup failed");
      } else {
        toast.success("Account created successfully!");
        setMode("signin");
      }

    } catch (error) {
      toast.error("Cannot connect to server");
    }

    setLoading(false);
  };

  /* SIGN IN */

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:8000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          password
        })
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Login failed");
      } else {
        toast.success("Login successful");
        signIn(data.user);
        navigate("/");
      }

    } catch (error) {
      toast.error("Cannot connect to server");
    }

    setLoading(false);
  };

  /* RESET PASSWORD */

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      toast.success("Password reset email sent!");
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-subtle p-4">
      <Card className="w-full max-w-md">

        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-gradient-primary">
            Give & Request Go
          </CardTitle>

          <CardDescription>
            {mode === "reset"
              ? "Reset your password"
              : "Welcome back! Please sign in to your account"}
          </CardDescription>
        </CardHeader>

        <CardContent>

          {mode === "reset" ? (
            <form onSubmit={handleResetPassword} className="space-y-4">

              <div>
                <Label>Email</Label>
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <Button className="w-full" disabled={loading}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Send Reset Email
              </Button>

            </form>

          ) : (

            <Tabs value={mode} onValueChange={(v) => setMode(v as AuthMode)}>

              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="signin">Sign In</TabsTrigger>
                <TabsTrigger value="signup">Sign Up</TabsTrigger>
              </TabsList>

              {/* SIGN IN */}

              <TabsContent value="signin">
                <form onSubmit={handleSignIn} className="space-y-4">

                  <div>
                    <Label>Email</Label>
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <Label>Password</Label>
                    <Input
                      type="password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>

                  <Button className="w-full" disabled={loading}>
                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Sign In
                  </Button>

                </form>
              </TabsContent>

              {/* SIGN UP */}

              <TabsContent value="signup">
                <form onSubmit={handleSignUp} className="space-y-4">

                  <div>
                    <Label>Full Name</Label>
                    <Input
                      type="text"
                      placeholder="Enter your full name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <Label>Email</Label>
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <Label>Matric Number</Label>
                    <Input
                      type="text"
                      placeholder="Enter matric number"
                      value={matricNumber}
                      onChange={(e) => setMatricNumber(e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <Label>Faculty</Label>
                    <Input
                      type="text"
                      placeholder="Enter faculty"
                      value={faculty}
                      onChange={(e) => setFaculty(e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <Label>Department</Label>
                    <Input
                      type="text"
                      placeholder="Enter department"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <Label>Password</Label>
                    <Input
                      type="password"
                      placeholder="Create password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      minLength={6}
                    />
                  </div>

                  <div>
                    <Label>Confirm Password</Label>
                    <Input
                      type="password"
                      placeholder="Confirm password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                    />
                  </div>

                  <Button className="w-full" disabled={loading}>
                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Create Account
                  </Button>

                </form>
              </TabsContent>

            </Tabs>
          )}

        </CardContent>

        <CardFooter className="flex flex-col">

          {mode !== "reset" ? (
            <Button
              variant="link"
              onClick={() => setMode("reset")}
            >
              Forgot your password?
            </Button>
          ) : (
            <Button
              variant="link"
              onClick={() => setMode("signin")}
            >
              Back to Sign In
            </Button>
          )}

        </CardFooter>

      </Card>
    </div>
  );
};

export default AuthForm;