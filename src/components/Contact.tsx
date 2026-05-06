import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import MagneticButton from './MagneticButton';

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const formspreeEndpoint = 'https://formspree.io/f/xzdogoea';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFormError('');

    try {
      if (formspreeEndpoint.startsWith('https://formspree.io/f/')) {
        const response = await fetch(formspreeEndpoint, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            ...formData,
            _subject: 'New Arca website enquiry',
          }),
        });

        if (!response.ok) {
          const data = await response.json().catch(() => null);
          const message = data?.errors?.map((error: { message: string }) => error.message).join(', ');
          throw new Error(message || 'Unable to send message. Please try WhatsApp or email.');
        }
      }

      setSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 4000);
    } catch (error) {
      setSubmitting(false);
      setFormError(error instanceof Error ? error.message : 'Unable to send message. Please try again.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="relative py-20 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-copper-400/20 to-transparent" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-copper-400/5 rounded-full blur-3xl" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-copper-400/30 text-copper-400 text-xs font-semibold tracking-[0.25em] uppercase bg-copper-400/5 backdrop-blur-sm mb-6">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white mb-4 sm:mb-6 font-[Montserrat]">
            Let's <span className="text-copper-gradient">Connect</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto">
            Ready to elevate your digital presence? Reach out and let's build
            something extraordinary together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-16">
          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-5 sm:space-y-8"
          >
            {/* Email Card */}
            <div className="glass-card rounded-2xl p-5 sm:p-8 group hover:-translate-y-1 transition-all duration-300">
              <div className="flex items-start gap-4 sm:gap-5">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl copper-gradient flex items-center justify-center flex-shrink-0 group-hover:copper-glow transition-all duration-300">
                  <svg className="w-6 h-6 text-navy-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1 font-[Montserrat]">Email Us</h3>
                  <a
                    href="mailto:arcasy22@gmail.com"
                    className="text-copper-400 hover:text-gold-400 transition-colors text-sm"
                  >
                    arcasy22@gmail.com
                  </a>
                  <p className="text-slate-500 text-sm mt-1">We respond within 24 hours</p>
                </div>
              </div>
            </div>

            {/* WhatsApp Card */}
            <div className="glass-card rounded-2xl p-5 sm:p-8 group hover:-translate-y-1 transition-all duration-300">
              <div className="flex items-start gap-4 sm:gap-5">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-green-600 flex items-center justify-center flex-shrink-0 group-hover:shadow-lg group-hover:shadow-green-600/30 transition-all duration-300">
                  <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-white mb-1 font-[Montserrat]">WhatsApp</h3>
                  <p className="text-slate-400 text-sm mb-1">+91 9539213484</p>
                  <p className="text-slate-500 text-sm mb-4">Instant response during business hours</p>
                  <MagneticButton
                    className="w-full sm:w-auto justify-center px-5 sm:px-6 py-2.5 bg-green-600 text-white text-sm font-bold tracking-wider uppercase rounded-full hover:shadow-lg hover:shadow-green-600/30 transition-all duration-300 flex items-center gap-2"
                    onClick={() => window.open('https://wa.me/919539213484', '_blank')}
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Chat on WhatsApp
                  </MagneticButton>
                </div>
              </div>
            </div>

            {/* Instagram Card */}
            <div className="glass-card rounded-2xl p-5 sm:p-8 group hover:-translate-y-1 transition-all duration-300">
              <div className="flex items-start gap-4 sm:gap-5">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-pink-500 via-purple-500 to-copper-400 flex items-center justify-center flex-shrink-0 group-hover:shadow-lg group-hover:shadow-copper-400/20 transition-all duration-300">
                  <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <rect x="3" y="3" width="18" height="18" rx="5" strokeWidth="2" />
                    <circle cx="12" cy="12" r="4" strokeWidth="2" />
                    <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-white mb-1 font-[Montserrat]">Instagram</h3>
                  <a
                    href="https://www.instagram.com/arca.in__/?utm_source=ig_web_button_share_sheet"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-copper-400 hover:text-gold-400 transition-colors text-sm"
                  >
                    @arca.in__
                  </a>
                  <p className="text-slate-500 text-sm mt-1">Follow our latest AI, web, and creative work</p>
                </div>
              </div>
            </div>

            {/* Location / Hours Card */}
            <div className="glass-card rounded-2xl p-5 sm:p-8 group hover:-translate-y-1 transition-all duration-300">
              <div className="flex items-start gap-4 sm:gap-5">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl copper-gradient flex items-center justify-center flex-shrink-0 group-hover:copper-glow transition-all duration-300">
                  <svg className="w-6 h-6 text-navy-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1 font-[Montserrat]">Business Hours</h3>
                  <p className="text-slate-400 text-sm">Monday - Saturday: 9AM - 8PM IST</p>
                  <p className="text-slate-500 text-sm mt-1">Sunday: By appointment only</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="glass-card rounded-2xl p-5 min-[380px]:p-6 sm:p-8 lg:p-10">
              <h3 className="text-2xl font-bold text-white mb-2 font-[Montserrat]">Send a Message</h3>
              <p className="text-slate-400 text-sm mb-8">Fill out the form and we'll get back to you shortly.</p>

              <form
                onSubmit={handleSubmit}
                action={formspreeEndpoint}
                method="POST"
                className="space-y-5 sm:space-y-6"
              >
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2 tracking-wider uppercase">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your full name"
                    className="w-full px-4 sm:px-5 py-3.5 bg-navy-800/80 border border-copper-400/20 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-copper-400/60 focus:ring-1 focus:ring-copper-400/30 transition-all duration-300 text-base sm:text-sm"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2 tracking-wider uppercase">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                    className="w-full px-4 sm:px-5 py-3.5 bg-navy-800/80 border border-copper-400/20 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-copper-400/60 focus:ring-1 focus:ring-copper-400/30 transition-all duration-300 text-base sm:text-sm"
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2 tracking-wider uppercase">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell us about your project..."
                    className="w-full px-4 sm:px-5 py-3.5 bg-navy-800/80 border border-copper-400/20 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-copper-400/60 focus:ring-1 focus:ring-copper-400/30 transition-all duration-300 text-base sm:text-sm resize-none"
                  />
                </div>

                {/* Submit Button */}
                <MagneticButton
                  type="submit"
                  disabled={submitting}
                  className={`w-full py-4 rounded-xl font-bold text-sm tracking-wider uppercase transition-all duration-500 flex items-center justify-center gap-2 ${
                    submitted
                      ? 'bg-green-600 text-white copper-glow'
                      : submitting
                      ? 'copper-gradient text-navy-900 opacity-80 cursor-wait'
                      : 'copper-gradient text-navy-900 copper-glow hover:copper-glow-strong'
                  }`}
                >
                  {submitted ? (
                    <div className="flex items-center gap-3">
                      <svg className="w-6 h-6 check-circle" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2" className="check-circle" />
                        <path
                          d="M8 12l3 3 5-5"
                          stroke="white"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="check-path"
                        />
                      </svg>
                      <span>Message Sent!</span>
                    </div>
                  ) : submitting ? (
                    <div className="flex items-center gap-2">
                      <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-25" />
                        <path d="M4 12a8 8 0 018-8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="opacity-75" />
                      </svg>
                      <span>Sending...</span>
                    </div>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                      Send Message
                    </>
                  )}
                </MagneticButton>

                {formError && (
                  <p className="text-sm text-red-300 bg-red-500/10 border border-red-400/20 rounded-xl px-4 py-3">
                    {formError}
                  </p>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
