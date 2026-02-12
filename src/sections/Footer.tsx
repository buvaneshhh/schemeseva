import { LayoutDashboard, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, ArrowRight, Heart } from 'lucide-react';
import type { View } from '@/App';

interface FooterProps {
  onViewChange: (view: View) => void;
}

export function Footer({ onViewChange }: FooterProps) {
  const quickLinks = [
    { label: 'Home', view: 'home' as View },
    { label: 'About Us', view: 'about' as View },
    { label: 'Schemes', view: 'schemes' as View },
    { label: 'Dashboard', view: 'dashboard' as View },
    { label: 'Contact', view: 'home' as View },
    { label: 'FAQ', view: 'home' as View },
  ];

  const schemeCategories = [
    { label: 'Education', category: 'education' },
    { label: 'Healthcare', category: 'healthcare' },
    { label: 'Agriculture', category: 'agriculture' },
    { label: 'Housing', category: 'housing' },
    { label: 'Business', category: 'business' },
    { label: 'Social Welfare', category: 'social' },
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ];

  return (
    <footer className="bg-slate-900 text-white">
      {/* Top Gradient Line */}
      <div className="h-1 bg-gradient-to-r from-orange-500 via-purple-500 to-green-500" />

      <div className="container-custom py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <button
              onClick={() => onViewChange('home')}
              className="flex items-center gap-2 mb-6"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                <LayoutDashboard className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-xl">
                Scheme<span className="text-orange-500">Seva</span>
              </span>
            </button>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Empowering citizens through seamless access to government welfare schemes with intelligent matching technology.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-slate-400 hover:bg-orange-500 hover:text-white transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => onViewChange(link.view)}
                    className="text-slate-400 hover:text-orange-400 transition-colors text-sm flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-4 h-4 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Scheme Categories */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6">Scheme Categories</h4>
            <ul className="space-y-3">
              {schemeCategories.map((category) => (
                <li key={category.label}>
                  <button
                    onClick={() => onViewChange('schemes')}
                    className="text-slate-400 hover:text-orange-400 transition-colors text-sm flex items-center gap-2 group capitalize"
                  >
                    <ArrowRight className="w-4 h-4 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {category.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6">Stay Updated</h4>
            <p className="text-slate-400 text-sm mb-4">
              Subscribe to get notified about new schemes and important updates.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert('Thank you for subscribing!');
              }}
              className="space-y-3"
            >
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg font-medium hover:from-orange-600 hover:to-orange-700 transition-all"
              >
                Subscribe
              </button>
            </form>

            {/* Contact Info */}
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3 text-sm text-slate-400">
                <Phone className="w-4 h-4 text-orange-500" />
                <span>1800-XXX-XXXX (Toll Free)</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-400">
                <Mail className="w-4 h-4 text-orange-500" />
                <span>support@schemeseva.gov.in</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-400">
                <MapPin className="w-4 h-4 text-orange-500" />
                <span>New Delhi, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © 2024 SchemeSeva. All rights reserved.
          </p>
          <p className="text-slate-500 text-sm flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> for the people of India
          </p>
          <div className="flex gap-6 text-sm">
            <button className="text-slate-500 hover:text-orange-400 transition-colors">
              Privacy Policy
            </button>
            <button className="text-slate-500 hover:text-orange-400 transition-colors">
              Terms of Service
            </button>
            <button className="text-slate-500 hover:text-orange-400 transition-colors">
              Disclaimer
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
