import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for the Idea Focus website.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" />

      <section className="py-12 md:py-16 lg:py-24">
        <Container>
          <div className="prose prose-slate max-w-3xl mx-auto">
            <p className="text-sm text-slate-500 mb-8">
              Last updated: December 2024
            </p>

            <h2 className="text-xl font-semibold text-slate-900 mt-8 mb-4 font-[family-name:var(--font-heading)]">
              1. Information We Collect
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              When you use our contact or volunteer forms, we collect the
              information you provide: your name, email address, and message
              content. We do not collect any information automatically beyond
              what is essential for the website to function.
            </p>

            <h2 className="text-xl font-semibold text-slate-900 mt-8 mb-4 font-[family-name:var(--font-heading)]">
              2. How We Use Your Information
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              Information submitted through our forms is used solely to respond
              to your inquiries or to process your volunteer application. We do
              not sell, trade, or share your personal information with third
              parties for marketing purposes.
            </p>

            <h2 className="text-xl font-semibold text-slate-900 mt-8 mb-4 font-[family-name:var(--font-heading)]">
              3. Third-Party Services
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              Our website uses the following third-party services:
            </p>
            <ul className="list-disc pl-6 text-slate-600 mb-4 space-y-2">
              <li>
                <strong>Formspree</strong> for form submission processing. Data
                submitted through our forms is processed by Formspree in
                accordance with their privacy policy.
              </li>
              <li>
                <strong>OpenStreetMap</strong> for map tiles on our contact page.
                Map tile requests are made to OpenStreetMap servers.
              </li>
              <li>
                <strong>Vercel</strong> for website hosting and delivery.
              </li>
            </ul>

            <h2 className="text-xl font-semibold text-slate-900 mt-8 mb-4 font-[family-name:var(--font-heading)]">
              4. Cookies
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              This website does not use tracking cookies or analytics. Only
              essential cookies required for the website to function may be set
              by our hosting provider.
            </p>

            <h2 className="text-xl font-semibold text-slate-900 mt-8 mb-4 font-[family-name:var(--font-heading)]">
              5. Data Retention
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              Form submissions are retained only as long as necessary to respond
              to your inquiry. You may request deletion of your data at any time
              by contacting us.
            </p>

            <h2 className="text-xl font-semibold text-slate-900 mt-8 mb-4 font-[family-name:var(--font-heading)]">
              6. Your Rights
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              You have the right to request access to, correction of, or
              deletion of your personal data. To exercise these rights, contact
              us at{" "}
              <a
                href="mailto:info@focusnotel.com"
                className="text-primary-600 hover:text-primary-700"
              >
                info@focusnotel.com
              </a>
              .
            </p>

            <h2 className="text-xl font-semibold text-slate-900 mt-8 mb-4 font-[family-name:var(--font-heading)]">
              7. Changes to This Policy
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              We may update this privacy policy from time to time. Any changes
              will be posted on this page with an updated revision date.
            </p>

            <h2 className="text-xl font-semibold text-slate-900 mt-8 mb-4 font-[family-name:var(--font-heading)]">
              8. Contact
            </h2>
            <p className="text-slate-600 leading-relaxed">
              If you have questions about this privacy policy, please contact us
              at{" "}
              <a
                href="mailto:info@focusnotel.com"
                className="text-primary-600 hover:text-primary-700"
              >
                info@focusnotel.com
              </a>{" "}
              or call{" "}
              <a
                href="tel:+233598595628"
                className="text-primary-600 hover:text-primary-700"
              >
                +233 59 859 5628
              </a>
              .
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
