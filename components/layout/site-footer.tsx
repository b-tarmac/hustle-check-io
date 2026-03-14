import Link from "next/link";
import { BRAND } from "@/lib/content/brand";

const productLinks = [
  { href: "/simulators", label: "Simulators" },
  { href: "/simulators/saas", label: "SaaS Simulator" },
  { href: "/simulators/agency", label: "Agency Simulator" },
  { href: "/simulators/ecommerce", label: "E-commerce Simulator" },
  { href: "/simulators/info-products", label: "Info Products Simulator" },
  { href: "/simulators/newsletter", label: "Newsletter Simulator" },
  { href: "/simulators#pro", label: "Pro Upgrade" },
];

const legalLinks = [
  { href: "/legal/privacy", label: "Privacy Policy" },
  { href: "/legal/terms", label: "Terms of Use" },
  { href: "/legal/affiliate-disclosure", label: "Affiliate Disclosure" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <Link href="/" className="font-semibold">
              {BRAND.name}
            </Link>
            <p className="mt-2 text-sm text-slate-600">
              {BRAND.secondaryHook}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900">Product</h4>
            <ul className="mt-4 space-y-2">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-600 hover:text-slate-900"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900">Legal</h4>
            <ul className="mt-4 space-y-2">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-600 hover:text-slate-900"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-8 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} {BRAND.name} — {BRAND.disclaimer}
        </div>
      </div>
    </footer>
  );
}
