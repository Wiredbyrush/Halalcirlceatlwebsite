'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setMessage('Successfully signed in! Redirecting to home...');
      setTimeout(() => {
        router.push('/');
        router.refresh();
      }, 1500);
    }, 1000);
  };

  return (
    <div className="bg-background text-on-surface min-h-screen flex flex-col font-sans selection:bg-primary-fixed selection:text-on-primary-fixed">
      {/* Top Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center gap-4 px-4 md:px-6 py-3 bg-white/80 backdrop-blur-xl border-b border-outline-variant/30 shadow-lg w-full">
        <Link href="/" className="flex items-center gap-2 min-w-0 hover:opacity-90 transition-opacity">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center overflow-hidden flex-shrink-0">
            <img
              className="w-full h-full object-cover"
              alt="Halal Circle ATL Logo"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdsD9ojyenUCU7pLDbYi2bJog1F_zIUQz-OWvcwkC-BjsWIk4h7nmjVmq3wyp-j2_FJ-TTQ49zyRkrX4VJZkHHSfh8wys1CO__oENgriKphwVM8VbA01Sqs4KK-cJglFrHWyl_8cMjnJGcW176lMIacJxiOgE2yQL5Ja13mkP4HvfJy35SCzVmTYW_EXxyi2yGaHHR1xKc2F91Wm6o8JXCgOa9C55mydd1OASeukW7dNasIaFyt2IIk-MpCkd6n8dArYeALHdWxqH8"
            />
          </div>
          <span className="font-extrabold tracking-tight text-on-surface text-lg sm:text-xl truncate">Halal Circle ATL</span>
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
          <Link className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors" href="/about">
            About Us
          </Link>
        </div>
        <div className="flex items-center gap-2 md:gap-3 flex-shrink-0">
          <Link href="/signin" className="hidden lg:block px-6 py-2 rounded-full border border-primary text-primary text-sm font-semibold hover:bg-primary/5 transition-all text-center">
            Sign In
          </Link>
          <Link href="/listings/new" className="px-4 md:px-6 py-2 rounded-full bg-primary text-on-primary text-xs md:text-sm font-semibold hover:scale-105 active:scale-95 transition-all shadow-md shadow-primary/20 text-center whitespace-nowrap">
            Add Listing
          </Link>
        </div>
      </nav>

      {/* Main Container */}
      <main className="flex-grow flex items-center justify-center pt-24 px-6 pb-12">
        <div className="w-full max-w-[450px] bg-white border border-outline-variant/30 rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(rgb(0, 109, 64) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          ></div>

          <div className="text-center mb-8 relative">
            <h1 className="text-2xl font-extrabold text-on-surface mb-2">Welcome Back</h1>
            <p className="text-xs text-on-surface-variant">Sign in to your Halal Circle ATL account to claim spots, add reviews, and bookmark favorites.</p>
          </div>

          {message && (
            <div className="bg-primary/10 border border-primary/20 text-primary p-4 rounded-2xl text-xs font-semibold mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-base animate-pulse">check_circle</span>
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 relative">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-on-surface-variant" htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@domain.com"
                className="w-full bg-surface border border-outline-variant/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold text-on-surface-variant" htmlFor="password">Password</label>
                <a href="#" className="text-[10px] font-bold text-primary hover:underline">Forgot password?</a>
              </div>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-surface border border-outline-variant/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-primary text-on-primary text-sm font-bold rounded-xl hover:scale-[1.01] active:scale-[0.99] transition-all hover:shadow-lg hover:shadow-primary/20 disabled:opacity-50"
              >
                {isSubmitting ? 'Signing In...' : 'Sign In'}
              </button>
            </div>
          </form>

          <div className="mt-8 text-center border-t border-outline-variant/15 pt-6 text-xs text-on-surface-variant relative">
            Don&apos;t have an account yet?{' '}
            <a href="#" className="font-bold text-primary hover:underline">Sign Up</a>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-6 text-center border-t border-outline-variant/10 text-xs text-on-surface-variant opacity-75">
        © 2026 Halal Circle ATL. Secure Authentication.
      </footer>
    </div>
  );
}
