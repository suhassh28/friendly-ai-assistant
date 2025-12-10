import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { 
  MessageSquare, 
  ArrowLeft, 
  Search, 
  Mail, 
  Phone, 
  MapPin,
  Clock,
  HelpCircle,
  FileText,
  Video,
  ExternalLink,
  Zap,
  Droplets,
  Wifi,
  Wrench,
  Sparkles
} from "lucide-react";

const HelpCenter = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const faqs = [
    {
      category: "General",
      questions: [
        {
          q: "How do I submit a complaint?",
          a: "To submit a complaint, log in to your student account and click on 'New Complaint'. Fill in the details about your issue, optionally upload photos, and submit. Our AI will automatically categorize and route your complaint to the right department."
        },
        {
          q: "How long does it take to resolve a complaint?",
          a: "Resolution time varies by issue type. Electrical emergencies are typically addressed within 2-4 hours, plumbing issues within 4-6 hours, and general maintenance within 24-48 hours. You can track your complaint status in real-time from your dashboard."
        },
        {
          q: "Can I track my complaint status?",
          a: "Yes! Once you submit a complaint, you can track its status from your dashboard. You'll see if it's Pending, In Progress, or Resolved. You'll also receive notifications when there are updates."
        },
        {
          q: "What happens after my complaint is resolved?",
          a: "Once resolved, you'll be able to see the resolution details and photos (if any) in your dashboard. You can also rate the service quality, which helps us improve our response."
        }
      ]
    },
    {
      category: "Account & Login",
      questions: [
        {
          q: "How do I create an account?",
          a: "Click on 'Get Started' or 'Register' on the homepage. Enter your college email, select your hostel and block, set a password, and you're ready to go. You can also sign up with your Google account."
        },
        {
          q: "I forgot my password. How can I reset it?",
          a: "Click on 'Forgot Password' on the login page. Enter your registered email address, and we'll send you a password reset link. The link expires in 24 hours for security."
        },
        {
          q: "Can I change my room/hostel information?",
          a: "Yes, you can update your profile information from your account settings. If you've moved to a different hostel or room, make sure to update this so complaints are routed correctly."
        },
        {
          q: "What is a Special Admin ID?",
          a: "Special Admin IDs (OXNH01-OXNH10) are pre-assigned credentials for department administrators. If you're a staff member and need admin access, contact the IT department."
        }
      ]
    },
    {
      category: "Complaints",
      questions: [
        {
          q: "What types of issues can I report?",
          a: "You can report: Electrical issues (fans, lights, sockets), Water/Plumbing problems (leaks, no water, drainage), WiFi/Network issues, Cleanliness concerns, and General maintenance requests."
        },
        {
          q: "Can I upload photos with my complaint?",
          a: "Yes! You can upload up to 3 photos per complaint. Photos help the maintenance team understand the issue better and prepare the right tools before visiting."
        },
        {
          q: "How does the AI categorization work?",
          a: "Our system uses Natural Language Processing (NLP) to analyze your complaint description. It automatically identifies keywords and context to categorize the issue and assign it to the appropriate department."
        },
        {
          q: "Can I edit or delete a submitted complaint?",
          a: "You can add additional information to a pending complaint by contacting support. However, once a complaint is being processed, it cannot be deleted. Contact admin if you submitted something by mistake."
        }
      ]
    },
    {
      category: "Technical",
      questions: [
        {
          q: "The website is not loading properly. What should I do?",
          a: "Try refreshing the page, clearing your browser cache, or using a different browser. If the issue persists, check if the hostel WiFi is working or contact IT support."
        },
        {
          q: "I'm not receiving notification emails. Why?",
          a: "Check your spam/junk folder first. Make sure you've verified your email address. If you still don't receive emails, update your email in account settings or contact support."
        },
        {
          q: "Is my data secure?",
          a: "Yes, we use industry-standard encryption for all data. Your personal information is only visible to relevant administrators. We never share your data with third parties."
        }
      ]
    }
  ];

  const quickLinks = [
    { icon: FileText, label: "User Guide", desc: "Step-by-step instructions" },
    { icon: Video, label: "Video Tutorials", desc: "Watch how-to videos" },
    { icon: HelpCircle, label: "FAQ", desc: "Common questions answered" }
  ];

  const categoryIcons = {
    "Electricity": Zap,
    "Water/Plumbing": Droplets,
    "WiFi/Network": Wifi,
    "Maintenance": Wrench,
    "Cleanliness": Sparkles
  };

  const filteredFaqs = faqs.map(category => ({
    ...category,
    questions: category.questions.filter(
      q => q.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
           q.a.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-card border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back</span>
            </Link>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-heading font-bold text-xl">Help Center</span>
            </div>
          </div>
          <Link to="/auth">
            <Button variant="gradient" size="sm">Sign In</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-5" />
        <div className="container mx-auto text-center relative z-10">
          <h1 className="font-heading text-3xl md:text-5xl font-bold mb-4">
            How can we <span className="gradient-text">help you?</span>
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Search our knowledge base or browse frequently asked questions below.
          </p>
          
          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search for help..."
              className="pl-12 h-14 text-lg rounded-2xl shadow-soft"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-8 px-4 border-b border-border">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-4">
            {quickLinks.map((link, i) => (
              <Card key={i} className="hover:shadow-soft transition-shadow cursor-pointer">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <link.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{link.label}</h3>
                    <p className="text-sm text-muted-foreground">{link.desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 px-4" id="faq">
        <div className="container mx-auto max-w-4xl">
          <h2 className="font-heading text-2xl font-bold mb-8 text-center">
            Frequently Asked Questions
          </h2>
          
          {filteredFaqs.length === 0 ? (
            <Card className="p-8 text-center">
              <HelpCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No results found for "{searchQuery}"</p>
              <Button variant="link" onClick={() => setSearchQuery("")}>Clear search</Button>
            </Card>
          ) : (
            filteredFaqs.map((category, i) => (
              <div key={i} className="mb-8">
                <h3 className="font-heading font-semibold text-lg mb-4 text-primary">{category.category}</h3>
                <Accordion type="single" collapsible className="space-y-2">
                  {category.questions.map((faq, j) => (
                    <AccordionItem key={j} value={`${i}-${j}`} className="border rounded-xl px-4 data-[state=open]:shadow-soft">
                      <AccordionTrigger className="hover:no-underline py-4">
                        <span className="text-left font-medium">{faq.q}</span>
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground pb-4">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 px-4 bg-muted/50">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-8">
            <h2 className="font-heading text-2xl font-bold mb-2">Still need help?</h2>
            <p className="text-muted-foreground">Our support team is here to assist you.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-semibold mb-2">Email Support</h3>
                <p className="text-sm text-muted-foreground mb-3">Get help via email</p>
                <a href="mailto:support@college.edu" className="text-primary hover:underline text-sm font-medium">
                  support@college.edu
                </a>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-semibold mb-2">Phone Support</h3>
                <p className="text-sm text-muted-foreground mb-3">Call us directly</p>
                <a href="tel:+911234567890" className="text-primary hover:underline text-sm font-medium">
                  +91 123 456 7890
                </a>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-semibold mb-2">Office Hours</h3>
                <p className="text-sm text-muted-foreground mb-3">When we're available</p>
                <p className="text-sm font-medium">Mon-Sat: 9AM - 6PM</p>
              </CardContent>
            </Card>
          </div>
          
          <Card className="mt-8">
            <CardContent className="p-6 flex flex-col md:flex-row items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div className="text-center md:text-left flex-1">
                <h3 className="font-semibold mb-1">Administrative Office</h3>
                <p className="text-sm text-muted-foreground">
                  Room 101, Administration Building, College Campus, City - 123456
                </p>
              </div>
              <Button variant="outline" size="sm">
                Get Directions
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          <p>© 2024 ComplaintResolver. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default HelpCenter;
