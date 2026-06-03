'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, Variants } from 'framer-motion';

export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.5], ["0%", "20%"]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  const revealVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: "easeOut" } 
    }
  };

  return (
    <div className="bg-background text-on-surface min-h-screen flex flex-col font-sans selection:bg-primary-fixed selection:text-on-primary-fixed relative" ref={containerRef}>
      {/* Top Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 py-3 bg-white/80 backdrop-blur-xl border-b border-outline-variant/30 shadow-lg w-full">
        <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center overflow-hidden">
            <img
              className="w-full h-full object-cover"
              alt="Halal Circle ATL Logo"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdsD9ojyenUCU7pLDbYi2bJog1F_zIUQz-OWvcwkC-BjsWIk4h7nmjVmq3wyp-j2_FJ-TTQ49zyRkrX4VJZkHHSfh8wys1CO__oENgriKphwVM8VbA01Sqs4KK-cJglFrHWyl_8cMjnJGcW176lMIacJxiOgE2yQL5Ja13mkP4HvfJy35SCzVmTYW_EXxyi2yGaHHR1xKc2F91Wm6o8JXCgOa9C55mydd1OASeukW7dNasIaFyt2IIk-MpCkd6n8dArYeALHdWxqH8"
            />
          </div>
          <span className="font-extrabold tracking-tight text-on-surface text-xl">Halal Circle ATL</span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors" href="/">
            Directory
          </Link>
          <Link className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors" href="/search">
            Interactive Map
          </Link>
          <Link className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors" href="/premium">
            Pricing
          </Link>
          <Link className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors" href="/community">
            Community
          </Link>
          <Link className="text-sm font-semibold text-primary border-b-2 border-primary pb-1 transition-all" href="/about">
            About Us
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/signin" className="hidden lg:block px-6 py-2 rounded-full border border-primary text-primary text-sm font-semibold hover:bg-primary/5 transition-all">
            Sign In
          </Link>
          <Link href="/listings/new" className="px-6 py-2 rounded-full bg-primary text-on-primary text-sm font-semibold hover:scale-105 active:scale-95 transition-all shadow-md shadow-primary/20">
            Add Listing
          </Link>
        </div>
      </nav>

      {/* Main Container */}
      <main className="flex-grow w-full relative">
        {/* Sticky Hero Section */}
        <div className="sticky top-0 h-screen w-full flex items-center justify-center px-6 md:px-10 z-0 overflow-hidden">
          <motion.div 
            style={{ 
              opacity: heroOpacity, 
              y: heroY, 
              scale: heroScale,
              background: 'radial-gradient(circle at 50% 0%, #00522f 0%, #002110 70%, #0b1f17 100%)' 
            }}
            className="w-full max-w-[1200px] h-[80vh] rounded-3xl overflow-hidden relative shadow-2xl flex flex-col items-center justify-center mt-16"
          >
            <div 
              className="absolute inset-0 opacity-30 pointer-events-none"
              style={{ backgroundImage: "url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSIvPjwvc3ZnPg==')" }}
            />
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative z-10 px-8 flex flex-col items-center justify-center text-center"
            >
              <span className="text-[#D4AF37] font-semibold text-sm uppercase tracking-widest mb-6">Our Mission</span>
              <h1 
                className="text-4xl md:text-6xl lg:text-7xl text-white font-extrabold tracking-tight mb-8 max-w-4xl"
                style={{ textShadow: '0 0 20px rgba(212, 175, 55, 0.3)' }}
              >
                Elevating the Halal Experience in Atlanta
              </h1>
              <div className="h-1 w-24 bg-[#D4AF37] rounded-full mt-4"></div>
            </motion.div>
          </motion.div>
        </div>

        {/* Content Overlapping the Hero */}
        <div className="relative z-10 bg-background flex flex-col items-center w-full px-6 md:px-10 py-24 space-y-24 shadow-[0_-20px_40px_rgba(0,0,0,0.1)]">
          {/* Core Philosophy */}
          <section className="w-full max-w-[1200px] grid grid-cols-1 md:grid-cols-12 gap-8 items-center pt-8">
            <motion.div 
              variants={revealVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="md:col-span-6 md:col-start-2"
            >
              <h2 className="text-4xl md:text-5xl text-primary font-extrabold mb-6 leading-tight">
                We are a directory,<br/>not a certifier.
              </h2>
              <p className="text-lg text-on-surface-variant mb-6 leading-relaxed">
                Halal Circle ATL is built to empower the community through transparency and discovery. We do not issue halal certifications. Instead, we meticulously aggregate and organize data from established certifiers, owners, and community reports.
              </p>
              <div className="flex items-center space-x-4 border-l-4 border-primary pl-6 py-2">
                <p className="text-sm font-semibold text-on-surface">Community-Driven Verification • Transparent Data Aggregation</p>
              </div>
            </motion.div>
            <motion.div 
              variants={revealVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="md:col-span-4 md:col-start-9 glass-surface glass-border ambient-shadow rounded-3xl p-8 bg-white/70 shadow-xl"
            >
              <h3 className="text-xl text-on-surface font-extrabold mb-4">Our Commitment</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                We bridge the gap between traditional dietary requirements and modern metropolitan living. By providing clear, structured information, we allow you to make informed decisions that align with your personal standards of halal integrity.
              </p>
            </motion.div>
          </section>

          {/* Verification Sources */}
          <section className="w-full max-w-[1200px] flex flex-col items-center pt-8">
            <motion.div 
              variants={revealVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="text-center mb-16 max-w-2xl"
            >
              <h2 className="text-4xl font-extrabold text-on-surface mb-6">Verification Sources</h2>
              <p className="text-lg text-on-surface-variant">Understanding how we categorize and display halal status across the platform.</p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
              {[
                { title: "HMS", badge: "Certified", desc: "Halal Monitoring Services. Establishments verified by this recognized body, ensuring adherence to strict, monitored halal standards from source to serving." },
                { title: "HFSAA", badge: "Certified", desc: "Halal Food Standards Alliance of America. Establishments holding certification from HFSAA, recognized for their comprehensive auditing processes." },
                { title: "Owner-Attested", badge: "Self-Declared", desc: "Establishments where the owner or management explicitly states their offerings are halal, though they may not hold formal third-party certification." },
                { title: "Self-Reported", badge: "Community", desc: "Listings generated or updated based on community feedback and reports. We indicate these clearly so users can exercise their own discretion." }
              ].map((source, idx) => (
                <motion.div 
                  key={source.title}
                  variants={revealVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: idx * 0.15 }}
                  className="border border-outline-variant/40 rounded-2xl p-8 hover:border-primary/50 transition-colors bg-surface-container-lowest shadow-sm hover:shadow-md"
                >
                  <h4 className="text-xl text-primary font-bold mb-3 flex items-center justify-between">
                    {source.title}
                    <span className="text-xs font-semibold text-outline uppercase tracking-wider">{source.badge}</span>
                  </h4>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {source.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Suburban Focus */}
          <motion.section 
            variants={revealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="w-full max-w-[1200px] bg-surface-container-low rounded-3xl p-8 md:p-16 relative overflow-hidden mb-12 shadow-lg"
          >
            <div className="absolute -right-20 -top-20 w-64 h-64 border border-primary/10 rounded-full"></div>
            <div className="absolute -right-10 -bottom-10 w-96 h-96 border border-primary/5 rounded-full"></div>
            <div className="relative z-10 max-w-3xl">
              <span className="text-primary font-semibold text-sm uppercase tracking-widest mb-4 block">Metro-Wide Coverage</span>
              <h2 className="text-4xl font-bold text-on-surface mb-6">Beyond the City Limits</h2>
              <p className="text-lg text-on-surface-variant mb-8 leading-relaxed">
                The Atlanta halal experience doesn't end at the perimeter. Our mission is to catalog and connect the vibrant halal hubs thriving in the suburbs. From the bustling corridors of Alpharetta to the community centers in Lawrenceville, Marietta, and Duluth, we map the entire metropolitan spread.
              </p>
              <div className="flex flex-wrap gap-4">
                {["Alpharetta", "Marietta", "Lawrenceville", "Duluth", "Roswell"].map((city, idx) => (
                  <motion.span 
                    key={city}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.4 + (idx * 0.1) }}
                    className="px-5 py-2 border border-outline-variant/30 rounded-full text-sm font-semibold text-on-surface bg-white shadow-sm hover:scale-105 hover:border-primary/50 transition-all duration-300"
                  >
                    {city}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.section>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full py-16 px-10 grid grid-cols-1 md:grid-cols-4 gap-8 bg-surface-container-lowest border-t border-outline-variant/10">
        <div className="flex flex-col gap-6">
          <span className="text-xl font-extrabold tracking-tight text-on-surface">Halal Circle ATL</span>
          <p className="text-sm text-on-surface-variant max-w-xs leading-relaxed">
            Elevating the metropolitan halal experience through community-driven verification and premium discovery.
          </p>
        </div>
        <div>
          <h4 className="text-xs font-bold text-primary mb-6 uppercase tracking-widest">Platform</h4>
          <ul className="flex flex-col gap-4">
            <li><Link className="text-sm text-on-surface-variant hover:text-primary transition-colors" href="/search">Directory Search</Link></li>
            <li><Link className="text-sm text-on-surface-variant hover:text-primary transition-colors" href="/search">Interactive Map</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-bold text-primary mb-6 uppercase tracking-widest">Company</h4>
          <ul className="flex flex-col gap-4">
            <li><Link className="text-sm text-on-surface-variant hover:text-primary transition-colors" href="/about">About Us</Link></li>
            <li><a className="text-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Contact Support</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-bold text-primary mb-6 uppercase tracking-widest">Legal</h4>
          <ul className="flex flex-col gap-4">
            <li><a className="text-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Privacy Policy</a></li>
            <li><a className="text-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Terms of Service</a></li>
          </ul>
        </div>
      </footer>
    </div>
  );
}
