'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function NewListingPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    type: 'restaurant',
    cuisine: '',
    address: '',
    phone: '',
    website: '',
    hours: '11:00 AM - 10:00 PM',
    halal_status: 'fully',
    cert_source: 'self-reported',
    serves_alcohol: false,
    slaughter_method: 'Hand Slaughtered (Zabiha)',
    image: '',
    google_maps_link: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    
    if (!formData.name.trim() || !formData.address.trim()) {
      setErrorMsg('Please enter both business name and address.');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const res = await fetch('/api/listings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Failed to create listing');
      }
      
      const newListing = await res.json();
      router.push(`/listings/${newListing.id}`);
      router.refresh();
    } catch (err: unknown) {
      console.error('Error submitting listing:', err);
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setIsSubmitting(false);
    }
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

      {/* Form Container */}
      <main className="pt-28 pb-20 flex-grow px-6">
        <div className="max-w-[700px] mx-auto bg-white border border-outline-variant/30 rounded-3xl p-6 md:p-10 shadow-xl shadow-on-primary-fixed-variant/5">
          <div className="text-center mb-8">
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-on-surface mb-2">Add a New Halal Spot</h1>
            <p className="text-sm text-on-surface-variant max-w-md mx-auto">
              Help grow the circle. Submit verified business info to make discovery easier for the Muslim community in Atlanta.
            </p>
          </div>

          {errorMsg && (
            <div className="bg-error-container/40 border border-error/20 text-error p-4 rounded-2xl text-xs font-semibold mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-base">error</span>
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Business Info */}
            <div className="space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-primary border-b border-outline-variant/15 pb-2">Business Information</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-on-surface-variant" htmlFor="name">Business Name *</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Kebab House"
                    className="w-full bg-surface border border-outline-variant/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-on-surface-variant" htmlFor="type">Business Type *</label>
                  <select
                    id="type"
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    className="w-full bg-surface border border-outline-variant/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none"
                  >
                    <option value="restaurant">Restaurant</option>
                    <option value="butcher">Butcher / Meat Shop</option>
                    <option value="grocery">Grocery Store</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-on-surface-variant" htmlFor="cuisine">Cuisine / Subcategory</label>
                  <input
                    id="cuisine"
                    name="cuisine"
                    type="text"
                    value={formData.cuisine}
                    onChange={handleChange}
                    placeholder="e.g. Mediterranean, Indo-Pak"
                    className="w-full bg-surface border border-outline-variant/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-on-surface-variant" htmlFor="phone">Phone Number</label>
                  <input
                    id="phone"
                    name="phone"
                    type="text"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. (404) 555-0100"
                    className="w-full bg-surface border border-outline-variant/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-on-surface-variant" htmlFor="address">Full Address *</label>
                <input
                  id="address"
                  name="address"
                  type="text"
                  required
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Street, City, State, ZIP"
                  className="w-full bg-surface border border-outline-variant/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-on-surface-variant" htmlFor="website">Website Link</label>
                  <input
                    id="website"
                    name="website"
                    type="url"
                    value={formData.website}
                    onChange={handleChange}
                    placeholder="https://example.com"
                    className="w-full bg-surface border border-outline-variant/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-on-surface-variant" htmlFor="hours">Open Hours</label>
                  <input
                    id="hours"
                    name="hours"
                    type="text"
                    value={formData.hours}
                    onChange={handleChange}
                    placeholder="e.g. 11:00 AM - 10:00 PM"
                    className="w-full bg-surface border border-outline-variant/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-on-surface-variant" htmlFor="google_maps_link">Google Maps Link (Optional)</label>
                  <input
                    id="google_maps_link"
                    name="google_maps_link"
                    type="url"
                    value={formData.google_maps_link}
                    onChange={handleChange}
                    placeholder="https://maps.google.com/..."
                    className="w-full bg-surface border border-outline-variant/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  />
                  <p className="text-[10px] text-on-surface-variant">We&apos;ll automatically fetch the main photo from this link.</p>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-on-surface-variant" htmlFor="image">Direct Photo URL (Optional)</label>
                  <input
                    id="image"
                    name="image"
                    type="url"
                    value={formData.image}
                    onChange={handleChange}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full bg-surface border border-outline-variant/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  />
                  <p className="text-[10px] text-on-surface-variant">Provide a direct link to an image (e.g. .jpg, .png)</p>
                </div>
              </div>
            </div>

            {/* Halal Details */}
            <div className="space-y-4 pt-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-primary border-b border-outline-variant/15 pb-2">Halal Details</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-on-surface-variant" htmlFor="halal_status">Halal Status *</label>
                  <select
                    id="halal_status"
                    name="halal_status"
                    value={formData.halal_status}
                    onChange={handleChange}
                    className="w-full bg-surface border border-outline-variant/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none"
                  >
                    <option value="fully">Fully Halal Menu</option>
                    <option value="partial">Partial Halal Options</option>
                    <option value="varies">Halal Status Varies</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-on-surface-variant" htmlFor="cert_source">Halal Verification Source *</label>
                  <select
                    id="cert_source"
                    name="cert_source"
                    value={formData.cert_source}
                    onChange={handleChange}
                    className="w-full bg-surface border border-outline-variant/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none"
                  >
                    <option value="self-reported">Self-Reported / Menu Tagged</option>
                    <option value="owner-attested">Owner-Attested Muslim Owner</option>
                    <option value="HMS">HMS Certified</option>
                    <option value="HFSAA">HFSAA Certified</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-on-surface-variant" htmlFor="slaughter_method">Slaughter Method Details</label>
                  <input
                    id="slaughter_method"
                    name="slaughter_method"
                    type="text"
                    value={formData.slaughter_method}
                    onChange={handleChange}
                    placeholder="e.g. Hand Slaughtered (Zabiha)"
                    className="w-full bg-surface border border-outline-variant/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  />
                </div>

                <div className="flex items-center gap-3 pt-6">
                  <input
                    id="serves_alcohol"
                    name="serves_alcohol"
                    type="checkbox"
                    checked={formData.serves_alcohol}
                    onChange={handleChange}
                    className="w-5 h-5 accent-primary border border-outline-variant rounded-md focus:ring-primary focus:ring-2"
                  />
                  <label className="text-xs font-semibold text-on-surface-variant" htmlFor="serves_alcohol">
                    This business serves alcohol
                  </label>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="pt-6 border-t border-outline-variant/15 flex justify-end gap-3">
              <Link href="/search" className="px-6 py-3 border border-outline hover:bg-surface text-on-surface text-xs font-bold rounded-xl transition-all">
                Cancel
              </Link>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-8 py-3 bg-primary text-on-primary text-xs font-bold rounded-xl hover:scale-102 active:scale-98 hover:shadow-lg hover:shadow-primary/20 transition-all disabled:opacity-50 disabled:pointer-events-none"
              >
                {isSubmitting ? 'Submitting...' : 'Publish Listing'}
              </button>
            </div>

          </form>
        </div>
      </main>
    </div>
  );
}
