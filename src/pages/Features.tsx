import { Layout } from "@/components/Layout";
import { AnimatedSection, SectionHeader } from "@/components/Section";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Upload,
  Search,
  FileText,
  FolderOutput,
  Users,
  BarChart3,
  ArrowRight,
  Check,
} from "lucide-react";

const featureSections = [
  {
    id: "document-processing",
    icon: Upload,
    title: "Document Processing",
    description:
      "Automated document processing pipeline designed to handle the common file types encountered in Australian litigation.",
    features: [
      "Office documents (Word, Excel, PowerPoint)",
      "PDF processing including image-based PDFs with OCR",
      "Image formats (JPEG, PNG, TIFF, BMP) with text extraction",
      "Email parsing with headers, attachments, and threading",
      "Automatic metadata extraction and preservation",
      "Chunked uploads for large files with verification",
    ],
    benefits:
      "Reduce processing time with automated text extraction and metadata preservation across your document set.",
  },
  {
    id: "ai-analysis",
    icon: FileText,
    title: "AI-Powered Analysis",
    description:
      "Built-in AI capabilities to accelerate document review and surface key information automatically.",
    features: [
      "AI-generated document summaries",
      "Entity extraction (people, organisations, places, dates)",
      "Privilege and risk detection with AI flagging",
      "Automated category suggestions",
      "Chronology generation from extracted dates",
      "Key date extraction and normalisation",
    ],
    benefits:
      "Leverage AI to reduce manual review time and ensure critical documents aren't missed.",
  },
  {
    id: "search-discovery",
    icon: Search,
    title: "Full-Text Search",
    description:
      "Fast, powerful search capabilities to find relevant documents across your entire matter.",
    features: [
      "Full-text search across document content and metadata",
      "Filter by date range, document type, and custodian",
      "Saved searches for repeated queries",
      "Search term highlighting",
      "Export search results with complete audit trail",
      "Fast indexing powered by modern search technology",
    ],
    benefits:
      "Quickly locate relevant documents with comprehensive search history for defensibility.",
  },
  {
    id: "review-workspace",
    icon: FileText,
    title: "Review Workspace",
    description:
      "Purpose-built review interface designed for efficient document analysis and coding.",
    features: [
      "Clean document viewer with multiple panes",
      "Customisable coding panels and issue tags",
      "Bulk coding operations",
      "Privilege designation workflows",
      "PDF redaction tools",
      "Binder organisation for key documents",
    ],
    benefits:
      "Accelerate review cycles with an interface built specifically for legal document review.",
  },
  {
    id: "production",
    icon: FolderOutput,
    title: "Production & Export",
    description:
      "Generate discovery outputs and trial bundles aligned with Australian court requirements.",
    features: [
      "Discovery reference numbering",
      "PDF production with redactions applied",
      "Load file generation for receiving parties",
      "Trial bundle creation",
      "Export in common formats",
      "Complete production audit trail",
    ],
    benefits:
      "Produce documents confidently with defensible numbering and complete records of what was produced.",
  },
  {
    id: "client-portal",
    icon: Users,
    title: "Client Portal",
    description:
      "Secure, white-label portal for clients to upload documents directly to their matters.",
    features: [
      "Branded upload portals with firm customisation",
      "Secure access codes for each matter",
      "Drag-and-drop document upload",
      "Chunked uploads for large files",
      "Upload verification and confirmation",
      "Role-based access control",
    ],
    benefits:
      "Streamline document collection from clients with a secure, professional portal experience.",
  },
];

export default function Features() {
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
              AI-powered eDiscovery features for Australian law firms
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl">
              Document processing, AI-assisted review, and production tools—designed from the ground up 
              for Australian litigation teams with complete data isolation and Australian data residency.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Feature Sections */}
      {featureSections.map((section, index) => (
        <AnimatedSection
          key={section.id}
          id={section.id}
          className={index % 2 === 1 ? "bg-muted/30" : ""}
          delay={0.1}
        >
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className={index % 2 === 1 ? "lg:order-2" : ""}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center">
                  <section.icon className="w-6 h-6 text-foreground" />
                </div>
                <h2 className="text-2xl md:text-3xl font-semibold text-foreground">
                  {section.title}
                </h2>
              </div>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {section.description}
              </p>
              <ul className="space-y-3 mb-6">
                {section.features.map((feature, featureIndex) => (
                  <motion.li
                    key={featureIndex}
                    className="flex items-start gap-3"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: featureIndex * 0.05 }}
                  >
                    <Check className="w-5 h-5 text-foreground shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </motion.li>
                ))}
              </ul>
              <p className="text-sm font-medium text-foreground bg-muted/50 p-4 rounded-lg border border-border">
                {section.benefits}
              </p>
            </div>
            <div className={index % 2 === 1 ? "lg:order-1" : ""}>
              <div className="card-gavel p-8 bg-muted/30">
                <div className="aspect-[4/3] bg-secondary/50 rounded-lg flex items-center justify-center">
                  <section.icon className="w-20 h-20 text-muted-foreground/50" />
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      ))}

      {/* CTA */}
      <AnimatedSection className="bg-muted/30">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-4">
            See Gavel in action
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Request a demo to explore how these features work for your firm.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact">
              <Button variant="hero" size="lg">
                Request a Demo
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
            <Link to="/security">
              <Button variant="outline" size="lg">
                Security Overview
              </Button>
            </Link>
          </div>
        </div>
      </AnimatedSection>
    </Layout>
  );
}
