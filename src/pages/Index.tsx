import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { AnimatedSection, SectionHeader } from "@/components/Section";
import { FeatureCard, ValueCard } from "@/components/Cards";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FileSearch,
  Shield,
  FileOutput,
  Upload,
  Search,
  Users,
  ClipboardList,
  Tags,
  Download,
  ArrowRight,
} from "lucide-react";

const coreValues = [
  {
    title: "AI-Powered Analysis",
    description:
      "Leverage AI for document summarisation, entity extraction, privilege detection, and automated categorisation to accelerate review.",
  },
  {
    title: "Complete Data Isolation",
    description:
      "Database-level tenant isolation with Row-Level Security, comprehensive audit trails, and Australian data residency by default.",
  },
  {
    title: "Built for Australian Practice",
    description:
      "Designed from the ground up for Australian law firms with Australian date formats, terminology, and court requirements.",
  },
];

const features = [
  {
    icon: Upload,
    title: "Document Processing & OCR",
    description: "Process Office documents, PDFs, images, and emails with automatic text extraction and metadata preservation.",
  },
  {
    icon: Search,
    title: "Full-Text Search",
    description: "Fast full-text search across all document content and metadata with saved searches and filters.",
  },
  {
    icon: Users,
    title: "White-Label Client Portal",
    description: "Branded upload portals with access codes for secure client document collection.",
  },
  {
    icon: ClipboardList,
    title: "Immutable Audit Logs",
    description: "Every action logged with timestamps and user identification for complete defensibility.",
  },
  {
    icon: Tags,
    title: "AI-Assisted Review",
    description: "AI-powered document summaries, entity extraction, and privilege risk detection to accelerate review.",
  },
  {
    icon: Download,
    title: "Production & Export",
    description: "Generate productions with discovery reference numbering, redactions, and load files.",
  },
];

const processSteps = [
  {
    label: "Collect",
    description: "Secure document upload via branded client portals with access codes",
  },
  {
    label: "Process",
    description: "Automatic text extraction, OCR, and metadata preservation",
  },
  {
    label: "Review",
    description: "AI-assisted review with coding, tagging, and privilege designation",
  },
  {
    label: "Produce",
    description: "Generate productions with numbering, redactions, and exports",
  },
];

export default function Index() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="min-h-[85vh] flex items-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[var(--hero-gradient)]" />
        <div className="container-wide relative z-10">
          <motion.div
            className="max-w-4xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-foreground leading-[1.1] tracking-tight">
              AI-powered eDiscovery for Australian law firms
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              A secure eDiscovery platform with AI-powered document analysis, complete data isolation, 
              and client collaboration portals—built from the ground up for Australian legal practice.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/contact">
                <Button variant="hero" size="lg">
                  Request a Demo
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
              <Link to="/features">
                <Button variant="outline" size="lg">
                  Explore Features
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Credibility Section */}
      <AnimatedSection className="bg-muted/30">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-6">
            Built for how Australian law firms actually work
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Purpose-built for Australian litigation and regulatory matters. Designed around real
            discovery workflows, not generic data tools. Focused on defensibility, auditability, and
            the control that litigation teams require.
          </p>
        </div>
      </AnimatedSection>

      {/* Core Values */}
      <AnimatedSection delay={0.1}>
        <SectionHeader
          title="Built for litigation teams"
          subtitle="Everything you need to manage document discovery from collection through to production."
        />
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {coreValues.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <ValueCard title={value.title} description={value.description} />
            </motion.div>
          ))}
        </div>
      </AnimatedSection>

      {/* Platform Lifecycle */}
      <AnimatedSection className="bg-muted/30" delay={0.1}>
        <SectionHeader title="One platform for the entire discovery lifecycle" />
        <div className="flex flex-col md:flex-row items-stretch justify-center gap-4 md:gap-0">
          {processSteps.map((step, index) => (
            <motion.div
              key={step.label}
              className="flex-1 relative"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div className="card-gavel h-full text-center">
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 block">
                  Step {index + 1}
                </span>
                <h3 className="text-xl font-semibold text-foreground mb-2">{step.label}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
              {index < processSteps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-2 transform -translate-y-1/2 z-10">
                  <ArrowRight className="w-4 h-4 text-muted-foreground" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </AnimatedSection>

      {/* Features Grid */}
      <AnimatedSection delay={0.1}>
        <SectionHeader
          title="Purpose-built capabilities"
          subtitle="Tools designed specifically for the demands of legal document discovery."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
            >
              <FeatureCard
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            </motion.div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link to="/features">
            <Button variant="outline" size="lg">
              View All Features
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>
      </AnimatedSection>

      {/* How It Works */}
      <AnimatedSection className="bg-muted/30" delay={0.1}>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-6">
              How Gavel works
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold shrink-0">
                  1
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Collect</h3>
                  <p className="text-muted-foreground text-sm">
                    Secure document collection through white-label client portals with access codes
                    and chunked uploads.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold shrink-0">
                  2
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Process</h3>
                  <p className="text-muted-foreground text-sm">
                    Automatic text extraction and OCR for Office documents, PDFs, images, and emails
                    with metadata preservation.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold shrink-0">
                  3
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Review & Produce</h3>
                  <p className="text-muted-foreground text-sm">
                    AI-assisted review with document summaries and entity extraction, then generate
                    productions with redactions and numbering.
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-8">
              <Link to="/how-it-works">
                <Button variant="outline">
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </div>
          </div>
          <div className="card-gavel p-8 md:p-12 bg-muted/50">
            <div className="aspect-video bg-secondary/50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <FileSearch className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground text-sm">Platform Interface</p>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Security Preview */}
      <AnimatedSection delay={0.1}>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1 card-gavel p-8 md:p-12 bg-muted/50">
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border">
                <Shield className="w-5 h-5 text-foreground" />
                <span className="text-sm font-medium text-foreground">Australian Data Residency</span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border">
                <Shield className="w-5 h-5 text-foreground" />
                <span className="text-sm font-medium text-foreground">End-to-End Encryption</span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border">
                <Shield className="w-5 h-5 text-foreground" />
                <span className="text-sm font-medium text-foreground">Immutable Audit Logs</span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border">
                <Shield className="w-5 h-5 text-foreground" />
                <span className="text-sm font-medium text-foreground">SOC 2 (Planned)</span>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-6">
              Security designed for legal discovery
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Built from the ground up with the security requirements of legal discovery in mind.
              Strong tenant isolation, comprehensive encryption, and complete audit trails ensure your
              client data remains protected and defensible.
            </p>
            <Link to="/security">
              <Button variant="outline">
                Security Overview
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </AnimatedSection>

      {/* Final CTA */}
      <AnimatedSection className="bg-muted/30" delay={0.1}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-4">
            Ready to simplify discovery at your firm?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            See how Gavel fits into your existing workflow.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact">
              <Button variant="hero" size="lg">
                Request a Demo
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
            <Link to="/features">
              <Button variant="outline" size="lg">
                Explore Features
              </Button>
            </Link>
          </div>
        </div>
      </AnimatedSection>
    </Layout>
  );
}
