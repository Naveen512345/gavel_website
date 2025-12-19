import { Layout } from "@/components/Layout";
import { AnimatedSection } from "@/components/Section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firmName: "",
    name: "",
    email: "",
    phone: "",
    mattersPerYear: "",
    message: "",
    requestDemo: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: "Message sent",
      description: "Thank you for your interest. We'll be in touch shortly.",
    });

    setFormData({
      firmName: "",
      name: "",
      email: "",
      phone: "",
      mattersPerYear: "",
      message: "",
      requestDemo: false,
    });
    setIsSubmitting(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-12 md:pt-20">
        <div className="container-wide">
          <motion.div
            className="max-w-3xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground leading-tight">
              Request a demo of Gavel eDiscovery
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl">
              Tell us about your firm and your eDiscovery needs. We'll show you how Gavel's AI-powered 
              platform can streamline your document discovery workflow.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form */}
      <AnimatedSection>
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firmName">
                    Firm Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="firmName"
                    name="firmName"
                    value={formData.firmName}
                    onChange={handleChange}
                    required
                    placeholder="Your firm name"
                    className="bg-card"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="bg-card"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="email">
                    Email <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="you@firm.com.au"
                    className="bg-card"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+61"
                    className="bg-card"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="mattersPerYear">Estimated matters per year</Label>
                <select
                  id="mattersPerYear"
                  name="mattersPerYear"
                  value={formData.mattersPerYear}
                  onChange={handleChange}
                  className="flex h-10 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <option value="">Select an option</option>
                  <option value="1-10">1-10 matters</option>
                  <option value="11-50">11-50 matters</option>
                  <option value="51-100">51-100 matters</option>
                  <option value="100+">100+ matters</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your discovery requirements..."
                  rows={5}
                  className="bg-card resize-none"
                />
              </div>

              <div className="flex items-center space-x-3">
                <Checkbox
                  id="requestDemo"
                  checked={formData.requestDemo}
                  onCheckedChange={(checked) =>
                    setFormData((prev) => ({ ...prev, requestDemo: checked === true }))
                  }
                />
                <Label htmlFor="requestDemo" className="text-sm text-muted-foreground cursor-pointer">
                  I'd like to request a demo of Gavel
                </Label>
              </div>

              <Button variant="hero" size="lg" type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Get in Touch"}
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="card-gavel">
              <h3 className="font-semibold text-foreground mb-4">Contact Information</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Email</p>
                    <a
                      href="mailto:hello@gavel.au"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      hello@gavel.au
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Phone</p>
                    <p className="text-sm text-muted-foreground">Available on request</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Location</p>
                    <p className="text-sm text-muted-foreground">Australia</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="card-gavel">
              <h3 className="font-semibold text-foreground mb-4">What to expect</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-foreground shrink-0 mt-2" />
                  <span>Initial response within 1 business day</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-foreground shrink-0 mt-2" />
                  <span>Discovery of your requirements and workflows</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-foreground shrink-0 mt-2" />
                  <span>Personalised demo tailored to your practice</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-foreground shrink-0 mt-2" />
                  <span>No pressure, no aggressive follow-ups</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </Layout>
  );
}
