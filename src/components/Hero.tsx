import { useState, useEffect, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion } from 'framer-motion';
import PartnershipAura3D from './PartnershipAura3D';
import MagneticButton from './MagneticButton';

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const itemVariants = {
    hidden: { opacity: 0, y: 36 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.85, ease: [0.25, 0.46, 0.45, 0.94] as const },
    },
  };

  return (
    <section id="hero" className="relative min-h-[100svh] overflow-hidden bg-navy-900">
      <motion.div
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="absolute inset-0 bg-cover bg-[62%_center] sm:bg-center"
        style={{ backgroundImage: "url('/images/arca-real-handshake.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/86 to-navy-900/50 sm:via-navy-900/78 sm:to-navy-900/18" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/20 to-navy-900/70" />
      <div className="absolute inset-0 grid-bg opacity-35" />

      <div className="absolute inset-0 pointer-events-none opacity-45 sm:opacity-100">
        <Canvas camera={{ position: [0, 0, 5.8], fov: 42 }} gl={{ antialias: true, alpha: true }}>
          <Suspense fallback={null}>
            <ambientLight intensity={0.35} />
            <pointLight position={[2, 2, 3]} intensity={0.9} color="#e8c56d" />
            <PartnershipAura3D mousePos={mousePos} />
          </Suspense>
        </Canvas>
      </div>

      <div className="relative z-10 min-h-[100svh] max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 flex items-center py-28 sm:py-32">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.18, delayChildren: 0.35 },
            },
          }}
          className="max-w-4xl pt-8 sm:pt-24"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <span className="text-copper-400 text-xs font-semibold tracking-[0.34em] uppercase">
              AI Automation and Web Agency
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-[2.75rem] min-[380px]:text-5xl sm:text-7xl lg:text-8xl xl:text-9xl font-black text-white leading-[0.98] sm:leading-[0.95] mb-6 sm:mb-8 font-[Montserrat]"
          >
            <span className="block text-copper-gradient tracking-[0.12em] sm:tracking-[0.17em] mb-4 sm:mb-5">ARCA</span>
            <span className="block max-w-5xl">
              Human trust. Intelligent systems.
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-base sm:text-xl text-slate-300 max-w-2xl mb-8 sm:mb-10 leading-relaxed"
          >
            Websites, AI Chatbots, and High-Conversion Creative Assets built for premium brands that want real business outcomes.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
            <MagneticButton
              className="w-full sm:w-auto px-7 sm:px-8 py-4 copper-gradient text-navy-900 font-bold text-sm tracking-wider uppercase rounded-full copper-glow hover:copper-glow-strong transition-all duration-300"
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Explore Services
            </MagneticButton>
            <MagneticButton
              className="w-full sm:w-auto px-7 sm:px-8 py-4 border border-copper-400/50 text-copper-400 font-bold text-sm tracking-wider uppercase rounded-full bg-navy-900/20 backdrop-blur-sm hover:bg-copper-400/10 hover:border-copper-400/70 transition-all duration-300"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Contact Us
            </MagneticButton>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-5 sm:bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 z-10"
      >
        <span className="text-slate-400 text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-8 bg-gradient-to-b from-copper-400 to-transparent"
        />
      </motion.div>
    </section>
  );
}