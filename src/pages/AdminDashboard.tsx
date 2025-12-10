import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  MessageSquare, 
  Shield, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  Loader2,
  LogOut,
  Search,
  Filter,
  BarChart3,
  Users,
  Building,
  Zap,
  Droplets,
  Wifi,
  Sparkles,
  Wrench,
  TrendingUp,
  TrendingDown,
  Eye,
  RefreshCw,
  Download,
  Camera,
  Upload,
  X
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Complaint {
  id: string;
  studentName: string;
  studentEmail: string;
  hostel: string;
  block: string;
  room: string;
  title: string;
  description: string;
  category: string;
  status: "pending" | "in-progress" | "resolved";
  priority: "low" | "medium" | "high";
  createdAt: string;
  images: string[];
  assignedTo?: string;
  resolution?: string;
  resolvedImages?: string[];
}

const AdminDashboard = () => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [showResolveDialog, setShowResolveDialog] = useState(false);
  const [resolution, setResolution] = useState("");
  const [resolvedImages, setResolvedImages] = useState<string[]>([]);

  // Demo data
  const [complaints, setComplaints] = useState<Complaint[]>([
    {
      id: "1",
      studentName: "John Doe",
      studentEmail: "john.doe@college.edu",
      hostel: "Boys Hostel A",
      block: "Block B",
      room: "205",
      title: "Fan not working in room",
      description: "The ceiling fan in my room has stopped working since yesterday. It makes a strange noise when turned on.",
      category: "Electricity",
      status: "in-progress",
      priority: "medium",
      createdAt: "2024-01-15T10:30:00",
      images: [],
      assignedTo: "Electrical Team"
    },
    {
      id: "2",
      studentName: "Jane Smith",
      studentEmail: "jane.smith@college.edu",
      hostel: "Girls Hostel A",
      block: "Block A",
      room: "101",
      title: "No water supply in bathroom",
      description: "There's no water coming from the taps in the bathroom since morning. Very urgent!",
      category: "Water/Plumbing",
      status: "pending",
      priority: "high",
      createdAt: "2024-01-16T08:00:00",
      images: []
    },
    {
      id: "3",
      studentName: "Mike Johnson",
      studentEmail: "mike.j@college.edu",
      hostel: "Boys Hostel B",
      block: "Block C",
      room: "312",
      title: "WiFi connectivity issues",
      description: "Internet is very slow and keeps disconnecting frequently. Affecting my studies.",
      category: "WiFi/Network",
      status: "pending",
      priority: "medium",
      createdAt: "2024-01-16T14:20:00",
      images: []
    },
    {
      id: "4",
      studentName: "Sarah Wilson",
      studentEmail: "sarah.w@college.edu",
      hostel: "Girls Hostel B",
      block: "Block B",
      room: "208",
      title: "Broken window latch",
      description: "The window latch is broken and the window won't close properly. Security concern.",
      category: "Maintenance",
      status: "resolved",
      priority: "high",
      createdAt: "2024-01-14T11:00:00",
      images: [],
      assignedTo: "Maintenance Team",
      resolution: "Replaced the broken latch with a new one. Window now closes and locks properly."
    }
  ]);

  const stats = {
    total: complaints.length,
    pending: complaints.filter(c => c.status === "pending").length,
    inProgress: complaints.filter(c => c.status === "in-progress").length,
    resolved: complaints.filter(c => c.status === "resolved").length,
    highPriority: complaints.filter(c => c.priority === "high" && c.status !== "resolved").length
  };

  const departments = [
    { value: "electrical", label: "Electrical Team" },
    { value: "plumbing", label: "Plumbing Team" },
    { value: "network", label: "IT/Network Team" },
    { value: "housekeeping", label: "Housekeeping" },
    { value: "maintenance", label: "Maintenance Team" }
  ];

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
        return <Badge className="bg-warning/10 text-warning border-warning/20"><Clock className="w-3 h-3 mr-1" />Pending</Badge>;
      case "in-progress":
        return <Badge className="bg-primary/10 text-primary border-primary/20"><Loader2 className="w-3 h-3 mr-1 animate-spin" />In Progress</Badge>;
      case "resolved":
        return <Badge className="bg-success/10 text-success border-success/20"><CheckCircle2 className="w-3 h-3 mr-1" />Resolved</Badge>;
      default:
        return null;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge variant="destructive" className="text-xs">High</Badge>;
      case "medium":
        return <Badge variant="secondary" className="text-xs">Medium</Badge>;
      case "low":
        return <Badge variant="outline" className="text-xs">Low</Badge>;
      default:
        return null;
    }
  };

  const getCategoryIcon = (category: string) => {
    const cat = categories.find(c => c.label === category);
    return cat ? cat.icon : MessageSquare;
  };

  const handleAssign = (complaintId: string, department: string) => {
    setComplaints(prev => prev.map(c => 
      c.id === complaintId 
        ? { ...c, status: "in-progress" as const, assignedTo: departments.find(d => d.value === department)?.label }
        : c
    ));
    toast({
      title: "Complaint Assigned",
      description: `Complaint assigned to ${departments.find(d => d.value === department)?.label}`,
    });
  };

  const handleResolve = () => {
    if (!selectedComplaint || !resolution) return;
    
    setComplaints(prev => prev.map(c => 
      c.id === selectedComplaint.id 
        ? { ...c, status: "resolved" as const, resolution, resolvedImages }
        : c
    ));
    
    setShowResolveDialog(false);
    setResolution("");
    setResolvedImages([]);
    setSelectedComplaint(null);
    
    toast({
      title: "Complaint Resolved",
      description: "The complaint has been marked as resolved.",
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      if (resolvedImages.length + files.length > 3) {
        toast({ title: "Maximum 3 images allowed", variant: "destructive" });
        return;
      }
      
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setResolvedImages(prev => [...prev, reader.result as string]);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const filteredComplaints = complaints.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         c.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         c.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "all" || c.category.toLowerCase().includes(categoryFilter);
    const matchesTab = activeTab === "all" || c.status === activeTab;
    return matchesSearch && matchesCategory && matchesTab;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-foreground text-background">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <span className="font-heading font-bold text-lg">Admin Dashboard</span>
              <p className="text-xs text-muted">ComplaintResolver</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <span className="text-sm hidden md:block">Welcome, Admin</span>
            <Link to="/">
              <Button variant="ghost" size="icon" className="text-background hover:bg-background/10">
                <LogOut className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <Card className="border-l-4 border-l-primary">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total</p>
                  <p className="text-2xl font-bold">{stats.total}</p>
                </div>
                <BarChart3 className="w-8 h-8 text-primary/50" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-warning">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending</p>
                  <p className="text-2xl font-bold">{stats.pending}</p>
                </div>
                <Clock className="w-8 h-8 text-warning/50" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-blue-500">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">In Progress</p>
                  <p className="text-2xl font-bold">{stats.inProgress}</p>
                </div>
                <Loader2 className="w-8 h-8 text-blue-500/50" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-success">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Resolved</p>
                  <p className="text-2xl font-bold">{stats.resolved}</p>
                </div>
                <CheckCircle2 className="w-8 h-8 text-success/50" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-destructive">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">High Priority</p>
                  <p className="text-2xl font-bold">{stats.highPriority}</p>
                </div>
                <AlertCircle className="w-8 h-8 text-destructive/50" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search complaints..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-full sm:w-48">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map(cat => (
                <SelectItem key={cat.value} value={cat.value}>{cat.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>

        {/* Complaints Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Complaints</CardTitle>
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList>
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="pending">Pending</TabsTrigger>
                  <TabsTrigger value="in-progress">In Progress</TabsTrigger>
                  <TabsTrigger value="resolved">Resolved</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredComplaints.length === 0 ? (
                <div className="text-center py-12">
                  <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No complaints found</p>
                </div>
              ) : (
                filteredComplaints.map((complaint) => {
                  const CategoryIcon = getCategoryIcon(complaint.category);
                  return (
                    <div key={complaint.id} className="p-4 rounded-xl border border-border hover:shadow-soft transition-shadow">
                      <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                        <div className="flex items-start gap-4 flex-1">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                            <CategoryIcon className="w-5 h-5 text-primary" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap mb-1">
                              <h3 className="font-semibold">{complaint.title}</h3>
                              {getPriorityBadge(complaint.priority)}
                            </div>
                            <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{complaint.description}</p>
                            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Users className="w-3 h-3" />
                                {complaint.studentName}
                              </span>
                              <span className="flex items-center gap-1">
                                <Building className="w-3 h-3" />
                                {complaint.hostel}, {complaint.block}, Room {complaint.room}
                              </span>
                              <span>{new Date(complaint.createdAt).toLocaleDateString()}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="secondary">{complaint.category}</Badge>
                          {getStatusBadge(complaint.status)}
                          
                          {complaint.status === "pending" && (
                            <Select onValueChange={(v) => handleAssign(complaint.id, v)}>
                              <SelectTrigger className="w-40 h-8 text-xs">
                                <SelectValue placeholder="Assign to..." />
                              </SelectTrigger>
                              <SelectContent>
                                {departments.map(d => (
                                  <SelectItem key={d.value} value={d.value}>{d.label}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          )}
                          
                          {complaint.status === "in-progress" && (
                            <Button 
                              size="sm" 
                              variant="success"
                              onClick={() => {
                                setSelectedComplaint(complaint);
                                setShowResolveDialog(true);
                              }}
                            >
                              <CheckCircle2 className="w-3 h-3 mr-1" />
                              Resolve
                            </Button>
                          )}
                          
                          <Button size="sm" variant="ghost">
                            <Eye className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                      
                      {complaint.assignedTo && (
                        <div className="mt-3 pt-3 border-t border-border">
                          <span className="text-xs text-muted-foreground">
                            Assigned to: <span className="font-medium text-foreground">{complaint.assignedTo}</span>
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Resolve Dialog */}
      <Dialog open={showResolveDialog} onOpenChange={setShowResolveDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Resolve Complaint</DialogTitle>
            <DialogDescription>
              Provide resolution details and upload photos of the fixed issue.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Resolution Details</Label>
              <Textarea
                placeholder="Describe how the issue was resolved..."
                rows={4}
                value={resolution}
                onChange={(e) => setResolution(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label>Photos of Resolved Issue (Max 3)</Label>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => document.getElementById("resolve-upload")?.click()}
                  disabled={resolvedImages.length >= 3}
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Photos
                </Button>
                <input
                  id="resolve-upload"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>
              
              {resolvedImages.length > 0 && (
                <div className="flex gap-2 mt-2">
                  {resolvedImages.map((img, i) => (
                    <div key={i} className="relative">
                      <img src={img} alt="" className="w-20 h-20 object-cover rounded-lg" />
                      <button
                        type="button"
                        onClick={() => setResolvedImages(prev => prev.filter((_, idx) => idx !== i))}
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
              <Button variant="outline" className="flex-1" onClick={() => setShowResolveDialog(false)}>
                Cancel
              </Button>
              <Button variant="success" className="flex-1" onClick={handleResolve} disabled={!resolution}>
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Mark as Resolved
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminDashboard;
