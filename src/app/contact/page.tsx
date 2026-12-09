import type { Metadata } from "next";
import { MapPin, Phone, Mail, Globe } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { FadeIn } from "@/components/common/FadeIn";
import { ContactForm } from "@/components/contact/ContactForm";
import { DynamicMap } from "@/components/contact/DynamicMap";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Idea Focus. Located in Accra, Ghana. Reach us by phone, email, or through our contact form.",
};

export default function ContactPage() {
  const contactItems = [
    {
      icon: MapPin,
      label: "Address",
      value: siteConfig.contact.address,
    },
    {
      icon: Phone,
      label: "Phone",
      value: siteConfig.contact.phone,
      href: `tel:${siteConfig.contact.phone.replace(/\s/g, "")}`,
    },
    {
      icon: Mail,
      label: "Email",
      value: siteConfig.contact.email,
      href: `mailto:${siteConfig.contact.email}`,
    },
    {
      icon: Globe,
      label: "Website",
      value: siteConfig.contact.website,
      href: `https://${siteConfig.contact.website}`,
    },
  ];

  return (
    <>
      <PageHero title="Contact Us" breadcrumb="Contact" />

      {/* Contact info bar */}
      <section className="py-6 md:py-10 bg-slate-50 border-b border-slate-200">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {contactItems.map((item) => (
              <div key={item.label} className="flex items-start gap-3">
                <item.icon
                  size={20}
                  className="text-primary-600 mt-0.5 shrink-0"
                />
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-sm text-slate-900 hover:text-primary-600 transition-colors"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-sm text-slate-900">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Form + Map */}
      <section className="py-12 md:py-16 lg:py-24">
        <Container>
          <FadeIn>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 mb-4 md:mb-6 font-[family-name:var(--font-heading)]">
                  Send us a message
                </h2>
                <ContactForm />
              </div>
              <div className="min-h-[300px] sm:min-h-[400px]">
                <DynamicMap />
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
