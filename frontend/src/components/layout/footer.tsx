import Link from 'next/link';
import { Stethoscope, Mail, Phone, MapPin } from 'lucide-react';

const footerLinks = {
  Services: [
    { href: '/doctors', label: 'Find a Doctor' },
    { href: '/specialties', label: 'Specialties' },
    { href: '/how-it-works', label: 'How It Works' },
    { href: '/emergency', label: 'Emergency Info' },
  ],
  Company: [
    { href: '/about', label: 'About Us' },
    { href: '/careers', label: 'Careers' },
    { href: '/blog', label: 'Health Blog' },
    { href: '/contact', label: 'Contact Us' },
  ],
  Legal: [
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms of Service' },
    { href: '/hipaa', label: 'HIPAA Notice' },
  ],
};

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-teal-600 flex items-center justify-center">
                <Stethoscope className="w-5 h-5 text-white" />
              </div>
              <span className="font-display text-xl font-semibold text-white">
                Darul-Shifa&apos;i
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              Connecting patients with certified physicians through secure, compassionate remote consultations.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-teal-500 flex-shrink-0" />
                <span>care@darulshifai.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-teal-500 flex-shrink-0" />
                <span>+1 (800) SHIFA-01</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-teal-500 flex-shrink-0" />
                <span>Serving patients worldwide</span>
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-medium mb-4 text-sm uppercase tracking-wider">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm hover:text-teal-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} Darul-Shifa&apos;i. All rights reserved.</p>
          <p className="text-slate-600">
            Not for emergencies — call <span className="text-red-400 font-semibold">911</span> or your local emergency number.
          </p>
        </div>
      </div>
    </footer>
  );
}
