'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function PremiumPage() {
  const [successPlan, setSuccessPlan] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubscribe = (planName: string) => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccessPlan(planName);
    }, 1200);
  };

  return (
    <div className="bg-background text-on-surface min-h-screen flex flex-col font-sans selection:bg-primary-fixed selection:text-on-primary-fixed">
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
          <Link className="text-sm font-semibold text-primary border-b-2 border-primary pb-1 transition-all" href="/premium">
            Pricing
          </Link>
          <Link className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors" href="/community">
            Community
          </Link>
          <Link className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors" href="/about">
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
      <main className="pt-28 pb-20 flex-grow max-w-[1100px] mx-auto px-6 w-full">
        {/* Header Section */}
        <div className="text-center space-y-4 mb-16">
          <span className="bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">Pricing Plans</span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-on-surface">Join the Inner Circle</h1>
          <p className="text-base md:text-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
            Support Atlanta&apos;s halal directory. Gain access to premium perks, exclusive Ramadan guide booklets, and partner discount rates.
          </p>
        </div>

        {successPlan && (
          <div className="max-w-[600px] mx-auto bg-primary/10 border border-primary/20 text-primary p-6 rounded-3xl text-sm font-semibold mb-12 text-center flex flex-col items-center justify-center space-y-3">
            <span className="material-symbols-outlined text-4xl animate-bounce">celebration</span>
            <div>
              <h3 className="font-extrabold text-base text-on-surface">Welcome to the Inner Circle!</h3>
              <p className="text-xs text-on-surface-variant mt-1">You have successfully subscribed to the <strong>{successPlan}</strong> plan.</p>
            </div>
            <button 
              onClick={() => setSuccessPlan(null)}
              className="px-4 py-2 bg-primary text-on-primary rounded-xl text-xs font-bold hover:scale-105 active:scale-95 transition-all"
            >
              Okay, Great!
            </button>
          </div>
        )}

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Free Plan */}
          <div className="bg-white border border-outline-variant/30 rounded-3xl p-8 space-y-6 flex flex-col justify-between shadow-sm">
            <div>
              <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Free Member</span>
              <h2 className="text-3xl font-extrabold text-on-surface mt-2">$0 <span className="text-xs font-medium text-on-surface-variant">/ forever</span></h2>
              <p className="text-xs text-on-surface-variant mt-3 leading-relaxed">Basic discovery tool for finding local ATL halal listings near you.</p>
              
              <ul className="space-y-4 pt-6 text-xs text-on-surface border-t border-outline-variant/10 mt-6">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-sm">check</span>
                  Search restaurants & groceries
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-sm">check</span>
                  View interactive map directions
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-sm">check</span>
                  Read halal verification source notes
                </li>
              </ul>
            </div>
            
            <button
              onClick={() => handleSubscribe('Free Member')}
              disabled={isSubmitting || successPlan !== null}
              className="w-full py-3 bg-surface border border-outline text-on-surface font-bold text-xs rounded-xl hover:bg-surface-container transition-all"
            >
              Get Started
            </button>
          </div>

          {/* Card 2: Premium Member (Recommended) */}
          <div className="bg-white border-2 border-primary rounded-3xl p-8 space-y-6 flex flex-col justify-between shadow-xl relative scale-[1.03]">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-on-primary px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
              Recommended
            </div>
            
            <div>
              <span className="text-xs font-bold text-primary uppercase tracking-wider">Premium Member</span>
              <h2 className="text-3xl font-extrabold text-on-surface mt-2">$4.99 <span className="text-xs font-medium text-on-surface-variant">/ month</span></h2>
              <p className="text-xs text-on-surface-variant mt-3 leading-relaxed">Unlock the full directory potential and support the community verification operations.</p>
              
              <ul className="space-y-4 pt-6 text-xs text-on-surface border-t border-outline-variant/10 mt-6">
                <li className="flex items-center gap-2 font-bold">
                  <span className="material-symbols-outlined text-primary text-sm">check</span>
                  All Free features included
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-sm">check</span>
                  Exclusive Ramadan night-market guides
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-sm">check</span>
                  Up to 15% discount at partner spots
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-sm">check</span>
                  Add spots to forum & start discussions
                </li>
              </ul>
            </div>
            
            <button
              onClick={() => handleSubscribe('Premium Member')}
              disabled={isSubmitting || successPlan !== null}
              className="w-full py-3.5 bg-primary text-on-primary font-bold text-xs rounded-xl hover:scale-[1.01] active:scale-[0.99] transition-all hover:shadow-lg hover:shadow-primary/20"
            >
              Join the Circle
            </button>
          </div>

          {/* Card 3: Business Premium */}
          <div className="bg-white border border-outline-variant/30 rounded-3xl p-8 space-y-6 flex flex-col justify-between shadow-sm">
            <div>
              <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Business Partner</span>
              <h2 className="text-3xl font-extrabold text-on-surface mt-2">$19.99 <span className="text-xs font-medium text-on-surface-variant">/ month</span></h2>
              <p className="text-xs text-on-surface-variant mt-3 leading-relaxed">Claim your business listing, customize profile details, and highlight verification sources.</p>
              
              <ul className="space-y-4 pt-6 text-xs text-on-surface border-t border-outline-variant/10 mt-6">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-sm">check</span>
                  Claim and manage your listing
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-sm">check</span>
                  Add phone, website, and photos
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-sm">check</span>
                  Show verified certificate badges
                </li>
                <li className="flex items-center gap-2 font-semibold text-primary">
                  <span className="material-symbols-outlined text-primary text-sm">check</span>
                  Include in Featured spots grid
                </li>
              </ul>
            </div>
            
            <button
              onClick={() => handleSubscribe('Business Partner')}
              disabled={isSubmitting || successPlan !== null}
              className="w-full py-3 bg-surface border border-outline text-on-surface font-bold text-xs rounded-xl hover:bg-surface-container transition-all"
            >
              Claim Business
            </button>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-16 px-10 grid grid-cols-1 md:grid-cols-4 gap-8 bg-surface-container-lowest border-t border-outline-variant/10">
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
