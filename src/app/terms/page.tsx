import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for the Idea Focus website.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero title="Terms & Conditions" />

      <section className="py-12 md:py-16 lg:py-24">
        <Container>
          <div className="prose prose-slate max-w-3xl mx-auto">
            <p className="text-sm text-slate-500 mb-8">
              Last updated: December 2024
            </p>

            <h2 className="text-xl font-semibold text-slate-900 mt-8 mb-4 font-[family-name:var(--font-heading)]">
              1. Acceptance of Terms
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              By accessing and using the Idea Focus website, you accept and agree
              to be bound by these terms and conditions. If you do not agree to
              these terms, please do not use this website.
            </p>

            <h2 className="text-xl font-semibold text-slate-900 mt-8 mb-4 font-[family-name:var(--font-heading)]">
              2. Use of Website
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              This website is provided for informational purposes about Idea
              Focus and its programs. You agree to use this website only for lawful
              purposes and in a manner that does not infringe upon the rights of
              others or restrict their use of the website.
            </p>

            <h2 className="text-xl font-semibold text-slate-900 mt-8 mb-4 font-[family-name:var(--font-heading)]">
              3. Intellectual Property
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              All content on this website, including text, images, logos, and
              design elements, is the property of Idea Focus unless otherwise
              stated. You may not reproduce, distribute, or use any content from
              this website without prior written permission from Idea Focus.
            </p>

            <h2 className="text-xl font-semibold text-slate-900 mt-8 mb-4 font-[family-name:var(--font-heading)]">
              4. User Submissions
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              When you submit information through our contact or volunteer
              forms, you grant Idea Focus the right to use that information for
              the purpose of responding to your inquiry or processing your
              application. We will handle your information in accordance with
              our Privacy Policy.
            </p>

            <h2 className="text-xl font-semibold text-slate-900 mt-8 mb-4 font-[family-name:var(--font-heading)]">
              5. Disclaimer
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              This website is provided on an &quot;as is&quot; basis. Idea Focus
              makes no warranties, expressed or implied, regarding the accuracy,
              completeness, or reliability of the information presented on this
              website. Idea Focus reserves the right to modify or update content
              at any time without prior notice.
            </p>

            <h2 className="text-xl font-semibold text-slate-900 mt-8 mb-4 font-[family-name:var(--font-heading)]">
              6. Limitation of Liability
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              Idea Focus shall not be held liable for any damages arising from the
              use or inability to use this website, including but not limited to
              direct, indirect, incidental, or consequential damages.
            </p>

            <h2 className="text-xl font-semibold text-slate-900 mt-8 mb-4 font-[family-name:var(--font-heading)]">
              7. External Links
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              This website may contain links to external websites. Idea Focus is
              not responsible for the content, privacy practices, or terms of
              any third-party websites.
            </p>

            <h2 className="text-xl font-semibold text-slate-900 mt-8 mb-4 font-[family-name:var(--font-heading)]">
              8. Governing Law
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              These terms and conditions are governed by and construed in
              accordance with the laws of the Republic of Ghana. Any disputes
              arising from the use of this website shall be subject to the
              exclusive jurisdiction of the courts of Ghana.
            </p>

            <h2 className="text-xl font-semibold text-slate-900 mt-8 mb-4 font-[family-name:var(--font-heading)]">
              9. Changes to Terms
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              Idea Focus reserves the right to update these terms at any time.
              Changes will be posted on this page with an updated revision date.
              Continued use of the website after changes constitutes acceptance
              of the updated terms.
            </p>

            <h2 className="text-xl font-semibold text-slate-900 mt-8 mb-4 font-[family-name:var(--font-heading)]">
              10. Contact
            </h2>
            <p className="text-slate-600 leading-relaxed">
              For questions about these terms, contact us at{" "}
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
