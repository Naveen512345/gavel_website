import { Layout } from "@/components/Layout";
import { AnimatedSection } from "@/components/Section";
import { motion } from "framer-motion";

export default function Terms() {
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
              Terms of Service
            </h1>
            <p className="mt-4 text-muted-foreground">Last updated: December 2024</p>
          </motion.div>
        </div>
      </section>

      <AnimatedSection>
        <div className="max-w-3xl prose-gavel">
          <h2 className="text-2xl font-semibold text-foreground mb-4">1. Acceptance of Terms</h2>
          <p>
            By accessing or using the Gavel eDiscovery platform and website, you agree to be bound by
            these Terms of Service. If you do not agree to these terms, please do not use our
            services.
          </p>

          <h2 className="text-2xl font-semibold text-foreground mb-4 mt-8">2. Services</h2>
          <p>
            Gavel provides an eDiscovery platform designed for Australian law firms to manage
            document-heavy matters. Our services include document processing, review, and production
            capabilities.
          </p>

          <h2 className="text-2xl font-semibold text-foreground mb-4 mt-8">3. User Responsibilities</h2>
          <p>As a user of our services, you agree to:</p>
          <ul>
            <li>Provide accurate information when registering or contacting us</li>
            <li>Maintain the confidentiality of your account credentials</li>
            <li>Use the platform in compliance with applicable laws and regulations</li>
            <li>Not attempt to circumvent security measures or access controls</li>
          </ul>

          <h2 className="text-2xl font-semibold text-foreground mb-4 mt-8">4. Data Ownership</h2>
          <p>
            You retain all ownership rights to the documents and data you upload to the Gavel
            platform. We do not claim any ownership interest in your data.
          </p>

          <h2 className="text-2xl font-semibold text-foreground mb-4 mt-8">5. Confidentiality</h2>
          <p>
            We maintain strict confidentiality of all client data. Information uploaded to the
            platform is treated as confidential and is not shared with third parties except as
            required by law or as directed by you.
          </p>

          <h2 className="text-2xl font-semibold text-foreground mb-4 mt-8">6. Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by law, Gavel shall not be liable for any indirect,
            incidental, special, consequential, or punitive damages arising from your use of our
            services.
          </p>

          <h2 className="text-2xl font-semibold text-foreground mb-4 mt-8">7. Modifications</h2>
          <p>
            We reserve the right to modify these Terms of Service at any time. We will notify users
            of any material changes via email or through the platform.
          </p>

          <h2 className="text-2xl font-semibold text-foreground mb-4 mt-8">8. Governing Law</h2>
          <p>
            These Terms of Service are governed by the laws of Australia. Any disputes shall be
            resolved in the courts of Australia.
          </p>

          <h2 className="text-2xl font-semibold text-foreground mb-4 mt-8">9. Contact</h2>
          <p>
            For questions about these Terms of Service, please contact us at:
            <br />
            Email: legal@gavel.au
          </p>
        </div>
      </AnimatedSection>
    </Layout>
  );
}
