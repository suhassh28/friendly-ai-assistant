import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MessageSquare, Shield, Mail, Lock, Key, ArrowLeft, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const AdminLogin = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("email");
  const [isLoading, setIsLoading] = useState(false);

  const [emailForm, setEmailForm] = useState({ email: "", password: "" });
  const [specialIdForm, setSpecialIdForm] = useState({ specialId: "", password: "" });

  // Valid special IDs (OXNH01 - OXNH10)
  const validSpecialIds = Array.from({ length: 10 }, (_, i) => `OXNH${String(i + 1).padStart(2, "0")}`);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate admin login - will be replaced with Supabase auth
    setTimeout(() => {
      setIsLoading(false);
      toast({
        title: "Admin Login Successful",
        description: "Welcome to the admin dashboard.",
      });
      navigate("/admin");
    }, 1500);
  };

  const handleSpecialIdLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validSpecialIds.includes(specialIdForm.specialId.toUpperCase())) {
      toast({
        title: "Invalid Special ID",
        description: "Please enter a valid special ID (OXNH01 - OXNH10)",
        variant: "destructive"
      });
      return;
    }
    
    setIsLoading(true);

    // Simulate admin login with special ID
    setTimeout(() => {
      setIsLoading(false);
      toast({
        title: "Admin Login Successful",
        description: `Logged in with ID: ${specialIdForm.specialId.toUpperCase()}`,
      });
      navigate("/admin");
    }, 1500);
  };

  const handleGoogleSignIn = () => {
    toast({
      title: "Google Sign-In",
      description: "Google authentication will be available once backend is connected.",
    });
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-foreground p-12 flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-40 h-40 border border-primary-foreground/30 rounded-full" />
          <div className="absolute bottom-40 right-20 w-60 h-60 border border-primary-foreground/20 rounded-full" />
          <div className="absolute top-1/2 left-1/3 w-32 h-32 border border-primary-foreground/20 rounded-full" />
        </div>
        
        <div className="relative z-10">
          <Link to="/" className="flex items-center gap-2 text-muted hover:opacity-80 transition-opacity mb-8">
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
              <Shield className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="font-heading font-bold text-2xl text-background">Admin Portal</span>
          </div>
        </div>
        
        <div className="relative z-10">
          <h1 className="font-heading text-4xl font-bold text-background mb-4">
            Manage. Monitor. Resolve.
          </h1>
          <p className="text-muted text-lg">
            Access the complete dashboard to oversee all complaints, monitor department performance, and generate insightful reports.
          </p>
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 p-4 rounded-xl bg-background/10">
            <AlertCircle className="w-5 h-5 text-warning" />
            <p className="text-background/80 text-sm">
              Admin access is restricted. Contact IT support if you need access.
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          <Link to="/" className="lg:hidden flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          
          <Card className="border-0 shadow-elevated">
            <CardHeader className="text-center pb-4">
              <div className="lg:hidden flex items-center justify-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-foreground flex items-center justify-center">
                  <Shield className="w-5 h-5 text-background" />
                </div>
              </div>
              <CardTitle className="font-heading text-2xl">Admin Login</CardTitle>
              <CardDescription>
                Sign in to access the admin dashboard
              </CardDescription>
            </CardHeader>
            
            <CardContent>
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-2 mb-6">
                  <TabsTrigger value="email">Email Login</TabsTrigger>
                  <TabsTrigger value="special">Special ID</TabsTrigger>
                </TabsList>
                
                <TabsContent value="email">
                  <form onSubmit={handleEmailLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="admin-email">Admin Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="admin-email"
                          type="email"
                          placeholder="admin@college.edu"
                          className="pl-10"
                          value={emailForm.email}
                          onChange={(e) => setEmailForm({ ...emailForm, email: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="admin-password">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="admin-password"
                          type="password"
                          placeholder="••••••••"
                          className="pl-10"
                          value={emailForm.password}
                          onChange={(e) => setEmailForm({ ...emailForm, password: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                    
                    <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                      {isLoading ? "Signing in..." : "Sign In as Admin"}
                    </Button>
                    
                    <div className="relative my-6">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-border" />
                      </div>
                      <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-card px-2 text-muted-foreground">or</span>
                      </div>
                    </div>
                    
                    <Button type="button" variant="outline" className="w-full" onClick={handleGoogleSignIn}>
                      <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                      </svg>
                      Continue with Google
                    </Button>
                  </form>
                </TabsContent>
                
                <TabsContent value="special">
                  <form onSubmit={handleSpecialIdLogin} className="space-y-4">
                    <div className="p-4 rounded-lg bg-muted/50 border border-border mb-4">
                      <p className="text-sm text-muted-foreground">
                        Special IDs are pre-assigned to department admins. Valid IDs: <strong>OXNH01</strong> to <strong>OXNH10</strong>
                      </p>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="special-id">Special Admin ID</Label>
                      <div className="relative">
                        <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="special-id"
                          placeholder="OXNH01"
                          className="pl-10 uppercase"
                          value={specialIdForm.specialId}
                          onChange={(e) => setSpecialIdForm({ ...specialIdForm, specialId: e.target.value.toUpperCase() })}
                          maxLength={6}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="special-password">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="special-password"
                          type="password"
                          placeholder="••••••••"
                          className="pl-10"
                          value={specialIdForm.password}
                          onChange={(e) => setSpecialIdForm({ ...specialIdForm, password: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                    
                    <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                      {isLoading ? "Verifying..." : "Login with Special ID"}
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>
              
              <div className="mt-6 text-center">
                <p className="text-sm text-muted-foreground">
                  Need access?{" "}
                  <Link to="/help" className="text-primary hover:underline">
                    Contact IT Support
                  </Link>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
