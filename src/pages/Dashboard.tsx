import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  MessageSquare, 
  Plus, 
  Camera, 
  Upload, 
  X, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  Loader2,
  User,
  LogOut,
  HelpCircle,
  Bot,
  Send,
  Image as ImageIcon,
  Zap,
  Droplets,
  Wifi,
  Sparkles,
  Wrench,
  Star,
  Building,
  Home
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Complaint {
  id: string;
  title: string;
  description: string;
  category: string;
  status: "pending" | "in-progress" | "resolved";
  createdAt: string;
  images: string[];
  resolution?: string;
  resolvedImages?: string[];
  rating?: number;
}

const Dashboard = () => {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const [activeTab, setActiveTab] = useState("my-complaints");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showNewComplaint, setShowNewComplaint] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [chatMessages, setChatMessages] = useState<{role: string; content: string}[]>([
    { role: "assistant", content: "Hello! I'm your AI assistant. How can I help you with your complaint or hostel issues today?" }
  ]);
  const [chatInput, setChatInput] = useState("");
  
  const [newComplaint, setNewComplaint] = useState({
    title: "",
    description: "",
    category: "",
    images: [] as string[]
  });

  // Demo complaints - will be replaced with actual data from Supabase
  const [complaints, setComplaints] = useState<Complaint[]>([
    {
      id: "1",
      title: "Fan not working in room",
      description: "The ceiling fan in my room has stopped working since yesterday. It makes a strange noise when turned on.",
      category: "Electricity",
      status: "in-progress",
      createdAt: "2024-01-15T10:30:00",
      images: []
    },
    {
      id: "2",
      title: "No water supply in bathroom",
      description: "There's no water coming from the taps in the bathroom since morning.",
      category: "Water/Plumbing",
      status: "resolved",
      createdAt: "2024-01-14T09:00:00",
      images: [],
      resolution: "Fixed the main valve and replaced the faulty pipe joint. Water supply restored.",
      resolvedImages: [],
      rating: 5
    },
    {
      id: "3",
      title: "WiFi connectivity issues",
      description: "Internet is very slow and keeps disconnecting frequently.",
      category: "WiFi/Network",
      status: "pending",
      createdAt: "2024-01-16T14:20:00",
      images: []
    }
  ]);

  const user = {
    name: "John Doe",
    email: "john.doe@college.edu",
    hostel: "Boys Hostel A",
    block: "Block B",
    room: "205"
  };

  const categories = [
    { value: "electricity", label: "Electricity", icon: Zap },
    { value: "water", label: "Water/Plumbing", icon: Droplets },
    { value: "wifi", label: "WiFi/Network", icon: Wifi },
    { value: "cleanliness", label: "Cleanliness", icon: Sparkles },
    { value: "maintenance", label: "Maintenance", icon: Wrench }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge variant="outline" className="border-warning text-warning"><Clock className="w-3 h-3 mr-1" />Pending</Badge>;
      case "in-progress":
        return <Badge variant="outline" className="border-primary text-primary"><Loader2 className="w-3 h-3 mr-1 animate-spin" />In Progress</Badge>;
      case "resolved":
        return <Badge variant="outline" className="border-success text-success"><CheckCircle2 className="w-3 h-3 mr-1" />Resolved</Badge>;
      default:
        return null;
    }
  };

  const getCategoryIcon = (category: string) => {
    const cat = categories.find(c => c.label === category);
    return cat ? cat.icon : MessageSquare;
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      if (newComplaint.images.length + files.length > 3) {
        toast({
          title: "Maximum 3 images allowed",
          variant: "destructive"
        });
        return;
      }
      
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setNewComplaint(prev => ({
            ...prev,
            images: [...prev.images, reader.result as string]
          }));
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeImage = (index: number) => {
    setNewComplaint(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const handleSubmitComplaint = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate AI categorization and submission
    setTimeout(() => {
      const newId = String(complaints.length + 1);
      const categoryLabel = categories.find(c => c.value === newComplaint.category)?.label || newComplaint.category;
      
      setComplaints(prev => [{
        id: newId,
        title: newComplaint.title,
        description: newComplaint.description,
        category: categoryLabel,
        status: "pending",
        createdAt: new Date().toISOString(),
        images: newComplaint.images
      }, ...prev]);

      setNewComplaint({ title: "", description: "", category: "", images: [] });
      setShowNewComplaint(false);
      setIsSubmitting(false);
      
      toast({
        title: "Complaint Submitted",
        description: `Your complaint has been categorized as "${categoryLabel}" and assigned to the relevant department.`,
      });
    }, 2000);
  };

  const handleChatSend = () => {
    if (!chatInput.trim()) return;
    
    setChatMessages(prev => [...prev, { role: "user", content: chatInput }]);
    const userMessage = chatInput;
    setChatInput("");

    // Simulate AI response
    setTimeout(() => {
      let response = "I understand your concern. ";
      
      if (userMessage.toLowerCase().includes("water") || userMessage.toLowerCase().includes("plumbing")) {
        response += "For water/plumbing issues, complaints are typically resolved within 4-6 hours. Would you like me to help you submit a complaint?";
      } else if (userMessage.toLowerCase().includes("electric") || userMessage.toLowerCase().includes("fan") || userMessage.toLowerCase().includes("light")) {
        response += "Electrical issues are prioritized for safety. Most complaints are resolved within 2-4 hours. Would you like me to help you submit a complaint?";
      } else if (userMessage.toLowerCase().includes("wifi") || userMessage.toLowerCase().includes("internet")) {
        response += "Network issues usually require the IT team's attention. Typical resolution time is 6-12 hours. Would you like me to help you submit a complaint?";
      } else {
        response += "I can help you submit a complaint or check the status of existing ones. What would you like to do?";
      }

      setChatMessages(prev => [...prev, { role: "assistant", content: response }]);
    }, 1000);
  };

  const handleRating = (complaintId: string, rating: number) => {
    setComplaints(prev => prev.map(c => 
      c.id === complaintId ? { ...c, rating } : c
    ));
    toast({
      title: "Thank you for your feedback!",
      description: `You rated the resolution ${rating} out of 5 stars.`
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-card border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-heading font-bold text-xl hidden sm:block">ComplaintResolver</span>
          </Link>
          
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => setShowChat(!showChat)}>
              <Bot className="w-5 h-5" />
            </Button>
            <Link to="/help">
              <Button variant="ghost" size="icon">
                <HelpCircle className="w-5 h-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full gradient-bg flex items-center justify-center">
                <User className="w-4 h-4 text-primary-foreground" />
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-medium">{user.name}</p>
                <p className="text-xs text-muted-foreground">{user.hostel}</p>
              </div>
            </div>
            <Link to="/">
              <Button variant="ghost" size="icon">
                <LogOut className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* User Info Card */}
        <Card className="mb-6 border-primary/20 bg-gradient-to-r from-primary/5 to-secondary/5">
          <CardContent className="py-4">
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-primary" />
                <span className="font-medium">{user.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <Building className="w-4 h-4 text-muted-foreground" />
                <span>{user.hostel}</span>
              </div>
              <div className="flex items-center gap-2">
                <Home className="w-4 h-4 text-muted-foreground" />
                <span>{user.block}, Room {user.room}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Main Content */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <h1 className="font-heading text-2xl font-bold">My Dashboard</h1>
              <Button variant="gradient" onClick={() => setShowNewComplaint(true)}>
                <Plus className="w-4 h-4" />
                New Complaint
              </Button>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="mb-6">
                <TabsTrigger value="my-complaints">My Complaints</TabsTrigger>
                <TabsTrigger value="resolved">Resolved</TabsTrigger>
              </TabsList>

              <TabsContent value="my-complaints">
                <div className="space-y-4">
                  {complaints.filter(c => c.status !== "resolved").length === 0 ? (
                    <Card className="p-8 text-center">
                      <CheckCircle2 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">No active complaints. Everything is working fine!</p>
                    </Card>
                  ) : (
                    complaints.filter(c => c.status !== "resolved").map((complaint) => {
                      const CategoryIcon = getCategoryIcon(complaint.category);
                      return (
                        <Card key={complaint.id} className="hover:shadow-soft transition-shadow">
                          <CardContent className="p-6">
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                                  <CategoryIcon className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                  <h3 className="font-semibold mb-1">{complaint.title}</h3>
                                  <p className="text-sm text-muted-foreground mb-2">{complaint.description}</p>
                                  <div className="flex flex-wrap items-center gap-2">
                                    <Badge variant="secondary">{complaint.category}</Badge>
                                    {getStatusBadge(complaint.status)}
                                    <span className="text-xs text-muted-foreground">
                                      {new Date(complaint.createdAt).toLocaleDateString()}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            {complaint.images.length > 0 && (
                              <div className="flex gap-2 mt-4">
                                {complaint.images.map((img, i) => (
                                  <img key={i} src={img} alt="" className="w-20 h-20 object-cover rounded-lg" />
                                ))}
                              </div>
                            )}
                          </CardContent>
                        </Card>
                      );
                    })
                  )}
                </div>
              </TabsContent>

              <TabsContent value="resolved">
                <div className="space-y-4">
                  {complaints.filter(c => c.status === "resolved").length === 0 ? (
                    <Card className="p-8 text-center">
                      <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">No resolved complaints yet.</p>
                    </Card>
                  ) : (
                    complaints.filter(c => c.status === "resolved").map((complaint) => {
                      const CategoryIcon = getCategoryIcon(complaint.category);
                      return (
                        <Card key={complaint.id} className="hover:shadow-soft transition-shadow">
                          <CardContent className="p-6">
                            <div className="flex items-start gap-4">
                              <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center shrink-0">
                                <CategoryIcon className="w-5 h-5 text-success" />
                              </div>
                              <div className="flex-1">
                                <h3 className="font-semibold mb-1">{complaint.title}</h3>
                                <p className="text-sm text-muted-foreground mb-2">{complaint.description}</p>
                                <div className="flex flex-wrap items-center gap-2 mb-4">
                                  <Badge variant="secondary">{complaint.category}</Badge>
                                  {getStatusBadge(complaint.status)}
                                </div>
                                
                                {complaint.resolution && (
                                  <div className="p-4 rounded-lg bg-success/5 border border-success/20">
                                    <p className="text-sm font-medium text-success mb-1">Resolution:</p>
                                    <p className="text-sm text-muted-foreground">{complaint.resolution}</p>
                                  </div>
                                )}

                                {!complaint.rating && (
                                  <div className="mt-4">
                                    <p className="text-sm font-medium mb-2">Rate this resolution:</p>
                                    <div className="flex gap-1">
                                      {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                          key={star}
                                          onClick={() => handleRating(complaint.id, star)}
                                          className="p-1 hover:scale-110 transition-transform"
                                        >
                                          <Star className="w-6 h-6 text-muted-foreground hover:text-warning hover:fill-warning" />
                                        </button>
                                      ))}
                                    </div>
                                  </div>
                                )}

                                {complaint.rating && (
                                  <div className="flex items-center gap-1 mt-4">
                                    <span className="text-sm text-muted-foreground">Your rating:</span>
                                    {[...Array(complaint.rating)].map((_, i) => (
                                      <Star key={i} className="w-4 h-4 text-warning fill-warning" />
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* AI Chat Panel */}
          {showChat && (
            <div className="lg:w-96 animate-scale-in">
              <Card className="h-[500px] flex flex-col">
                <CardHeader className="pb-3 border-b">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
                        <Bot className="w-4 h-4 text-primary-foreground" />
                      </div>
                      <div>
                        <CardTitle className="text-base">AI Assistant</CardTitle>
                        <CardDescription className="text-xs">Here to help you</CardDescription>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => setShowChat(false)}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
                  {chatMessages.map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                      <div className={`max-w-[80%] p-3 rounded-2xl ${
                        msg.role === "user" 
                          ? "bg-primary text-primary-foreground rounded-br-sm" 
                          : "bg-muted rounded-bl-sm"
                      }`}>
                        <p className="text-sm">{msg.content}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
                <div className="p-4 border-t">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Ask me anything..."
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && handleChatSend()}
                    />
                    <Button size="icon" onClick={handleChatSend}>
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>

      {/* New Complaint Dialog */}
      <Dialog open={showNewComplaint} onOpenChange={setShowNewComplaint}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Submit New Complaint</DialogTitle>
            <DialogDescription>
              Describe your issue and our AI will categorize it automatically.
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleSubmitComplaint} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Issue Title</Label>
              <Input
                id="title"
                placeholder="e.g., Fan not working"
                value={newComplaint.title}
                onChange={(e) => setNewComplaint({ ...newComplaint, title: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Describe the issue in detail..."
                rows={4}
                value={newComplaint.description}
                onChange={(e) => setNewComplaint({ ...newComplaint, description: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Category (Optional - AI will auto-detect)</Label>
              <Select onValueChange={(v) => setNewComplaint({ ...newComplaint, category: v })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.value} value={cat.value}>
                      <div className="flex items-center gap-2">
                        <cat.icon className="w-4 h-4" />
                        {cat.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Photos (Max 3)</Label>
              <div className="flex gap-2">
                <input
                  type="file"
                  ref={fileInputRef}
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  multiple
                />
                <input
                  type="file"
                  ref={cameraInputRef}
                  accept="image/*"
                  capture="environment"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => cameraInputRef.current?.click()}
                  disabled={newComplaint.images.length >= 3}
                >
                  <Camera className="w-4 h-4 mr-2" />
                  Camera
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={newComplaint.images.length >= 3}
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Upload
                </Button>
              </div>
              
              {newComplaint.images.length > 0 && (
                <div className="flex gap-2 mt-2">
                  {newComplaint.images.map((img, i) => (
                    <div key={i} className="relative">
                      <img src={img} alt="" className="w-20 h-20 object-cover rounded-lg" />
                      <button
                        type="button"
                        onClick={() => removeImage(i)}
                        className="absolute -top-2 -right-2 w-5 h-5 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex gap-2 pt-4">
              <Button type="button" variant="outline" className="flex-1" onClick={() => setShowNewComplaint(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="gradient" className="flex-1" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit Complaint"
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Dashboard;
