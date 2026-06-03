'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LandingPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push('/search');
    }
  };

  return (
    <div className="bg-background text-on-surface min-h-screen selection:bg-primary-fixed selection:text-on-primary-fixed">
      {/* Top Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 py-3 bg-white/80 backdrop-blur-xl border-b border-outline-variant/30 shadow-lg shadow-on-primary-fixed-variant/5 w-full">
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
          <Link className="text-sm font-semibold text-primary border-b-2 border-primary pb-1 transition-all" href="/">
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
        <div className="flex items-center gap-3">
          <Link href="/signin" className="hidden lg:block px-6 py-2 rounded-full border border-primary text-primary text-sm font-semibold hover:bg-primary/5 transition-all text-center">
            Sign In
          </Link>
          <Link href="/listings/new" className="px-6 py-2 rounded-full bg-primary text-on-primary text-sm font-semibold hover:scale-105 active:scale-95 transition-all shadow-md shadow-primary/20 text-center">
            Add Listing
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pb-20 pt-24">
        {/* Hero Section */}
        <section className="px-4 md:px-10 max-w-[1200px] mx-auto text-center mb-16 py-20 rounded-3xl relative overflow-hidden bg-gradient-to-br from-surface-container-low to-surface-container">
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(rgb(0, 109, 64) 0.5px, transparent 0.5px)',
              backgroundSize: '24px 24px',
            }}
          ></div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-on-surface mb-4 relative tracking-tight">
            Your Trusted Guide to <span className="text-primary">Halal in ATL</span>
          </h1>
          <p className="text-base md:text-lg text-on-surface-variant max-w-2xl mx-auto mb-10 relative">
            Discover verified restaurants, butchers, and groceries across Atlanta&apos;s vibrant metropolitan landscape.
          </p>
          <div className="max-w-3xl mx-auto mb-8 relative">
            <form onSubmit={handleSearchSubmit} className="glass-surface glass-border ambient-shadow rounded-2xl flex items-center p-2 pl-6 focus-within:ring-2 ring-primary/20 transition-all">
              <span className="material-symbols-outlined text-outline">search</span>
              <input
                className="w-full bg-transparent border-none focus:ring-0 text-base py-4 px-4 placeholder:text-outline/60 focus:outline-none"
                placeholder="Search by restaurant name, category, or cuisine..."
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="bg-primary text-on-primary text-sm font-semibold px-8 py-3 rounded-xl hover:bg-on-primary-fixed-variant transition-colors">
                Search
              </button>
            </form>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/search?category=restaurant"
              className="px-6 py-2 rounded-full glass-surface glass-border border-outline-variant/30 text-on-surface-variant text-sm font-semibold flex items-center gap-2 hover:bg-primary hover:text-on-primary hover:border-primary transition-all duration-300"
            >
              <span className="material-symbols-outlined text-[20px]">restaurant</span> Restaurants
            </Link>
            <Link
              href="/search?category=butcher"
              className="px-6 py-2 rounded-full glass-surface glass-border border-outline-variant/30 text-on-surface-variant text-sm font-semibold flex items-center gap-2 hover:bg-primary hover:text-on-primary hover:border-primary transition-all duration-300"
            >
              <span className="material-symbols-outlined text-[20px]">nutrition</span> Butchers
            </Link>
            <Link
              href="/search?category=grocery"
              className="px-6 py-2 rounded-full glass-surface glass-border border-outline-variant/30 text-on-surface-variant text-sm font-semibold flex items-center gap-2 hover:bg-primary hover:text-on-primary hover:border-primary transition-all duration-300"
            >
              <span className="material-symbols-outlined text-[20px]">shopping_basket</span> Groceries
            </Link>
            <Link
              href="/search?category=bakery"
              className="px-6 py-2 rounded-full glass-surface glass-border border-outline-variant/30 text-on-surface-variant text-sm font-semibold flex items-center gap-2 hover:bg-primary hover:text-on-primary hover:border-primary transition-all duration-300"
            >
              <span className="material-symbols-outlined text-[20px]">bakery_dining</span> Bakeries
            </Link>
          </div>
        </section>

        {/* Featured Spots Section */}
        <section className="px-4 md:px-10 max-w-[1200px] mx-auto py-10">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-on-surface mb-2">Featured Spots</h2>
              <p className="text-sm md:text-base text-on-surface-variant">Handpicked local favorites verified for the community.</p>
            </div>
            <Link className="text-sm font-semibold text-primary flex items-center gap-1 hover:underline underline-offset-4" href="/search">
              View All Listings <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Featured Card 1 */}
            <div className="group glass-surface glass-border ambient-shadow rounded-2xl overflow-hidden hover:scale-[1.02] transition-all duration-500">
              <div className="relative h-64 overflow-hidden">
                <img
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  alt="The Halal Guys Midtown"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAeVW2UYUo3AGGDI-zTyJmlhgUVoXL5do_JUJ3lyXcL5B_7OvIEtY_O1pbOqPFis2xJhfVAl23kDRxFzxxJi6o3_ai-ihIda_bOMhRzUPYzn_sq-0RJa-BT-vRRrSHB6c1C96shOdnEGcPNnrs5h0-muPr4Xa3TzOL2wrJv5uNAu_xLK_M8S9Wa1T8gDtZQ7KGrnI5i5Paqwh-AheVFzxtLQBKn1PsBJd8nCF8Jn-8-gIsiC9pCGyJlnm5e-wY11kmF35Ynf4T7Jm6j"
                />
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  <span className="bg-[#D4AF37] text-[#182C23] text-[10px] px-3 py-1 rounded-full uppercase tracking-wider font-bold">HMS Certified</span>
                  <span className="bg-primary-container/90 backdrop-blur-md text-on-primary-container text-[10px] px-3 py-1 rounded-full uppercase tracking-wider font-bold">Alcohol-Free</span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-on-surface">The Halal Guys Midtown</h3>
                  <div className="flex items-center gap-1 bg-secondary-container px-2 py-1 rounded-lg">
                    <span className="material-symbols-outlined text-[16px] text-[#D4AF37]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="text-xs font-bold text-on-secondary-container">4.8</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-on-surface-variant mb-4">
                  <span className="material-symbols-outlined text-[18px]">location_on</span>
                  <span className="text-sm">Midtown, Atlanta</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="bg-surface-variant text-on-surface-variant px-3 py-1 rounded-md text-xs font-semibold">Mediterranean</span>
                  <span className="bg-surface-variant text-on-surface-variant px-3 py-1 rounded-md text-xs font-semibold">Fast Casual</span>
                </div>
              </div>
            </div>

            {/* Featured Card 2 */}
            <div className="group glass-surface glass-border ambient-shadow rounded-2xl overflow-hidden hover:scale-[1.02] transition-all duration-500">
              <div className="relative h-64 overflow-hidden">
                <img
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  alt="Artisan Burgers Buckhead"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJUlgRrN9Zj5iNymPeza0H6Z39iMaMmTQ10yPD5YHxpGxCbSVxPamja_sBB6GHUGK0uIEBeF6LIzYEBvb2ihIBLjYym4zqOXGCgwGgipmdQVNqIsxZfFWXfldHhxlV5GwJ2OJ37CH23ePwHojpa3ctBntpYqha7b2QUNPHKxtpe1nxyKxnwnCTGSVTwR3qv0ftCRAm2zMLaMYCCp0fxsqMBRweTuyIxnIEXyfTtU26MBw0M-DL8g232fJAEcjraH8Q-VgFIBCo6PIa"
                />
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  <span className="bg-primary-container/90 backdrop-blur-md text-on-primary-container text-[10px] px-3 py-1 rounded-full uppercase tracking-wider font-bold">Muslim Owned</span>
                  <span className="bg-[#D4AF37] text-[#182C23] text-[10px] px-3 py-1 rounded-full uppercase tracking-wider font-bold">HMS Certified</span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-on-surface">Artisan Burgers Buckhead</h3>
                  <div className="flex items-center gap-1 bg-secondary-container px-2 py-1 rounded-lg">
                    <span className="material-symbols-outlined text-[16px] text-[#D4AF37]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="text-xs font-bold text-on-secondary-container">4.9</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-on-surface-variant mb-4">
                  <span className="material-symbols-outlined text-[18px]">location_on</span>
                  <span className="text-sm">Buckhead, Atlanta</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="bg-surface-variant text-on-surface-variant px-3 py-1 rounded-md text-xs font-semibold">American</span>
                  <span className="bg-surface-variant text-on-surface-variant px-3 py-1 rounded-md text-xs font-semibold">Gourmet</span>
                </div>
              </div>
            </div>

            {/* Featured Card 3 */}
            <div className="group glass-surface glass-border ambient-shadow rounded-2xl overflow-hidden hover:scale-[1.02] transition-all duration-500">
              <div className="relative h-64 overflow-hidden">
                <img
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  alt="Zayka Indo-Pak Decatur"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBr6I0NbZpH-sf7cgSS_XajxEsLZtsrVyrTvfywqNCVW8apnW27grJY5yVaH2NJLSI5wDojazRJ7QK51VRysmrJz6YdpO4AneHYV1vbDYbOwi4JKUzp93VGYpiNgn4s_P6OIwYzDi1m9NNTdqF0lXc0xW6fxdunt1yS7r3K_tP4Dyk_NjvLorreOKDk1BTCJaCoNvPbl-hO0eFbWQQT29VpjXhoeaoFuaj6srz5Wqfv2cHTHrlEf04uh4RtNfV81TVAIgE8DUFqpWD2"
                />
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  <span className="bg-[#D4AF37] text-[#182C23] text-[10px] px-3 py-1 rounded-full uppercase tracking-wider font-bold">Featured</span>
                  <span className="bg-primary-container/90 backdrop-blur-md text-on-primary-container text-[10px] px-3 py-1 rounded-full uppercase tracking-wider font-bold">Muslim Owned</span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-on-surface">Zayka Indo-Pak Decatur</h3>
                  <div className="flex items-center gap-1 bg-secondary-container px-2 py-1 rounded-lg">
                    <span className="material-symbols-outlined text-[16px] text-[#D4AF37]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="text-xs font-bold text-on-secondary-container">4.7</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-on-surface-variant mb-4">
                  <span className="material-symbols-outlined text-[18px]">location_on</span>
                  <span className="text-sm">Decatur, GA</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="bg-surface-variant text-on-surface-variant px-3 py-1 rounded-md text-xs font-semibold">Indo-Pak</span>
                  <span className="bg-surface-variant text-on-surface-variant px-3 py-1 rounded-md text-xs font-semibold">Traditional</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Join the Inner Circle Section */}
        <section className="mt-20 px-4 md:px-10 max-w-[1200px] mx-auto">
          <div className="relative rounded-3xl overflow-hidden min-h-[400px] flex items-center px-10 md:px-20 group">
            <div className="absolute inset-0 z-0">
              <img
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                alt="Atlanta Skyline during golden hour"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqWzua-qwJMxoUHErmSNqWffiDg5yVi-C6tHLNyi0uR1YREE5kMjM7pxdsr4e49Fe1MAxz-NdqY5rGmVUdyXmbEaQ8ynxlVn-wrCFEIuN8_EMoorCw8slV35bW-O7QurHfLSI7xYHiP9dnJvcYQs3ZzWTtP4FeGL86UgtnMp5OFFUvlaQ5WxDLPe1XmAF73Bh5xfwpK0wFvU6j1eIg5QO77d0bou62Pfb3TS2__Tjf7ehUuOHazqxOYkJ-Cyu2XwowtCQIN5VDoV8m"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/40"></div>
            </div>
            <div className="relative z-10 max-w-xl text-on-primary">
              <h2 className="text-3xl font-bold mb-4">Join the Inner Circle</h2>
              <p className="text-base md:text-lg mb-8 opacity-90">
                Become a part of Atlanta&apos;s premier halal community. Get early access to new reviews, exclusive partner discounts, and community events.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/premium" className="px-8 py-3 bg-[#D4AF37] text-[#182C23] text-sm font-semibold rounded-xl hover:scale-105 transition-all text-center">
                  Join Premium
                </Link>
                <Link href="/listings/new" className="px-8 py-3 border border-on-primary text-on-primary text-sm font-semibold rounded-xl hover:bg-on-primary/10 transition-all text-center">
                  List Your Business
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-20 px-10 grid grid-cols-1 md:grid-cols-4 gap-8 bg-surface-container-lowest border-t border-outline-variant/10">
        <div className="flex flex-col gap-6">
          <span className="text-xl font-extrabold tracking-tight text-on-surface">Halal Circle ATL</span>
          <p className="text-sm text-on-surface-variant max-w-xs leading-relaxed">
            Elevating the metropolitan halal experience through community-driven verification and premium discovery.
          </p>
          <div className="flex gap-4">
            <a className="w-10 h-10 rounded-full glass-surface glass-border flex items-center justify-center text-primary hover:bg-primary hover:text-on-primary transition-all" href="#">
              <span className="material-symbols-outlined text-[20px]">public</span>
            </a>
            <a className="w-10 h-10 rounded-full glass-surface glass-border flex items-center justify-center text-primary hover:bg-primary hover:text-on-primary transition-all" href="#">
              <span className="material-symbols-outlined text-[20px]">chat</span>
            </a>
          </div>
        </div>
        <div>
          <h4 className="text-xs font-bold text-primary mb-6 uppercase tracking-widest">Platform</h4>
          <ul className="flex flex-col gap-4">
            <li><Link className="text-sm text-on-surface-variant hover:text-primary transition-colors" href="/search">Directory Search</Link></li>
            <li><Link className="text-sm text-on-surface-variant hover:text-primary transition-colors" href="/search">Interactive Map</Link></li>
            <li><Link className="text-sm text-on-surface-variant hover:text-primary transition-colors" href="/premium">Partner Program</Link></li>
            <li><Link className="text-sm text-on-surface-variant hover:text-primary transition-colors" href="/community">Community Forum</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-bold text-primary mb-6 uppercase tracking-widest">Company</h4>
          <ul className="flex flex-col gap-4">
            <li><Link className="text-sm text-on-surface-variant hover:text-primary transition-colors" href="/about">About Us</Link></li>
            <li><a className="text-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Contact Support</a></li>
            <li><a className="text-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Privacy Policy</a></li>
            <li><a className="text-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Terms of Service</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-bold text-primary mb-6 uppercase tracking-widest">Stay Updated</h4>
          <p className="text-sm text-on-surface-variant mb-4">Subscribe for the latest certified spots in your inbox.</p>
          <div className="flex gap-2">
            <input className="bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-2 w-full focus:ring-primary focus:border-primary text-sm focus:outline-none" placeholder="Email address" type="email" />
            <button className="bg-primary text-on-primary px-4 py-2 rounded-xl">
              <span className="material-symbols-outlined text-sm">send</span>
            </button>
          </div>
        </div>
        <div className="md:col-span-4 flex flex-col md:flex-row justify-between items-center mt-10 pt-10 border-t border-outline-variant/10 opacity-70">
          <p className="text-sm text-on-surface-variant">© 2026 Halal Circle ATL. Elevating the metropolitan halal experience.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a className="text-xs text-on-surface-variant hover:text-primary transition-colors" href="#">Instagram</a>
            <a className="text-xs text-on-surface-variant hover:text-primary transition-colors" href="#">Twitter</a>
            <a className="text-xs text-on-surface-variant hover:text-primary transition-colors" href="#">LinkedIn</a>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation (Mobile Only) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center pt-2 pb-safe px-4 bg-surface/90 backdrop-blur-2xl border-t border-outline-variant/20 shadow-[0_-10px_40px_rgba(24,44,35,0.08)]">
        <Link className="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-xl px-4 py-1" href="/">
          <span className="material-symbols-outlined">explore</span>
          <span className="text-[10px] font-semibold">Explore</span>
        </Link>
        <Link className="flex flex-col items-center justify-center text-on-surface-variant" href="/search">
          <span className="material-symbols-outlined">search</span>
          <span className="text-[10px] font-semibold">Search</span>
        </Link>
        <Link className="flex flex-col items-center justify-center text-on-surface-variant" href="#">
          <span className="material-symbols-outlined">bookmark</span>
          <span className="text-[10px] font-semibold">Saved</span>
        </Link>
        <Link className="flex flex-col items-center justify-center text-on-surface-variant" href="#">
          <span className="material-symbols-outlined">person</span>
          <span className="text-[10px] font-semibold">Profile</span>
        </Link>
      </nav>
    </div>
  );
}
