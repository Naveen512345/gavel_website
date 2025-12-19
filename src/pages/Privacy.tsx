import { Layout } from "@/components/Layout";
import { AnimatedSection } from "@/components/Section";
import { motion } from "framer-motion";

export default function Privacy() {
  return (
    <Layout>
      <section className="pt-12 md:pt-20">
        <div className="container-wide">
          <motion.div
            className="max-w-3xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-semibold text-foreground leading-tight">
              Privacy Policy
            </h1>
            <p className="mt-4 text-muted-foreground">Last updated: December 2024</p>
          </motion.div>
        </div>
      </section>

      <AnimatedSection>
        <div className="max-w-3xl prose-gavel">
          <h2 className="text-2xl font-semibold text-foreground mb-4">1. Introduction</h2>
          <p>
            Gavel ("we", "our", or "us") is committed to protecting the privacy of our users and
            clients. This Privacy Policy explains how we collect, use, disclose, and safeguard your
            information when you visit our website or use our eDiscovery platform.
          </p>

          <h2 className="text-2xl font-semibold text-foreground mb-4 mt-8">2. Information We Collect</h2>
          <p>We may collect information about you in a variety of ways, including:</p>
          <ul>
            <li>Personal information you provide directly (name, email, phone number, firm name)</li>
            <li>Information collected automatically (IP address, browser type, usage data)</li>
            <li>Documents and data uploaded to the platform for discovery purposes</li>
          </ul>

          <h2 className="text-2xl font-semibold text-foreground mb-4 mt-8">3. Use of Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Provide and maintain our eDiscovery services</li>
            <li>Respond to your inquiries and support requests</li>
            <li>Improve our platform and develop new features</li>
            <li>Comply with legal obligations</li>
          </ul>

          <h2 className="text-2xl font-semibold text-foreground mb-4 mt-8">4. Data Security</h2>
          <p>
            We implement appropriate technical and organisational measures to protect your personal
            information against unauthorised access, alteration, disclosure, or destruction. All data
            is encrypted at rest and in transit.
          </p>

          <h2 className="text-2xl font-semibold text-foreground mb-4 mt-8">5. Data Residency</h2>
          <p>
            All client data is stored and processed within Australia. We do not transfer personal
            information outside of Australia without explicit consent.
          </p>

          <h2 className="text-2xl font-semibold text-foreground mb-4 mt-8">6. Your Rights</h2>
          <p>
            You have the right to access, correct, or delete your personal information. To exercise
            these rights, please contact us at privacy@gavel.au.
          </p>

          <h2 className="text-2xl font-semibold text-foreground mb-4 mt-8">7. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy, please contact us at:
            <br />
            Email: privacy@gavel.au
          </p>
        </div>
      </AnimatedSection>
    </Layout>
  );
}
