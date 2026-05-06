import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import MagneticButton from './MagneticButton';

interface ServiceCard {
  code: string;
  title: string;
  description: string;
  features: string[];
  details: string;
  deliverables: string[];
}

const services: ServiceCard[] = [
  {
    code: '01',
    title: 'Web Architecture',
    description: 'High-performance websites engineered for speed, scalability, and conversion. Every pixel purposeful.',
    features: ['Custom Development', 'SEO Optimized', 'Responsive Design', 'Lightning Fast'],
    details: 'We build premium, responsive websites that load fast, look elite, and guide visitors toward clear action. Ideal for businesses that need trust, speed, and stronger conversions.',
    deliverables: ['Landing page or full website', 'Mobile-first responsive layout', 'SEO-ready structure', 'Performance optimization'],
  },
  {
    code: '02',
    title: 'AI Integration',
    description: 'Custom AI chatbots seamlessly built into your site. Automate support, capture leads, and delight users 24/7.',
    features: ['Smart Chatbots', 'Lead Capture', 'Natural Language', '24/7 Available'],
    details: 'We integrate AI systems that answer customer questions, collect leads, explain services, and reduce manual follow-up. Your website becomes an active sales assistant.',
    deliverables: ['Website chatbot setup', 'Lead capture flow', 'Business-specific prompts', 'WhatsApp/contact handoff'],
  },
  {
    code: '03',
    title: 'AI Creative Studio',
    description: 'AI-powered video ads and poster creation that stop the scroll. High-impact visuals that convert.',
    features: ['Video Ads', 'Poster Design', 'Brand Assets', 'Social Content'],
    details: 'We create premium AI-assisted creative assets for ads, launches, offers, and social media. Designed to make your brand look expensive and conversion-ready.',
    deliverables: ['Video ad concepts', 'Poster and campaign creatives', 'Social media assets', 'Brand copy and messaging'],
  },
  {
    code: '04',
    title: 'Digital Portfolios',
    description: 'Elite showcases for brands and individuals. Premium portfolios that command attention and close deals.',
    features: ['Brand Showcases', 'Personal Portfolios', 'Interactive Design', 'Premium Quality'],
    details: 'We craft elite portfolio experiences for founders, creators, consultants, and brands. The goal is simple: make your work look premium and easy to trust.',
    deliverables: ['Portfolio website', 'Case study layout', 'Premium visual direction', 'Contact and booking integration'],
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeService, setActiveService] = useState<ServiceCard | null>(null);

  const closeModal = () => setActiveService(null);

  const goToContact = () => {
    closeModal();
    setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 50);
  };

  const goToROI = () => {
    closeModal();
    setTimeout(() => document.getElementById('roi')?.scrollIntoView({ behavior: 'smooth' }), 50);
  };

  return (
    <section id="services" className="relative py-20 sm:py-32 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-copper-400/20 to-transparent" />
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-copper-400/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 left-0 w-80 h-80 bg-gold-400/5 rounded-full blur-3xl" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-copper-400/30 text-copper-400 text-xs font-semibold tracking-[0.25em] uppercase bg-copper-400/5 backdrop-blur-sm mb-6">
            What We Do
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white mb-4 sm:mb-6 font-[Montserrat]">
            Our <span className="text-copper-gradient">Services</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto">
            End-to-end digital solutions that transform your vision into a
            competitive advantage.
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 gap-5 sm:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="group glass-card rounded-2xl p-5 min-[380px]:p-6 sm:p-8 lg:p-10 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden"
            >
              {/* Card glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-copper-400/0 to-copper-400/0 group-hover:from-copper-400/5 group-hover:to-transparent transition-all duration-500 rounded-2xl" />

              <div className="relative z-10">
                {/* Icon */}
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl border border-copper-400/40 bg-copper-400/10 flex items-center justify-center mb-5 sm:mb-6 group-hover:copper-glow transition-all duration-300">
                  <span className="text-copper-gradient text-xl font-black tracking-widest font-[Montserrat]">
                    {service.code}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 font-[Montserrat] group-hover:text-copper-400 transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-sm sm:text-base text-slate-400 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3 mb-7 sm:mb-8">
                  {service.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2 text-sm text-slate-300"
                    >
                      <div className="w-1.5 h-1.5 rounded-full copper-gradient flex-shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <MagneticButton
                  onClick={() => setActiveService(service)}
                  className="min-h-11 text-copper-400 text-sm font-semibold tracking-wider uppercase flex items-center gap-2 group/btn hover:text-gold-400 transition-colors"
                >
                  Learn More
                  <svg
                    className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </MagneticButton>
              </div>

              {/* Corner decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <circle cx="100" cy="0" r="80" fill="none" stroke="#cf884a" strokeWidth="0.5" />
                  <circle cx="100" cy="0" r="60" fill="none" stroke="#cf884a" strokeWidth="0.5" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {activeService && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center px-4 sm:px-6 py-4 sm:py-8 bg-navy-900/80 backdrop-blur-xl overflow-y-auto"
          onClick={closeModal}
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="relative w-full max-w-2xl max-h-[88svh] overflow-y-auto glass-card rounded-2xl p-5 min-[380px]:p-6 sm:p-8 lg:p-10 border border-copper-400/20"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 sm:top-5 sm:right-5 w-10 h-10 rounded-full border border-copper-400/20 text-slate-400 hover:text-copper-400 hover:border-copper-400/50 transition-colors flex items-center justify-center touch-manipulation"
              aria-label="Close service details"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="w-16 h-16 rounded-xl border border-copper-400/40 bg-copper-400/10 flex items-center justify-center mb-6 copper-glow">
              <span className="text-copper-gradient text-xl font-black tracking-widest font-[Montserrat]">
                {activeService.code}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-black text-white mb-4 font-[Montserrat] pr-10">
              {activeService.title}
            </h3>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed mb-7 sm:mb-8">
              {activeService.details}
            </p>

            <div className="mb-8">
              <h4 className="text-sm font-bold text-copper-400 tracking-widest uppercase mb-4">
                What you get
              </h4>
              <div className="grid sm:grid-cols-2 gap-3">
                {activeService.deliverables.map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full copper-gradient flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <MagneticButton
                onClick={goToContact}
                className="w-full sm:w-auto px-7 py-3.5 copper-gradient text-navy-900 font-bold text-sm tracking-wider uppercase rounded-full copper-glow hover:copper-glow-strong transition-all duration-300"
              >
                Start This Project
              </MagneticButton>
              <MagneticButton
                onClick={goToROI}
                className="w-full sm:w-auto px-7 py-3.5 border border-copper-400/40 text-copper-400 font-bold text-sm tracking-wider uppercase rounded-full hover:bg-copper-400/10 transition-all duration-300"
              >
                Calculate ROI
              </MagneticButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
