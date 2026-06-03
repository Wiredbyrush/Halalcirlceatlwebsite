'use client';

import { useState, useEffect, Suspense, useMemo, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import GoogleMap, { type MapListing } from './GoogleMap';

interface Listing extends MapListing {
  id: string;
  title: string;
  category: string;
  categoryLabel: string;
  rating: number;
  reviews: number;
  status: string;
  address: string;
  lat: number;
  lng: number;
  distanceMiles?: number;
  isFeatured: boolean;
  image: string;
  icon: string;
}

interface ApiListing {
  id: string;
  name: string;
  type: string;
  cuisine?: string;
  address: string;
  lat: number | string;
  lng: number | string;
  hours?: string;
  featured?: boolean;
  image?: string;
  rating?: number;
  reviews?: number;
}

function distanceMilesBetween(from: google.maps.LatLngLiteral, to: google.maps.LatLngLiteral) {
  const earthRadiusMiles = 3958.8;
  const toRadians = (value: number) => value * Math.PI / 180;
  const dLat = toRadians(to.lat - from.lat);
  const dLng = toRadians(to.lng - from.lng);
  const fromLat = toRadians(from.lat);
  const toLat = toRadians(to.lat);

  const a = Math.sin(dLat / 2) ** 2 +
    Math.cos(fromLat) * Math.cos(toLat) * Math.sin(dLng / 2) ** 2;

  return earthRadiusMiles * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function SearchPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialCategory = searchParams.get('category') || 'all';
  const initialQuery = searchParams.get('q') || '';

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [activeListing, setActiveListing] = useState<Listing | null>(null);
  const [allListings, setAllListings] = useState<Listing[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [userLocation, setUserLocation] = useState<google.maps.LatLngLiteral | null>(null);
  const [locationError, setLocationError] = useState('');

  const handleResetSearch = (e: React.MouseEvent) => {
    e.preventDefault();
    setSearchQuery('');
    setSelectedCategory('all');
    setActiveListing(null);
    router.push('/search');
  };

  const handleNearMe = () => {
    setLocationError('');

    if (!navigator.geolocation) {
      setLocationError('Location is not available in this browser.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      () => {
        setLocationError('Allow location access to sort by distance.');
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  };

  // Fetch listings from API
  useEffect(() => {
    async function loadListings() {
      try {
        const res = await fetch('/api/listings');
        const dbListings = await res.json() as ApiListing[];
        
        // Map database listings to frontend listings.
        const mappedListings = dbListings.map((dbItem) => {
          let icon = 'restaurant';
          if (dbItem.type === 'grocery') icon = 'shopping_basket';
          if (dbItem.type === 'butcher') icon = 'kebab_dining';
          
          return {
            id: dbItem.id,
            title: dbItem.name,
            category: dbItem.type,
            categoryLabel: dbItem.cuisine || (dbItem.type === 'restaurant' ? 'Restaurant' : dbItem.type === 'grocery' ? 'Grocery' : 'Butcher'),
            rating: dbItem.rating || 5.0,
            reviews: dbItem.reviews || 0,
            status: dbItem.hours || 'Hours unavailable',
            address: dbItem.address,
            lat: Number(dbItem.lat),
            lng: Number(dbItem.lng),
            isFeatured: dbItem.featured || false,
            image: dbItem.image || 'https://lh3.googleusercontent.com/aida-public/AB6AXuCxu3MavXH6Uzpc2MUWfVamhoAILmVAQ6_2Q4BebEeChMfPtkC5s2Q911HwdxZUGFuNxUSyGP-3M0Y20ZNxfEMbg9jLJE4f5_kbfqQ3nvJgzKA_P2VoMxX_cmIi3QzW7NoPoLtUjOwMz_UY6Hs1jypmorATtJjennvchFfuYCw2FHMavIc685SsiXFohhJZqYiQ_fHJc8q8nCQeBmvYFRY3UTgJFwyBCFi5mFa2xM8dkAYJ6jes0aIVm48gdnJHTLGHatvxKhqdVfm5',
            icon: icon
          };
        });
        
        setAllListings(mappedListings);
        setIsLoading(false);
      } catch (error) {
        console.error('Failed to load listings:', error);
        setIsLoading(false);
      }
    }
    loadListings();
  }, []);

  const filteredListings = useMemo(() => {
    let result = allListings;

    if (selectedCategory !== 'all') {
      result = result.filter(item => item.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const lowerQuery = searchQuery.toLowerCase();
      result = result.filter(
        item =>
          item.title.toLowerCase().includes(lowerQuery) ||
          item.categoryLabel.toLowerCase().includes(lowerQuery) ||
          item.address.toLowerCase().includes(lowerQuery)
      );
    }

    if (!userLocation) return result;

    return result
      .map((item) => ({
        ...item,
        distanceMiles: distanceMilesBetween(userLocation, { lat: item.lat, lng: item.lng }),
      }))
      .sort((a, b) => (a.distanceMiles || Number.MAX_VALUE) - (b.distanceMiles || Number.MAX_VALUE));
  }, [selectedCategory, searchQuery, allListings, userLocation]);

  const visibleActiveListing = activeListing && filteredListings.some((item) => item.id === activeListing.id)
    ? activeListing
    : null;

  const handleMapSelectListing = useCallback((listing: MapListing) => {
    setActiveListing(filteredListings.find((item) => item.id === listing.id) || null);
  }, [filteredListings]);

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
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
          <Link className="text-sm font-semibold text-primary border-b-2 border-primary pb-1" href="/search" onClick={handleResetSearch}>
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
          <Link href="/listings/new" className="px-6 py-2 rounded-full bg-primary text-on-primary text-sm font-semibold hover:scale-105 active:scale-95 transition-all shadow-md shadow-primary/20">
            Add Listing
          </Link>
        </div>
      </nav>

      {/* Main Content Split Layout */}
      <main className="pt-16 flex flex-col md:flex-row h-screen md:h-[calc(100vh-64px)] overflow-hidden">
        {/* Left Sidebar: Directory List (40% Desktop) */}
        <section className="w-full md:w-[40%] md:h-full bg-surface-container-low border-r border-outline-variant/10 z-20 overflow-hidden flex flex-col">
          {/* Search bar & filter pills */}
          <div className="p-6 space-y-4 bg-surface-container-lowest shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex-1 relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">location_on</span>
                <input
                  className="w-full bg-surface-container border-none rounded-xl py-3 pl-10 pr-4 focus:ring-2 focus:ring-primary text-sm text-on-surface focus:outline-none"
                  placeholder="Search Atlanta, GA..."
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button
                onClick={handleNearMe}
                className="bg-primary/10 text-primary p-3 rounded-xl hover:bg-primary/20 transition-colors flex items-center gap-2"
                type="button"
              >
                <span className="material-symbols-outlined">my_location</span>
                <span className="hidden lg:inline text-xs font-semibold">Near Me</span>
              </button>
            </div>
            {locationError && (
              <p className="text-xs font-semibold text-error">{locationError}</p>
            )}

            {/* Category selection */}
            <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  selectedCategory === 'all'
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface text-on-surface-variant border border-outline-variant hover:border-primary'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setSelectedCategory('restaurant')}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 transition-all ${
                  selectedCategory === 'restaurant'
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface text-on-surface-variant border border-outline-variant hover:border-primary'
                }`}
              >
                <span className="material-symbols-outlined text-sm">restaurant</span> Restaurants
              </button>
              <button
                onClick={() => setSelectedCategory('grocery')}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 transition-all ${
                  selectedCategory === 'grocery'
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface text-on-surface-variant border border-outline-variant hover:border-primary'
                }`}
              >
                <span className="material-symbols-outlined text-sm">shopping_basket</span> Groceries
              </button>
              <button
                onClick={() => setSelectedCategory('butcher')}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 transition-all ${
                  selectedCategory === 'butcher'
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface text-on-surface-variant border border-outline-variant hover:border-primary'
                }`}
              >
                <span className="material-symbols-outlined text-sm">kebab_dining</span> Butchers
              </button>
            </div>
          </div>

          {/* List Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
            {isLoading ? (
              <div className="p-8 text-center bg-surface-container-lowest rounded-xl flex flex-col items-center justify-center">
                <span className="material-symbols-outlined text-4xl text-primary animate-spin mb-3">progress_activity</span>
                <p className="text-sm font-semibold text-on-surface-variant">Loading local spots...</p>
              </div>
            ) : filteredListings.length === 0 ? (
              <div className="p-8 text-center bg-surface-container-lowest rounded-xl">
                <span className="material-symbols-outlined text-4xl text-outline mb-2">search_off</span>
                <p className="text-sm font-semibold text-on-surface-variant">No listings found matching your search.</p>
              </div>
            ) : (
              filteredListings.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setActiveListing(item)}
                  className={`group relative bg-surface-container-lowest rounded-xl p-4 border transition-all cursor-pointer ${
                    activeListing?.id === item.id
                      ? 'border-primary ring-2 ring-primary/20 shadow-md scale-[1.01]'
                      : 'border-outline-variant/10 hover:border-primary/30'
                  }`}
                >
                  {item.isFeatured && (
                    <div className="absolute top-3 right-3 bg-secondary-container text-on-secondary-container px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase">
                      Featured
                    </div>
                  )}
                  <div className="flex gap-4">
                    <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        src={item.image}
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-base font-extrabold text-on-surface leading-tight">{item.title}</h3>
                      <p className="text-xs text-on-surface-variant mb-2">{item.categoryLabel}</p>
                      <div className="flex items-center gap-1 text-secondary">
                        {Array.from({ length: 5 }).map((_, i) => {
                          const fill = i < Math.floor(item.rating) ? '1' : '0';
                          return (
                            <span
                              key={i}
                              className="material-symbols-outlined text-sm"
                              style={{ fontVariationSettings: `'FILL' ${fill}` }}
                            >
                              star
                            </span>
                          );
                        })}
                        <span className="text-xs text-on-surface-variant ml-1">({item.reviews})</span>
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-xs text-primary flex items-center gap-1 font-semibold">
                          <span className="material-symbols-outlined text-xs">place</span>
                          {item.distanceMiles == null ? 'View on map' : `${item.distanceMiles.toFixed(1)} mi away`}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-surface-variant text-on-surface-variant">
                          {item.status}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        <GoogleMap
          listings={filteredListings}
          activeListing={visibleActiveListing}
          userLocation={userLocation}
          onSelectListing={handleMapSelectListing}
        />
      </main>

      {/* Mobile Floating Actions */}
      <button className="md:hidden fixed bottom-24 right-6 bg-primary text-on-primary w-14 h-14 rounded-full shadow-xl flex items-center justify-center z-40 active:scale-95 transition-transform">
        <span className="material-symbols-outlined">map</span>
      </button>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center pt-2 pb-6 px-4 bg-surface/90 backdrop-blur-2xl border-t border-outline-variant/20 shadow-[0_-10px_40px_rgba(24,44,35,0.08)]">
        <Link className="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-low transition-colors px-4 py-1 rounded-xl" href="/">
          <span className="material-symbols-outlined">explore</span>
          <span className="text-[10px] font-semibold">Explore</span>
        </Link>
        <Link className="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-xl px-4 py-1" href="/search" onClick={handleResetSearch}>
          <span className="material-symbols-outlined">search</span>
          <span className="text-[10px] font-semibold">Search</span>
        </Link>
        <Link className="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-low transition-colors px-4 py-1 rounded-xl" href="#">
          <span className="material-symbols-outlined">bookmark</span>
          <span className="text-[10px] font-semibold">Saved</span>
        </Link>
        <Link className="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-low transition-colors px-4 py-1 rounded-xl" href="#">
          <span className="material-symbols-outlined">person</span>
          <span className="text-[10px] font-semibold">Profile</span>
        </Link>
      </nav>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="bg-surface text-on-surface min-h-screen flex flex-col items-center justify-center font-sans">
        <span className="material-symbols-outlined text-4xl text-primary animate-spin mb-3">progress_activity</span>
        <p className="text-sm font-semibold text-on-surface-variant">Loading search...</p>
      </div>
    }>
      <SearchPageContent />
    </Suspense>
  );
}
