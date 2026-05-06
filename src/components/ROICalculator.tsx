import { useRef, useState, useMemo, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import MagneticButton from './MagneticButton';

type ServiceKey = 'website' | 'chatbot' | 'creative' | 'portfolio';

interface ServiceConfig {
  id: ServiceKey;
  label: string;
  description: string;
  uplift: number; // multiplier on conversion rate
  monthlyValue: number; // additional monthly value baseline
}

const serviceOptions: ServiceConfig[] = [
  {
    id: 'website',
    label: 'Web Architecture',
    description: 'Premium high-converting website',
    uplift: 0.65,
    monthlyValue: 1200,
  },
  {
    id: 'chatbot',
    label: 'AI Chatbot',
    description: 'Captures leads 24/7 automatically',
    uplift: 0.45,
    monthlyValue: 1800,
  },
  {
    id: 'creative',
    label: 'AI Creative Studio',
    description: 'Video ads & posters that convert',
    uplift: 0.55,
    monthlyValue: 2200,
  },
  {
    id: 'portfolio',
    label: 'Digital Portfolio',
    description: 'Elite trust-building showcase',
    uplift: 0.25,
    monthlyValue: 800,
  },
];

function useAnimatedNumber(value: number, duration = 800) {
  const [display, setDisplay] = useState(0);
  const startRef = useRef(0);

  useEffect(() => {
    const start = startRef.current;
    const startTime = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = start + (value - start) * eased;
      setDisplay(current);
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        startRef.current = value;
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);

  return display;
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.max(0, Math.round(value)));
}

function formatNumber(value: number) {
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(Math.max(0, Math.round(value)));
}

export default function ROICalculator() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const [visitors, setVisitors] = useState(2500);
  const [conversion, setConversion] = useState(1.5);
  const [orderValue, setOrderValue] = useState(4000);
  const [selected, setSelected] = useState<ServiceKey[]>(['website', 'chatbot']);

  const toggleService = (id: ServiceKey) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]));
  };

  const { newConversion, currentRevenue, projectedRevenue, monthlyGain, annualGain, extraLeads } = useMemo(() => {
    const upliftMultiplier = selected.reduce(
      (acc, key) => acc + (serviceOptions.find((s) => s.id === key)?.uplift ?? 0),
      0,
    );
    const valueAdded = selected.reduce(
      (acc, key) => acc + (serviceOptions.find((s) => s.id === key)?.monthlyValue ?? 0),
      0,
    );

    const baseConversion = conversion / 100;
    const upliftedConversion = Math.min(baseConversion * (1 + upliftMultiplier), 0.45);

    const baseRevenue = visitors * baseConversion * orderValue;
    const projected = visitors * upliftedConversion * orderValue + valueAdded;

    const baseLeads = visitors * baseConversion;
    const upliftedLeads = visitors * upliftedConversion;

    return {
      newConversion: upliftedConversion * 100,
      currentRevenue: baseRevenue,
      projectedRevenue: projected,
      monthlyGain: projected - baseRevenue,
      annualGain: (projected - baseRevenue) * 12,
      extraLeads: upliftedLeads - baseLeads,
    };
  }, [visitors, conversion, orderValue, selected]);

  const animatedMonthly = useAnimatedNumber(monthlyGain);
  const animatedAnnual = useAnimatedNumber(annualGain);
  const animatedLeads = useAnimatedNumber(extraLeads);
  const animatedConversion = useAnimatedNumber(newConversion);

  return (
    <section id="roi" className="relative py-20 sm:py-32 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-copper-400/20 to-transparent" />
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-copper-400/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-copper-400/30 text-copper-400 text-xs font-semibold tracking-[0.25em] uppercase bg-copper-400/5 backdrop-blur-sm mb-6">
            ROI Calculator
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white mb-4 sm:mb-6 font-[Montserrat]">
            See Your <span className="text-copper-gradient">Growth Potential</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto">
            Move the sliders, pick the services you want, and watch your revenue projection update in real time.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-6 sm:gap-8">
          {/* Inputs */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-3 glass-card rounded-2xl p-5 min-[380px]:p-6 sm:p-8 lg:p-10"
          >
            <h3 className="text-lg sm:text-xl font-bold text-white mb-1 font-[Montserrat]">Your Business Inputs</h3>
            <p className="text-sm text-slate-500 mb-8">Approximate values are perfectly fine.</p>

            {/* Visitors */}
            <div className="mb-8">
              <div className="flex flex-col min-[420px]:flex-row min-[420px]:items-center min-[420px]:justify-between gap-1 mb-3">
                <label className="text-xs sm:text-sm font-medium text-slate-300 tracking-wider uppercase">
                  Monthly Website Visitors
                </label>
                <span className="text-copper-gradient font-bold text-lg font-[Montserrat]">
                  {formatNumber(visitors)}
                </span>
              </div>
              <input
                type="range"
                min={500}
                max={50000}
                step={500}
                value={visitors}
                onChange={(e) => setVisitors(Number(e.target.value))}
                className="roi-slider"
              />
              <div className="flex justify-between text-xs text-slate-600 mt-1">
                <span>500</span>
                <span>50,000</span>
              </div>
            </div>

            {/* Conversion rate */}
            <div className="mb-8">
              <div className="flex flex-col min-[420px]:flex-row min-[420px]:items-center min-[420px]:justify-between gap-1 mb-3">
                <label className="text-xs sm:text-sm font-medium text-slate-300 tracking-wider uppercase">
                  Current Conversion Rate
                </label>
                <span className="text-copper-gradient font-bold text-lg font-[Montserrat]">
                  {conversion.toFixed(1)}%
                </span>
              </div>
              <input
                type="range"
                min={0.1}
                max={10}
                step={0.1}
                value={conversion}
                onChange={(e) => setConversion(Number(e.target.value))}
                className="roi-slider"
              />
              <div className="flex justify-between text-xs text-slate-600 mt-1">
                <span>0.1%</span>
                <span>10%</span>
              </div>
            </div>

            {/* Order value */}
            <div className="mb-8">
              <div className="flex flex-col min-[420px]:flex-row min-[420px]:items-center min-[420px]:justify-between gap-1 mb-3">
                <label className="text-xs sm:text-sm font-medium text-slate-300 tracking-wider uppercase">
                  Average Order Value
                </label>
                <span className="text-copper-gradient font-bold text-lg font-[Montserrat]">
                  {formatCurrency(orderValue)}
                </span>
              </div>
              <input
                type="range"
                min={500}
                max={50000}
                step={500}
                value={orderValue}
                onChange={(e) => setOrderValue(Number(e.target.value))}
                className="roi-slider"
              />
              <div className="flex justify-between text-xs text-slate-600 mt-1">
                <span>{formatCurrency(500)}</span>
                <span>{formatCurrency(50000)}</span>
              </div>
            </div>

            {/* Service selection */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-slate-300 tracking-wider uppercase mb-4">
                Select Arca Services
              </label>
              <div className="grid sm:grid-cols-2 gap-3">
                {serviceOptions.map((service) => {
                  const active = selected.includes(service.id);
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => toggleService(service.id)}
                      className={`text-left rounded-xl p-4 border transition-all duration-300 touch-manipulation ${
                        active
                          ? 'border-copper-400/70 bg-orange-500/10 copper-glow'
                          : 'border-copper-400/15 bg-navy-800/40 hover:border-copper-400/40'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="text-white font-bold text-sm font-[Montserrat]">
                            {service.label}
                          </div>
                          <div className="text-slate-500 text-xs mt-1">{service.description}</div>
                        </div>
                        <div
                          className={`w-5 h-5 rounded-md border flex-shrink-0 flex items-center justify-center transition-all duration-300 ${
                            active ? 'copper-gradient border-copper-400 shadow-[0_0_12px_rgba(207,136,74,0.45)]' : 'border-copper-400/30'
                          }`}
                        >
                          {active && (
                            <svg className="w-3 h-3 text-navy-900" viewBox="0 0 24 24" fill="none">
                              <path
                                d="M5 12l5 5L20 7"
                                stroke="currentColor"
                                strokeWidth={3}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          )}
                        </div>
                      </div>
                      <div className="mt-3 text-[11px] uppercase tracking-widest text-copper-400/70">
                        +{Math.round(service.uplift * 100)}% conversion uplift
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Results */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-2 space-y-5 sm:space-y-6"
          >
            <div className="glass-card rounded-2xl p-5 min-[380px]:p-6 sm:p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-copper-400/10 rounded-full blur-3xl" />
              <div className="relative">
                <div className="text-[10px] sm:text-xs text-copper-400 tracking-[0.18em] sm:tracking-[0.25em] uppercase font-semibold mb-2">
                  Estimated Annual Gain
                </div>
                <div className="text-3xl min-[380px]:text-4xl sm:text-5xl font-black text-copper-gradient font-[Montserrat] mb-1 break-words">
                  {formatCurrency(animatedAnnual)}
                </div>
                <div className="text-sm text-slate-400">
                  in additional revenue per year
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-3 sm:gap-4">
              <div className="glass-card rounded-xl p-4 sm:p-5">
                <div className="text-[10px] text-slate-500 tracking-widest uppercase mb-1">Monthly Gain</div>
                <div className="text-lg sm:text-xl font-bold text-white font-[Montserrat] break-words">
                  {formatCurrency(animatedMonthly)}
                </div>
              </div>
              <div className="glass-card rounded-xl p-4 sm:p-5">
                <div className="text-[10px] text-slate-500 tracking-widest uppercase mb-1">New Conv. Rate</div>
                <div className="text-xl font-bold text-copper-gradient font-[Montserrat]">
                  {animatedConversion.toFixed(2)}%
                </div>
              </div>
              <div className="glass-card rounded-xl p-4 sm:p-5">
                <div className="text-[10px] text-slate-500 tracking-widest uppercase mb-1">Extra Leads / mo</div>
                <div className="text-xl font-bold text-white font-[Montserrat]">
                  +{formatNumber(animatedLeads)}
                </div>
              </div>
              <div className="glass-card rounded-xl p-4 sm:p-5">
                <div className="text-[10px] text-slate-500 tracking-widest uppercase mb-1">Current Revenue</div>
                <div className="text-xl font-bold text-slate-300 font-[Montserrat]">
                  {formatCurrency(currentRevenue)}
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-5 sm:p-6">
              <div className="flex flex-col min-[420px]:flex-row min-[420px]:items-center min-[420px]:justify-between gap-1 mb-3">
                <span className="text-xs text-slate-500 tracking-widest uppercase">Projected Monthly</span>
                <span className="text-sm font-bold text-copper-gradient">
                  {formatCurrency(projectedRevenue)}
                </span>
              </div>
              <div className="h-2 bg-navy-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{
                    width: `${Math.min(
                      100,
                      (projectedRevenue / Math.max(currentRevenue * 2, projectedRevenue, 1)) * 100,
                    )}%`,
                  }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className="h-full copper-gradient"
                />
              </div>
              <div className="flex items-center justify-between mt-2 text-xs text-slate-600">
                <span>Current</span>
                <span>Projected with Arca</span>
              </div>
            </div>

            <MagneticButton
              className="w-full px-6 py-4 copper-gradient text-navy-900 font-bold text-sm tracking-wider uppercase rounded-xl copper-glow hover:copper-glow-strong transition-all duration-300 flex items-center justify-center gap-2"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Claim Your Growth Plan
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </MagneticButton>

            <p className="text-xs text-slate-600 text-center leading-relaxed">
              Estimates are based on industry benchmarks. Actual results vary by industry, traffic quality, and offer.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
