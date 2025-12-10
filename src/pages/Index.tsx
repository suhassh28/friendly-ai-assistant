import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  MessageSquare, 
  Shield, 
  Zap, 
  Users, 
  CheckCircle2, 
  ArrowRight,
  Wrench,
  Droplets,
  Wifi,
  Sparkles,
  Bot,
  BarChart3,
  Clock,
  HeadphonesIcon
} from "lucide-react";

const Index = () => {
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);

  const features = [
    {
      icon: Bot,
      title: "AI-Powered Categorization",
      description: "Automatically categorizes complaints using advanced NLP to route issues to the right department instantly."
    },
    {
      icon: Zap,
      title: "Real-Time Tracking",
      description: "Track your complaint status live from submission to resolution with photo updates."
    },
    {
      icon: BarChart3,
      title: "Smart Analytics",
      description: "Comprehensive dashboards for admins to monitor performance and generate reports."
    },
    {
      icon: Clock,
      title: "Resolution Prediction",
      description: "AI predicts estimated resolution time based on historical data and workload."
    }
  ];

  const categories = [
    { icon: Zap, label: "Electricity", color: "from-yellow-400 to-orange-500" },
    { icon: Droplets, label: "Water/Plumbing", color: "from-blue-400 to-cyan-500" },
    { icon: Wifi, label: "WiFi/Network", color: "from-purple-400 to-pink-500" },
    { icon: Sparkles, label: "Cleanliness", color: "from-green-400 to-emerald-500" },
    { icon: Wrench, label: "Maintenance", color: "from-gray-400 to-slate-500" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-card">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-heading font-bold text-xl">ComplaintResolver</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/help" className="text-muted-foreground hover:text-foreground transition-colors">
              Help Center
            </Link>
            <Link to="/auth">
              <Button variant="outline" size="sm">Sign In</Button>
            </Link>
            <Link to="/auth?mode=register">
              <Button variant="gradient" size="sm">Get Started</Button>
            </Link>
          </nav>
          <Link to="/auth" className="md:hidden">
            <Button variant="gradient" size="sm">Sign In</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-5" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse-slow" />
        
        <div className="container mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 animate-fade-in">
            <Bot className="w-4 h-4" />
            AI-Powered Smart Resolution
          </div>
          
          <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-slide-up">
            Report Issues.{" "}
            <span className="gradient-text">Get Solutions.</span>
            <br />Fast & Smart.
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: "0.1s" }}>
            An intelligent complaint management system for colleges and hostels. 
            AI automatically categorizes and routes your complaints to the right department.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <Link to="/auth?mode=register">
              <Button variant="gradient" size="xl" className="w-full sm:w-auto">
                Submit a Complaint
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/admin/login">
              <Button variant="outline" size="xl" className="w-full sm:w-auto">
                <Shield className="w-5 h-5" />
                Admin Portal
              </Button>
            </Link>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap justify-center gap-3 mt-12 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            {categories.map((cat, i) => (
              <div 
                key={i}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border shadow-sm hover:shadow-soft transition-all cursor-default"
              >
                <div className={`w-6 h-6 rounded-full bg-gradient-to-r ${cat.color} flex items-center justify-center`}>
                  <cat.icon className="w-3 h-3 text-white" />
                </div>
                <span className="text-sm font-medium">{cat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-muted/50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              Why Choose Our System?
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Built with cutting-edge AI technology to make complaint resolution faster, smarter, and transparent.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <div
                key={i}
                className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 hover:shadow-elevated transition-all duration-300 cursor-default"
                onMouseEnter={() => setHoveredFeature(i)}
                onMouseLeave={() => setHoveredFeature(null)}
              >
                <div className={`w-12 h-12 rounded-xl mb-4 flex items-center justify-center transition-all duration-300 ${
                  hoveredFeature === i ? "gradient-bg" : "bg-primary/10"
                }`}>
                  <feature.icon className={`w-6 h-6 transition-colors ${
                    hoveredFeature === i ? "text-primary-foreground" : "text-primary"
                  }`} />
                </div>
                <h3 className="font-heading font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Simple 4-step process from complaint to resolution
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: 1, title: "Submit", desc: "File your complaint with photos and description" },
              { step: 2, title: "AI Analyzes", desc: "Our AI categorizes and assigns to the right team" },
              { step: 3, title: "Track Live", desc: "Monitor real-time progress with updates" },
              { step: 4, title: "Resolved", desc: "Get solution details and rate the service" }
            ].map((item, i) => (
              <div key={i} className="relative text-center">
                <div className="w-16 h-16 rounded-full gradient-bg flex items-center justify-center mx-auto mb-4 shadow-soft">
                  <span className="font-heading font-bold text-2xl text-primary-foreground">{item.step}</span>
                </div>
                {i < 3 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary/50 to-transparent" />
                )}
                <h3 className="font-heading font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0 gradient-hero opacity-90" />
            <div className="relative z-10 px-8 py-16 text-center text-primary-foreground">
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
                Ready to Streamline Complaint Management?
              </h2>
              <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
                Join hundreds of colleges and hostels using our AI-powered system for faster resolutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/auth?mode=register">
                  <Button variant="secondary" size="xl">
                    Start for Free
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/help">
                  <Button variant="ghost" size="xl" className="text-primary-foreground hover:bg-primary-foreground/10">
                    <HeadphonesIcon className="w-5 h-5" />
                    Contact Support
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-border">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
                <MessageSquare className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-heading font-bold">ComplaintResolver</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <Link to="/help" className="hover:text-foreground transition-colors">Help Center</Link>
              <Link to="/help#faq" className="hover:text-foreground transition-colors">FAQs</Link>
              <span>© 2024 All rights reserved</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
