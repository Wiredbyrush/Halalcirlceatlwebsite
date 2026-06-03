import { NextResponse } from 'next/server';
import { getListings, createListing } from '@/lib/db';

async function fetchOgImage(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36' },
      next: { revalidate: 0 }
    });
    if (!res.ok) return null;
    const html = await res.text();
    const ogImageMatch = html.match(/<meta\s+(?:[^>]*?\s+)?property=["']og:image["']\s+content=["'](.*?)["']/i) || 
                         html.match(/<meta\s+(?:[^>]*?\s+)?content=["'](.*?)["']\s+property=["']og:image["']/i);
    if (ogImageMatch && ogImageMatch[1]) {
      // Decode HTML entities just in case
      return ogImageMatch[1].replace(/&amp;/g, '&');
    }
  } catch (error) {
    console.error('Error fetching OG image:', error);
  }
  return null;
}

export async function GET() {
  try {
    const listings = await getListings();
    return NextResponse.json(listings);
  } catch (error) {
    console.error('API Error fetching listings:', error);
    return NextResponse.json({ error: 'Failed to fetch listings' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Simple validation
    if (!body.name || !body.type || !body.address) {
      return NextResponse.json({ error: 'Missing required fields: name, type, address' }, { status: 400 });
    }
    
    // Construct lat/lng coordinates (mock values centered in Atlanta suburbs if not provided)
    const lat = body.lat || 33.7490 + (Math.random() - 0.5) * 0.1;
    const lng = body.lng || -84.3880 + (Math.random() - 0.5) * 0.1;
    
    let finalImage = body.image || '';
    if (!finalImage && body.google_maps_link) {
      const scrapedImage = await fetchOgImage(body.google_maps_link);
      if (scrapedImage) {
        finalImage = scrapedImage;
      }
    }
    
    const newListing = await createListing({
      name: body.name,
      type: body.type,
      cuisine: body.cuisine || '',
      address: body.address,
      lat,
      lng,
      phone: body.phone || '',
      hours: body.hours || '9:00 AM - 9:00 PM',
      website: body.website || '',
      halal_status: body.halal_status || 'fully',
      cert_source: body.cert_source || 'self-reported',
      serves_alcohol: body.serves_alcohol === true || body.serves_alcohol === 'true',
      slaughter_method: body.slaughter_method || '',
      verified: true, // Auto-verify locally added listings
      featured: false,
      google_maps_link: body.google_maps_link || '',
      image: finalImage || 'https://lh3.googleusercontent.com/aida-public/AB6AXuCxu3MavXH6Uzpc2MUWfVamhoAILmVAQ6_2Q4BebEeChMfPtkC5s2Q911HwdxZUGFuNxUSyGP-3M0Y20ZNxfEMbg9jLJE4f5_kbfqQ3nvJgzKA_P2VoMxX_cmIi3QzW7NoPoLtUjOwMz_UY6Hs1jypmorATtJjennvchFfuYCw2FHMavIc685SsiXFohhJZqYiQ_fHJc8q8nCQeBmvYFRY3UTgJFwyBCFi5mFa2xM8dkAYJ6jes0aIVm48gdnJHTLGHatvxKhqdVfm5'
    });
    
    return NextResponse.json(newListing, { status: 201 });
  } catch (error) {
    console.error('API Error creating listing:', error);
    return NextResponse.json({ error: 'Failed to create listing' }, { status: 500 });
  }
}
