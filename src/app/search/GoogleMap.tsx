'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';

export interface MapListing {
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
  isFeatured: boolean;
}

declare global {
  interface Window {
    google?: typeof google;
    __googleMapsScriptLoading?: Promise<void>;
  }
}

const ATLANTA_CENTER = { lat: 33.749, lng: -84.388 };

const mapStyles = [
  { featureType: 'poi.business', stylers: [{ visibility: 'off' }] },
  { featureType: 'transit', stylers: [{ visibility: 'off' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#c8e6d7' }] },
  { featureType: 'landscape', elementType: 'geometry', stylers: [{ color: '#f4faf6' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#ffffff' }] },
  { featureType: 'road', elementType: 'labels.text.fill', stylers: [{ color: '#617367' }] },
];

function loadGoogleMaps(apiKey: string) {
  if (window.google?.maps) return Promise.resolve();
  if (window.__googleMapsScriptLoading) return window.__googleMapsScriptLoading;

  window.__googleMapsScriptLoading = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}`;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Google Maps failed to load'));
    document.head.appendChild(script);
  });

  return window.__googleMapsScriptLoading;
}

function categoryLabel(category: string) {
  if (category === 'restaurant') return 'R';
  if (category === 'grocery') return 'G';
  if (category === 'butcher') return 'B';
  return 'H';
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

interface GoogleMapProps {
  listings: MapListing[];
  activeListing: MapListing | null;
  userLocation: google.maps.LatLngLiteral | null;
  onSelectListing: (listing: MapListing) => void;
}

export default function GoogleMap({ listings, activeListing, userLocation, onSelectListing }: GoogleMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const googleMapRef = useRef<google.maps.Map | null>(null);
  const markersRef = useRef<Array<{ listingId: string; marker: google.maps.Marker }>>([]);
  const userMarkerRef = useRef<google.maps.Marker | null>(null);
  const infoWindowRef = useRef<google.maps.InfoWindow | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isMapReady, setIsMapReady] = useState(false);
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  const validListings = useMemo(
    () => listings.filter((listing) => Number.isFinite(listing.lat) && Number.isFinite(listing.lng)),
    [listings]
  );

  useEffect(() => {
    if (!apiKey || !mapRef.current) return;

    let cancelled = false;

    loadGoogleMaps(apiKey)
      .then(() => {
        if (cancelled || !mapRef.current || googleMapRef.current || !window.google?.maps) return;

        googleMapRef.current = new window.google.maps.Map(mapRef.current, {
          center: ATLANTA_CENTER,
          zoom: 11,
          disableDefaultUI: false,
          zoomControl: true,
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: true,
          styles: mapStyles,
        });
        infoWindowRef.current = new window.google.maps.InfoWindow();
        setIsMapReady(true);
      })
      .catch((loadError) => {
        console.error(loadError);
        setError('Google Maps could not load. Check your API key and Maps JavaScript API settings.');
      });

    return () => {
      cancelled = true;
    };
  }, [apiKey]);

  useEffect(() => {
    const map = googleMapRef.current;
    if (!map || !window.google?.maps || !isMapReady) return;

    markersRef.current.forEach(({ marker }) => marker.setMap(null));
    markersRef.current = [];
    userMarkerRef.current?.setMap(null);
    userMarkerRef.current = null;

    if (validListings.length === 0) {
      map.panTo(userLocation || ATLANTA_CENTER);
      map.setZoom(11);
      return;
    }

    const bounds = new window.google.maps.LatLngBounds();

    if (userLocation) {
      userMarkerRef.current = new window.google.maps.Marker({
        map,
        position: userLocation,
        title: 'Your location',
        label: 'You',
      });
      bounds.extend(userLocation);
    }

    validListings.forEach((listing) => {
      const position = { lat: listing.lat, lng: listing.lng };
      const marker = new window.google.maps.Marker({
        map,
        position,
        title: listing.title,
        label: categoryLabel(listing.category),
      });

      marker.addListener('click', () => {
        onSelectListing(listing);
      });

      markersRef.current.push({ listingId: listing.id, marker });
      bounds.extend(position);
    });

    map.fitBounds(bounds, 80);
    if (validListings.length === 1) {
      map.setZoom(15);
    }
  }, [validListings, onSelectListing, isMapReady, userLocation]);

  useEffect(() => {
    const map = googleMapRef.current;
    const infoWindow = infoWindowRef.current;
    if (!map || !infoWindow || !activeListing) return;

    const markerRecord = markersRef.current.find((item) => item.listingId === activeListing.id);
    if (!markerRecord) return;

    map.panTo({ lat: activeListing.lat, lng: activeListing.lng });
    infoWindow.close();
    infoWindow.setContent(`
      <div style="max-width: 220px; font-family: system-ui, sans-serif;">
        <strong>${escapeHtml(activeListing.title)}</strong>
        <div style="font-size: 12px; color: #617367; margin-top: 2px;">${escapeHtml(activeListing.categoryLabel)}</div>
        <div style="font-size: 12px; color: #617367; margin-top: 6px;">${escapeHtml(activeListing.address)}</div>
      </div>
    `);
    infoWindow.open({ map, anchor: markerRecord.marker });
  }, [activeListing]);

  if (!apiKey) {
    return (
      <div className="h-full min-h-[400px] bg-surface-container flex items-center justify-center p-6">
        <div className="max-w-md rounded-xl bg-white border border-outline-variant/30 shadow-lg p-6">
          <h2 className="text-lg font-extrabold text-on-surface mb-2">Google Maps needs an API key</h2>
          <p className="text-sm text-on-surface-variant mb-4">
            Add <code className="font-mono">NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</code> to <code className="font-mono">.env.local</code>, then restart <code className="font-mono">npm run dev</code>.
          </p>
          <p className="text-xs text-on-surface-variant">
            Enable the Maps JavaScript API in Google Cloud and restrict the key to your site domains.
          </p>
        </div>
      </div>
    );
  }

  return (
    <section className="flex-1 relative min-h-[400px] md:min-h-0 overflow-hidden">
      <div ref={mapRef} className="absolute inset-0" aria-label="Interactive listing map" />

      {error && (
        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-20 max-w-md bg-white border border-outline-variant/30 rounded-xl px-4 py-3 text-sm text-on-surface shadow-lg">
          {error}
        </div>
      )}

      {activeListing && (
        <div className="absolute left-4 right-4 bottom-6 md:left-6 md:right-auto md:w-80 z-20 rounded-xl bg-white border border-outline-variant/30 shadow-xl p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-base font-extrabold text-on-surface">{activeListing.title}</h3>
              <p className="text-xs text-on-surface-variant">{activeListing.categoryLabel}</p>
            </div>
            <div className="flex items-center gap-1 text-secondary text-sm font-bold">
              <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              {activeListing.rating.toFixed(1)}
            </div>
          </div>
          <p className="text-xs text-on-surface-variant mt-2">{activeListing.address}</p>
          <div className="flex gap-2 mt-4">
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(activeListing.address)}`}
              target="_blank"
              rel="noreferrer"
              className="flex-1 text-center py-2 rounded-lg bg-primary text-on-primary text-xs font-bold hover:bg-primary/90 transition-colors"
            >
              Directions
            </a>
            <Link
              href={`/listings/${activeListing.id}`}
              className="flex-1 text-center py-2 rounded-lg bg-surface-container text-on-surface text-xs font-bold hover:bg-surface-container-high transition-colors"
            >
              Details
            </Link>
          </div>
        </div>
      )}

      {validListings.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center p-6 pointer-events-none">
          <div className="bg-white/95 rounded-xl border border-outline-variant/30 px-5 py-4 text-sm font-semibold text-on-surface-variant shadow-lg">
            No mapped listings match these filters.
          </div>
        </div>
      )}

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-surface/90 backdrop-blur px-4 py-1.5 rounded-full border border-outline-variant/30 text-xs text-on-surface-variant whitespace-nowrap shadow-sm">
        Showing {validListings.length} mapped {validListings.length === 1 ? 'listing' : 'listings'}
      </div>
    </section>
  );
}
