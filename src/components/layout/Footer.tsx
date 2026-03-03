import Link from 'next/link';
import { Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import Container from './Container';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: '/shop', label: 'Shop' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
    { href: '/privacy', label: 'Privacy Policy' },
  ];

  const categories = [
    { href: '/shop/ruby', label: 'Ruby' },
    { href: '/shop/sapphire', label: 'Sapphire' },
    { href: '/shop/emerald', label: 'Emerald' },
    { href: '/shop/custom', label: 'Custom Orders' },
  ];

  const socialLinks = [
    { href: 'https://facebook.com', icon: Facebook, label: 'Facebook' },
    { href: 'https://instagram.com', icon: Instagram, label: 'Instagram' },
  ];

  return (
    <footer className="border-t border-soft-border bg-light-blue-bg">
      <Container>
        <div className="py-12 md:py-16">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {/* Column 1: Brand */}
            <div className="space-y-4">
              <Link href="/" className="inline-block">
                <span className="text-2xl font-bold text-primary-blue">
                  GEMVERSE
                </span>
              </Link>
              <p className="text-sm leading-relaxed text-muted-text">
                Discover the world's finest collection of premium gemstones. 
                Curated with excellence, crafted with passion.
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-dark-text">Quick Links</h3>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-block text-sm text-muted-text transition-all duration-300 hover:translate-x-1 hover:text-primary-blue"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Categories */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-dark-text">Categories</h3>
              <ul className="space-y-2">
                {categories.map((category) => (
                  <li key={category.href}>
                    <Link
                      href={category.href}
                      className="inline-block text-sm text-muted-text transition-all duration-300 hover:translate-x-1 hover:text-primary-blue"
                    >
                      {category.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Contact */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-dark-text">Contact Us</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-sm text-muted-text">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary-blue" />
                  <span>+1 (555) 123-4567</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-muted-text">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary-blue" />
                  <span>hello@gemverse.com</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-muted-text">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-blue" />
                  <span>123 Luxury Ave, New York, NY 10001</span>
                </li>
              </ul>

              {/* Social Links */}
              <div className="flex gap-3 pt-2">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-primary-blue/20 bg-white text-primary-blue transition-all duration-300 hover:scale-110 hover:border-primary-blue hover:bg-primary-blue hover:text-white"
                      aria-label={social.label}
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 border-t border-soft-border pt-8 text-center text-sm text-muted-text">
            <p>© {currentYear} GEMVERSE. All rights reserved.</p>
            <p className="mt-1">Crafted with excellence and trust.</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
