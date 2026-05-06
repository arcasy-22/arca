import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-copper-400/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <span className="text-3xl font-black text-white tracking-[0.28em] font-[Montserrat]">
                ARCA
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              Elevating businesses through intelligent design. Your partner in AI
              automation and digital excellence.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white tracking-widest uppercase mb-4 font-[Montserrat]">
              Quick Links
            </h4>
            <div className="space-y-3">
              {[
                { label: 'Home', href: '#hero' },
                { label: 'Services', href: '#services' },
                { label: 'ROI Calculator', href: '#roi' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block text-slate-500 hover:text-copper-400 transition-colors text-sm"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-sm font-bold text-white tracking-widest uppercase mb-4 font-[Montserrat]">
              Connect
            </h4>
            <div className="space-y-3">
              <a
                href="mailto:arcasy22@gmail.com"
                className="block text-slate-500 hover:text-copper-400 transition-colors text-sm"
              >
                arcasy22@gmail.com
              </a>
              <a
                href="https://wa.me/919539213484"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-slate-500 hover:text-copper-400 transition-colors text-sm"
              >
                WhatsApp: +91 9539213484
              </a>
              <a
                href="https://www.instagram.com/arca.in__/?utm_source=ig_web_button_share_sheet"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-slate-500 hover:text-copper-400 transition-colors text-sm"
              >
                Instagram: @arca.in__
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="pt-8 border-t border-copper-400/10 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-slate-600 text-xs tracking-wider">
            &copy; {currentYear} Arca. All rights reserved.
          </p>
          <p className="text-slate-600 text-xs tracking-wider">
            Crafted with precision by <span className="text-copper-400">Arca</span>
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
