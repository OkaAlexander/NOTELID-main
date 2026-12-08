import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { footerLinks } from "@/data/navigation";
import { Container } from "./Container";
import { SocialLinks } from "@/components/common/SocialLinks";
import { CopyrightYear } from "./CopyrightYear";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <Container className="py-10 md:py-16">
        <div className="grid grid-cols-1 gap-8 md:gap-10 md:grid-cols-3">
          {/* About */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 font-[family-name:var(--font-heading)]">
              {siteConfig.name}
            </h3>
            <p className="text-sm leading-relaxed text-slate-400 mb-6">
              A Ghana-based NGO training talented, creative young people in
              agriculture, entrepreneurship, and digital technology. We also
              provide basic needs to secondary and tertiary students to support
              their well-being.
            </p>
            <SocialLinks />
          </div>

          {/* Site Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 font-[family-name:var(--font-heading)]">
              Site Links
            </h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 font-[family-name:var(--font-heading)]">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary-400 mt-0.5 shrink-0" />
                <span className="text-sm text-slate-400">
                  {siteConfig.contact.address}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-primary-400 mt-0.5 shrink-0" />
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                  className="text-sm text-slate-400 hover:text-white transition-colors"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-primary-400 mt-0.5 shrink-0" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-sm text-slate-400 hover:text-white transition-colors"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <Container className="py-6">
          <p className="text-center text-xs text-slate-500">
            &copy; <CopyrightYear /> NOTEL ID. All rights reserved.
          </p>
        </Container>
      </div>
    </footer>
  );
}
