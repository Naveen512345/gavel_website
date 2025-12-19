import { Layout } from "@/components/Layout";
import { AnimatedSection, SectionHeader } from "@/components/Section";
import { Button } from "@/components/ui/button";
import { ProcessStep } from "@/components/Cards";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Upload, Cog, FileSearch, FileOutput } from "lucide-react";

const steps = [
  {
    step: "1",
    icon: Upload,
    title: "Collect",
    description:
      "Secure document collection through white-label client portals. Gavel provides branded upload portals with secure access codes, allowing clients to upload documents directly to their matters. Every upload is verified and logged from the moment it enters the platform.",
    details: [
      "White-label client upload portals",
      "Secure access codes per matter",
      "Chunked uploads for large files",
      "Automatic verification and logging",
    ],
  },
  {
    step: "2",
    icon: Cog,
    title: "Process",
    description:
      "Documents are processed, indexed, and prepared for review. The processing pipeline handles Office documents, PDFs (including image-based with OCR), images, and emails—extracting text, preserving metadata, and generating consistent previews.",
    details: [
      "Office, PDF, image, and email support",
      "Automatic text extraction and OCR",
      "Metadata extraction and preservation",
      "Processing verification and reporting",
    ],
  },
  {
    step: "3",
    icon: FileSearch,
    title: "Review",
    description:
      "Teams review, organise, and code documents using a purpose-built interface. AI-powered features provide document summaries, entity extraction, and privilege risk detection. Full-text search, customisable coding panels, and bulk operations enable efficient review.",
    details: [
      "AI-assisted document analysis",
      "Customisable coding and tagging",
      "Privilege designation workflows",
      "Full-text search with filters",
    ],
  },
  {
    step: "4",
    icon: FileOutput,
    title: "Produce",
    description:
      "Generate discovery outputs aligned with Australian court requirements. Create productions with discovery reference numbering, apply redactions, and generate load files. Maintain complete records of what was produced and when.",
    details: [
      "Discovery reference numbering",
      "PDF redaction tools",
      "Load file generation",
      "Complete production audit trail",
    ],
  },
];

export default function HowItWorks() {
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
              How Gavel eDiscovery works
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl">
              A streamlined eDiscovery workflow from secure document collection through AI-assisted 
              review to production—designed for Australian law firms.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Overview */}
      <AnimatedSection className="bg-muted/30">
        <SectionHeader
          title="One platform, complete workflow"
          subtitle="Gavel brings together every stage of the discovery lifecycle in a single, integrated platform."
        />
        <div className="flex flex-col md:flex-row items-stretch justify-center gap-4 md:gap-0 max-w-4xl mx-auto">
          {["Collect", "Process", "Review", "Produce"].map((stage, index) => (
            <motion.div
              key={stage}
              className="flex-1 relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="card-gavel h-full text-center">
                <span className="text-5xl font-bold text-muted-foreground/20 mb-2 block">
                  {index + 1}
                </span>
                <h3 className="text-lg font-semibold text-foreground">{stage}</h3>
              </div>
              {index < 3 && (
                <div className="hidden md:block absolute top-1/2 -right-2 transform -translate-y-1/2 z-10">
                  <ArrowRight className="w-4 h-4 text-muted-foreground" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </AnimatedSection>

      {/* Detailed Steps */}
      {steps.map((step, index) => (
        <AnimatedSection key={step.step} className={index % 2 === 1 ? "bg-muted/30" : ""}>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className={index % 2 === 1 ? "lg:order-2" : ""}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold">
                  {step.step}
                </div>
                <h2 className="text-3xl md:text-4xl font-semibold text-foreground">
                  {step.title}
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-6">{step.description}</p>
              <ul className="space-y-3">
                {step.details.map((detail, detailIndex) => (
                  <motion.li
                    key={detailIndex}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: detailIndex * 0.1 }}
                  >
                    <div className="w-2 h-2 rounded-full bg-foreground" />
                    <span className="text-sm text-muted-foreground">{detail}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
            <div className={index % 2 === 1 ? "lg:order-1" : ""}>
              <div className="card-gavel p-8 md:p-12 bg-muted/30">
                <div className="aspect-[4/3] bg-secondary/50 rounded-lg flex items-center justify-center">
                  <step.icon className="w-20 h-20 text-muted-foreground/50" />
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      ))}

      {/* Integration */}
      <AnimatedSection>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-6">
            Fits your existing workflow
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Gavel is designed to complement your existing tools and processes. Whether you're
            transitioning from manual document handling or replacing another platform, we work with
            you to ensure a smooth transition with minimal disruption to your practice.
          </p>
          <div className="grid sm:grid-cols-3 gap-6">
            <div className="card-gavel text-center">
              <h3 className="font-semibold text-foreground mb-2">Onboarding Support</h3>
              <p className="text-sm text-muted-foreground">
                Dedicated onboarding assistance to get your team productive quickly.
              </p>
            </div>
            <div className="card-gavel text-center">
              <h3 className="font-semibold text-foreground mb-2">Training</h3>
              <p className="text-sm text-muted-foreground">
                Comprehensive training for all user levels, from paralegals to partners.
              </p>
            </div>
            <div className="card-gavel text-center">
              <h3 className="font-semibold text-foreground mb-2">Ongoing Support</h3>
              <p className="text-sm text-muted-foreground">
                Australian-based support team available during business hours.
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* CTA */}
      <AnimatedSection className="bg-muted/30">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-4">
            See the workflow in action
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Request a demo to see how Gavel can streamline discovery at your firm.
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
