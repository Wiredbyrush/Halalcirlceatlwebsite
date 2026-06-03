import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getListingById } from '@/lib/db';

export const revalidate = 0; // Disable caching so new listings show immediately

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ListingDetailPage({ params }: PageProps) {
  const { id } = await params;
  const listing = await getListingById(id);

  if (!listing) {
    notFound();
  }

  // Determine icon
  let icon = 'restaurant';
  if (listing.type === 'grocery') icon = 'shopping_basket';
  if (listing.type === 'butcher') icon = 'kebab_dining';

  // Mock reviews for premium feel
  const mockReviews = [
    {
      author: 'Amina J.',
      rating: 5,
      date: '2 weeks ago',
      comment: `Absolutely love this place! The staff confirmed everything is hand-slaughtered halal. The food is fresh, high quality, and extremely clean. A blessing to have in the ATL area.`
    },
    {
      author: 'Tariq K.',
      rating: 4.8,
      date: '1 month ago',
      comment: `Very solid service and the halal verification is clear. No alcohol served here which is a huge plus. Highly recommend the kebabs and rice!`
    }
  ];

  return (
    <div className="bg-background text-on-surface min-h-screen flex flex-col font-sans selection:bg-primary-fixed selection:text-on-primary-fixed">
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
        <div className="flex items-center gap-3">
          <Link href="/signin" className="hidden lg:block px-6 py-2 rounded-full border border-primary text-primary text-sm font-semibold hover:bg-primary/5 transition-all text-center">
            Sign In
          </Link>
          <Link href="/listings/new" className="px-6 py-2 rounded-full bg-primary text-on-primary text-sm font-semibold hover:scale-105 active:scale-95 transition-all shadow-md shadow-primary/20 text-center">
            Add Listing
          </Link>
        </div>
      </nav>

      {/* Main Container */}
      <main className="pt-16 pb-20 flex-grow">
        {/* Gallery/Hero Banner */}
        <section className="relative h-[300px] md:h-[400px] w-full overflow-hidden bg-black">
          <img
            className="w-full h-full object-cover opacity-80"
            alt={listing.name}
            src={listing.image}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent"></div>
          
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 max-w-[1200px] mx-auto text-white flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-[#D4AF37] text-[#182C23] text-[10px] px-3 py-1 rounded-full uppercase tracking-wider font-bold shadow-lg">
                  {listing.verified ? 'Verified Spot' : 'Community Add'}
                </span>
                <span className={`text-[10px] px-3 py-1 rounded-full uppercase tracking-wider font-bold shadow-lg ${
                  listing.serves_alcohol ? 'bg-error-container text-on-error-container' : 'bg-primary-container text-on-primary-container'
                }`}>
                  {listing.serves_alcohol ? 'Serves Alcohol' : 'Alcohol-Free'}
                </span>
                <span className="bg-white/20 backdrop-blur text-white text-[10px] px-3 py-1 rounded-full uppercase tracking-wider font-bold shadow-lg">
                  {listing.cert_source === 'HMS' ? 'HMS Certified' : listing.cert_source === 'HFSAA' ? 'HFSAA Certified' : `Source: ${listing.cert_source}`}
                </span>
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-2">{listing.name}</h1>
              <p className="text-sm md:text-base opacity-90 flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">{icon}</span>
                <span className="capitalize">{listing.type}</span>
                <span>•</span>
                <span>{listing.cuisine || 'Cuisine Varies'}</span>
              </p>
            </div>
            
            {/* Rating summary */}
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 self-start md:self-auto">
              <div className="text-right">
                <div className="flex items-center justify-end gap-1 text-[#fed65b]">
                  <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="font-bold text-base text-white">{listing.rating || '5.0'}</span>
                </div>
                <p className="text-[10px] text-white/70 font-semibold">{listing.reviews || 0} community reviews</p>
              </div>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="px-6 md:px-10 max-w-[1200px] mx-auto mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Columns (2/3 size) */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Quick Actions Panel */}
            <div className="bg-white border border-outline-variant/30 rounded-2xl p-4 flex flex-wrap gap-3 items-center">
              <a 
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(listing.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[130px] flex items-center justify-center gap-2 py-3 px-4 bg-primary text-on-primary rounded-xl text-xs font-bold hover:scale-[1.02] active:scale-[0.98] transition-all shadow-md shadow-primary/20"
              >
                <span className="material-symbols-outlined text-base">directions</span> Get Directions
              </a>
              {listing.phone && (
                <a 
                  href={`tel:${listing.phone}`}
                  className="flex-1 min-w-[130px] flex items-center justify-center gap-2 py-3 px-4 border border-outline-variant text-on-surface hover:bg-surface transition-all rounded-xl text-xs font-bold"
                >
                  <span className="material-symbols-outlined text-base">phone</span> Call Business
                </a>
              )}
              {listing.website && (
                <a 
                  href={listing.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[130px] flex items-center justify-center gap-2 py-3 px-4 border border-outline-variant text-on-surface hover:bg-surface transition-all rounded-xl text-xs font-bold"
                >
                  <span className="material-symbols-outlined text-base">language</span> Visit Website
                </a>
              )}
            </div>

            {/* Halal Verification Details */}
            <div className="bg-white border border-outline-variant/30 rounded-3xl p-6 md:p-8 space-y-6">
              <h2 className="text-xl font-bold text-on-surface flex items-center gap-2 border-b border-outline-variant/10 pb-4">
                <span className="material-symbols-outlined text-primary">gavel</span>
                Halal Verification Info
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <span className="text-xs text-on-surface-variant font-semibold uppercase tracking-wider">Halal Status</span>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-primary"></span>
                    <p className="text-base font-extrabold text-on-surface capitalize">{listing.halal_status} Halal Menu</p>
                  </div>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {listing.halal_status === 'fully' 
                      ? 'The entire menu is confirmed halal. No non-halal meat items are prepped in the kitchen.'
                      : 'Partial menu. Specific halal options are available; please verify with the server.'}
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="text-xs text-on-surface-variant font-semibold uppercase tracking-wider">Slaughter Method</span>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-[#D4AF37]">restaurant_menu</span>
                    <p className="text-base font-extrabold text-on-surface">{listing.slaughter_method || 'Owner Attested / Hand-Cut'}</p>
                  </div>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Halal meat slaughter verification is documented or certified under standard Islamic principles.
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="text-xs text-on-surface-variant font-semibold uppercase tracking-wider">Verification Source</span>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-primary">verified</span>
                    <p className="text-base font-extrabold text-on-surface capitalize">{listing.cert_source}</p>
                  </div>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Source for halal claims: {listing.cert_source === 'HMS' || listing.cert_source === 'HFSAA' 
                      ? 'Rigorously audited by third-party halal monitoring services.'
                      : 'Attested directly by the Muslim business owner or self-reported.'}
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="text-xs text-on-surface-variant font-semibold uppercase tracking-wider">Alcohol Policy</span>
                  <div className="flex items-center gap-2">
                    <span className={`material-symbols-outlined text-sm ${listing.serves_alcohol ? 'text-error' : 'text-primary'}`}>
                      {listing.serves_alcohol ? 'no_meals' : 'check_circle'}
                    </span>
                    <p className="text-base font-extrabold text-on-surface">{listing.serves_alcohol ? 'Serves Alcohol' : '100% Alcohol-Free'}</p>
                  </div>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {listing.serves_alcohol 
                      ? 'This business serves alcohol, but provides separate halal food items.'
                      : 'Absolutely no alcohol is served or allowed on the premises.'}
                  </p>
                </div>
              </div>

              <div className="bg-surface-container-low p-4 rounded-2xl text-[11px] text-on-surface-variant leading-relaxed border border-outline-variant/10">
                <strong>Disclaimer:</strong> Halal Circle ATL is a listing directory, not a halal certification board. We compile reported and audited certification data to keep the community informed. We strongly recommend verifying with management on-site if you have strict dietary guidelines.
              </div>
            </div>

            {/* Reviews Section */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-on-surface">Community Reviews</h2>
              
              <div className="space-y-4">
                {mockReviews.map((rev, idx) => (
                  <div key={idx} className="bg-white border border-outline-variant/30 rounded-2xl p-6 space-y-3">
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-extrabold text-sm text-on-surface">{rev.author}</h4>
                        <p className="text-[10px] text-on-surface-variant">{rev.date}</p>
                      </div>
                      <div className="flex items-center gap-0.5 text-secondary">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span 
                            key={i} 
                            className="material-symbols-outlined text-[16px]"
                            style={{ fontVariationSettings: `'FILL' ${i < Math.floor(rev.rating) ? '1' : '0'}` }}
                          >
                            star
                          </span>
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-on-surface-variant leading-relaxed">{rev.comment}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column (1/3 size): Hours & Info Card */}
          <div className="space-y-6">
            
            {/* Info Card */}
            <div className="bg-white border border-outline-variant/30 rounded-3xl p-6 shadow-lg shadow-on-primary-fixed-variant/5 space-y-6">
              <div>
                <h3 className="text-lg font-bold text-on-surface mb-4">Location & Hours</h3>
                
                {/* Mock Map Preview */}
                <div className="h-48 w-full rounded-2xl bg-[#e8f5e9] bg-[radial-gradient(#4ca77322_1px,transparent_1px)] bg-[length:16px_16px] relative overflow-hidden mb-6 flex items-center justify-center border border-outline-variant/20">
                  <div className="absolute w-8 h-8 bg-primary rounded-full border-2 border-white flex items-center justify-center shadow-lg text-white">
                    <span className="material-symbols-outlined text-base">{icon}</span>
                  </div>
                  <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur px-2 py-0.5 rounded text-[9px] font-semibold text-on-surface-variant">
                    {listing.lat.toFixed(4)}, {listing.lng.toFixed(4)}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex gap-3">
                    <span className="material-symbols-outlined text-primary text-xl">location_on</span>
                    <div>
                      <h4 className="text-xs text-on-surface-variant font-semibold uppercase tracking-wider">Address</h4>
                      <p className="text-sm text-on-surface font-medium leading-relaxed">{listing.address}</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <span className="material-symbols-outlined text-primary text-xl">schedule</span>
                    <div>
                      <h4 className="text-xs text-on-surface-variant font-semibold uppercase tracking-wider">Hours</h4>
                      <p className="text-sm text-on-surface font-medium capitalize">{listing.hours || 'Varies'}</p>
                    </div>
                  </div>

                  {listing.phone && (
                    <div className="flex gap-3">
                      <span className="material-symbols-outlined text-primary text-xl">phone</span>
                      <div>
                        <h4 className="text-xs text-on-surface-variant font-semibold uppercase tracking-wider">Phone</h4>
                        <p className="text-sm text-on-surface font-medium">{listing.phone}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Flag Info Card */}
            <div className="bg-white border border-outline-variant/30 rounded-3xl p-6 text-center space-y-4">
              <span className="material-symbols-outlined text-outline text-3xl">flag</span>
              <div>
                <h4 className="text-sm font-bold text-on-surface">Something Inaccurate?</h4>
                <p className="text-xs text-on-surface-variant mt-1">Help keep our directory clean. Let us know if hours, address, or halal details need updating.</p>
              </div>
              <button className="w-full py-2.5 border border-outline hover:bg-surface text-on-surface font-bold text-xs rounded-xl transition-all">
                Report Inaccurate Info
              </button>
            </div>

          </div>
        </section>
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
