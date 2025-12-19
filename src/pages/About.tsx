import { Layout } from "@/components/Layout";
import { AnimatedSection } from "@/components/Section";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Target, Shield, Users } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Australian-First",
    description:
      "Built specifically for Australian law firms with Australian date formats, terminology, and legal requirements. Not a global platform adapted for Australia—purpose-built from day one.",
  },
  {
    icon: Shield,
    title: "Security by Design",
    description:
      "Database-level tenant isolation, immutable audit logs, and Australian data residency. Security architecture is foundational, not bolted on.",
  },
  {
    icon: Users,
    title: "AI-Native",
    description:
      "AI capabilities built in from the start—document summaries, entity extraction, privilege detection—not legacy tools with AI added as an afterthought.",
  },
];

export default function About() {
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
              About Gavel
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl">
              An AI-powered eDiscovery platform built from the ground up for Australian legal practice.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Gavel Exists */}
      <AnimatedSection>
        <div className="max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-6">
            Why Gavel exists
          </h2>
          <div className="prose-gavel text-lg">
            <p>
              Australian litigation teams face unique challenges. Discovery requirements differ from
              other jurisdictions. Court expectations are specific. Data sovereignty matters. And yet,
              most eDiscovery tools available in Australia are adapted from overseas platforms that
              don't quite fit.
            </p>
            <p>
              Gavel was created to address this gap—a platform designed from the start for the
              Australian legal environment, built around how Australian firms actually conduct
              discovery, and operated with the security and data residency requirements that matter to
              Australian clients.
            </p>
            <p>
              We believe discovery technology should reduce complexity, not add to it. It should give
              litigation teams clarity and control, not more things to worry about. And it should be
              defensible by design, so you can focus on the substance of matters rather than
              explaining your tools.
            </p>
          </div>
        </div>
      </AnimatedSection>

      {/* Values */}
      <AnimatedSection className="bg-muted/30">
        <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-12">
          Our approach
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              className="card-gavel"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center mb-4">
                <value.icon className="w-6 h-6 text-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">{value.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </AnimatedSection>

      {/* Design Philosophy */}
      <AnimatedSection>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-6">
              Design philosophy
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-foreground mb-2">Clarity over complexity</h3>
                <p className="text-muted-foreground">
                  Discovery is complex enough. Our interface is designed to reduce cognitive load,
                  not add to it. Every feature earns its place through real utility.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Defensibility by design</h3>
                <p className="text-muted-foreground">
                  Every workflow is built with defensibility in mind. Audit trails, chain of custody,
                  and processing verification are not optional extras—they're core to how Gavel works.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Security as foundation</h3>
                <p className="text-muted-foreground">
                  Security architecture is designed before features, not bolted on after.
                  Multi-tenancy, encryption, and access controls are fundamental to the platform.
                </p>
              </div>
            </div>
          </div>
          <div className="card-gavel p-8 md:p-12 bg-muted/30">
            <blockquote className="text-xl md:text-2xl font-medium text-foreground leading-relaxed">
              "Discovery technology should reduce complexity, not add to it."
            </blockquote>
          </div>
        </div>
      </AnimatedSection>

      {/* Australian Focus */}
      <AnimatedSection className="bg-muted/30">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-6">
            Committed to the Australian legal market
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Gavel is built and operated in Australia, for Australian law firms. Our data stays in
            Australia. Our support is Australian-based. And our product roadmap is driven by the needs
            of Australian litigation practitioners.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            We're not a global platform trying to serve every market. We're focused on doing one thing
            well: providing Australian firms with discovery technology that actually fits how they work.
          </p>
        </div>
      </AnimatedSection>

      {/* CTA */}
      <AnimatedSection>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-4">
            Let's discuss your discovery needs
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            We'd be happy to show you how Gavel can work for your firm.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact">
              <Button variant="hero" size="lg">
                Get in Touch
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
