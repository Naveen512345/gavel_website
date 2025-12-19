import { Layout } from "@/components/Layout";
import { AnimatedSection, SectionHeader } from "@/components/Section";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Shield,
  Lock,
  FileCheck,
  Users,
  Server,
  Eye,
  ArrowRight,
  Check,
  Clock,
} from "lucide-react";

const securityFeatures = [
  {
    icon: Server,
    title: "Australian Data Residency",
    description:
      "All data is stored and processed in Australian data centres (Sydney region). Your client data never leaves Australian borders, ensuring compliance with data sovereignty requirements.",
  },
  {
    icon: Lock,
    title: "Encryption In Transit",
    description:
      "TLS 1.3 minimum for all data in transit. Documents and data are protected as they move between your browser and our servers.",
  },
  {
    icon: Shield,
    title: "Database-Level Tenant Isolation",
    description:
      "PostgreSQL Row-Level Security (RLS) enforces complete data isolation at the database level. Each organisation's data is logically separated with database-enforced access controls.",
  },
  {
    icon: FileCheck,
    title: "Immutable Audit Logs",
    description:
      "Every action is logged with timestamps, user identification, and context. Audit logs are append-only and cannot be modified, ensuring complete defensibility.",
  },
  {
    icon: Users,
    title: "Access Controls & MFA",
    description:
      "Role-based access controls with granular permissions. Multi-factor authentication support with TOTP authenticator apps and backup codes.",
  },
  {
    icon: Eye,
    title: "Session Management",
    description:
      "Secure session handling with JWT authentication and refresh token rotation. Automatic session expiry and the ability to revoke sessions across devices.",
  },
];

const complianceRoadmap = [
  {
    title: "SOC 2 Type II",
    status: "Planned",
    description: "Independent audit of security, availability, and confidentiality controls.",
  },
  {
    title: "ISO 27001",
    status: "Planned",
    description: "International standard for information security management systems.",
  },
];

const securityPractices = [
  "Secure development lifecycle (SDLC)",
  "Input validation and CSRF protection",
  "Soft-delete patterns for data recovery",
  "Configurable data retention policies",
  "JWT with refresh token rotation",
  "Role-based permission framework (CASL)",
  "Comprehensive error handling",
  "Regular security reviews",
];

export default function Security() {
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
              eDiscovery security with Australian data residency
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl">
              Database-level tenant isolation, immutable audit logs, and Australian data residency.
              Your client data protected with security architecture designed for legal discovery.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Security Features Grid */}
      <AnimatedSection>
        <SectionHeader
          title="Enterprise security controls"
          subtitle="Comprehensive security measures to protect your most sensitive client data."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {securityFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="card-gavel"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </AnimatedSection>

      {/* Compliance Roadmap */}
      <AnimatedSection className="bg-muted/30">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-6">
              Compliance roadmap
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              We are committed to achieving industry-recognised certifications to provide independent
              validation of our security controls.
            </p>
            <div className="space-y-4">
              {complianceRoadmap.map((item, index) => (
                <motion.div
                  key={item.title}
                  className="card-gavel flex items-start gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-foreground">{item.title}</h3>
                      <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded">
                        {item.status}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-6">
              Security practices
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Our security program encompasses comprehensive policies and procedures to protect your
              data.
            </p>
            <ul className="space-y-3">
              {securityPractices.map((practice, index) => (
                <motion.li
                  key={index}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Check className="w-5 h-5 text-foreground shrink-0" />
                  <span className="text-sm text-muted-foreground">{practice}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </AnimatedSection>

      {/* Data Handling */}
      <AnimatedSection>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-6 text-center">
            Defensible data handling
          </h2>
          <p className="text-muted-foreground mb-8 leading-relaxed text-center">
            Every aspect of Gavel is designed with defensibility in mind, ensuring your discovery
            process can withstand scrutiny.
          </p>
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="card-gavel">
              <h3 className="font-semibold text-foreground mb-2">Chain of Custody</h3>
              <p className="text-sm text-muted-foreground">
                Complete chain of custody tracking from document collection through production,
                with cryptographic verification of document integrity.
              </p>
            </div>
            <div className="card-gavel">
              <h3 className="font-semibold text-foreground mb-2">Audit Trail Export</h3>
              <p className="text-sm text-muted-foreground">
                Export comprehensive audit logs in industry-standard formats for inclusion in
                affidavits and court filings.
              </p>
            </div>
            <div className="card-gavel">
              <h3 className="font-semibold text-foreground mb-2">Data Retention</h3>
              <p className="text-sm text-muted-foreground">
                Configurable retention policies aligned with legal hold requirements and firm
                policies, with secure deletion upon matter close.
              </p>
            </div>
            <div className="card-gavel">
              <h3 className="font-semibold text-foreground mb-2">Processing Verification</h3>
              <p className="text-sm text-muted-foreground">
                Detailed processing reports documenting file counts, exceptions, and deduplication
                for complete processing defensibility.
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* CTA */}
      <AnimatedSection className="bg-muted/30">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-4">
            Questions about security?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Our team is happy to discuss security requirements and provide detailed documentation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact">
              <Button variant="hero" size="lg">
                Contact Us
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
