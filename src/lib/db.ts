import fs from 'fs';
import path from 'path';

export interface Listing {
  id: string;
  name: string;
  type: 'restaurant' | 'butcher' | 'grocery';
  cuisine?: string;
  address: string;
  lat: number;
  lng: number;
  phone?: string;
  hours?: string;
  website?: string;
  halal_status: 'fully' | 'partial' | 'varies';
  cert_source: 'HMS' | 'HFSAA' | 'self-reported' | 'owner-attested';
  serves_alcohol: boolean;
  slaughter_method?: string;
  verified: boolean;
  featured: boolean;
  image: string;
  google_maps_link?: string;
  rating?: number;
  reviews?: number;
}

const DB_FILE = path.join(process.cwd(), 'listings_db.json');

const initialListings: Listing[] = [
  {
    id: 'sage-grill',
    name: 'The Sage Grill',
    type: 'restaurant',
    cuisine: 'Modern Mediterranean',
    address: '123 Peachtree St NE, Atlanta, GA',
    lat: 33.7749,
    lng: -84.3880,
    phone: '(404) 555-0199',
    hours: '11:00 AM - 10:00 PM',
    website: 'https://sagegrillatl.com',
    halal_status: 'fully',
    cert_source: 'owner-attested',
    serves_alcohol: false,
    slaughter_method: 'Hand Slaughtered (Zabiha)',
    verified: true,
    featured: true,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-YhB0InHjig2vfSyfvTlpzdxtXeUqO2dwWIbjuJtpEIKf5v_spyjip9rSdMAMA-LcJlXbE97UwOmO8dUSG-qpmK5sXWU3oIyQNAgKOdg1AluNHfJTC0Ex8HWgeF7k49_YoefFYoMe9lcoCMSseBTUdG2lSgY2HD5eRP4ksqXS1rw18OGPX4DfaZunygqd0MRKlQdni3VJcCr43nmJweA6hlU1BBVoSCxCtW3ydAMAIUe9Kjd4ybz2hIku0YtsGQPux7igA1W-nOfL',
    rating: 4.8,
    reviews: 124
  },
  {
    id: 'heritage-meats',
    name: 'Heritage Meats',
    type: 'butcher',
    cuisine: 'Artisan Butcher',
    address: '456 Buckhead Ave NE, Atlanta, GA',
    lat: 33.8373,
    lng: -84.3681,
    phone: '(404) 555-0212',
    hours: '9:00 AM - 7:00 PM',
    website: 'https://heritagemeatsatl.com',
    halal_status: 'fully',
    cert_source: 'HMS',
    serves_alcohol: false,
    slaughter_method: 'Hand Slaughtered (Zabiha)',
    verified: true,
    featured: false,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuByvHeN227dbnQM12_W8i6XMozhzuKkiUk3tCL3_m4ORHKRqN8lEjwsFoQ2YJTyH3aA5pKOlKtpIJskP4CsW1yxNsHSEOG6Fe0U_LXGboPMrxzzu6iRfcvXZ3TtrbGhVzfdookYSCMxW27D0ollE8NzN2hjMhi85lqpQAPMSp5OaLpJQaicUZO9HfoR43CNZbIaAn5wxAsvTQ2EspCI3DsMECmsrWKsNCO9lxo2x4h5FYoQguf1C-6azF_hWIlbOWQYmQHc3Z2DjZgX',
    rating: 5.0,
    reviews: 89
  },
  {
    id: 'midtown-grocer',
    name: 'Midtown Halal Grocer',
    type: 'grocery',
    cuisine: 'Supermarket',
    address: '789 Ponce De Leon Ave NE, Atlanta, GA',
    lat: 33.7725,
    lng: -84.3663,
    phone: '(404) 555-0344',
    hours: '8:00 AM - 9:00 PM',
    website: 'https://midtownhalalgrocery.com',
    halal_status: 'partial',
    cert_source: 'self-reported',
    serves_alcohol: false,
    slaughter_method: 'Various machine & hand zabiha items',
    verified: true,
    featured: false,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBHa3KO3XiwNozcR_FerlrLOnTxj4-BrxIETruOxGR2gEsb4-B_ipMhcmNlmkaFPqcDwK1GzkHj0yHjDVWlAoUyr09Ss-LpkY1DiYU93QVvlKM-3A-ehy11wPEtXs3tLryBvJhonK2WYXOhrxjYmrGdtnBgHbprz8yn5n4bEllPqFUEkDSAuVOCbY7T1jKMQCfAFkC3KdXO8KO-BpO302w2Dab9dCBQSB4U1CBeEMEau_waw9ZGdhCfw3UKvey9OOyzNDBKxrAN7gLz',
    rating: 4.5,
    reviews: 45
  },
  {
    id: 'halal-guys-midtown',
    name: 'The Halal Guys Midtown',
    type: 'restaurant',
    cuisine: 'Mediterranean / Fast Casual',
    address: '950 Peachtree St NE, Atlanta, GA',
    lat: 33.7801,
    lng: -84.3842,
    phone: '(404) 555-0188',
    hours: '11:00 AM - 11:00 PM',
    website: 'https://thehalalguys.com',
    halal_status: 'fully',
    cert_source: 'HFSAA',
    serves_alcohol: false,
    slaughter_method: 'HMS Certified Hand Slaughtered',
    verified: true,
    featured: true,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAeVW2UYUo3AGGDI-zTyJmlhgUVoXL5do_JUJ3lyXcL5B_7OvIEtY_O1pbOqPFis2xJhfVAl23kDRxFzxxJi6o3_ai-ihIda_bOMhRzUPYzn_sq-0RJa-BT-vRRrSHB6c1C96shOdnEGcPNnrs5h0-muPr4Xa3TzOL2wrJv5uNAu_xLK_M8S9Wa1T8gDtZQ7KGrnI5i5Paqwh-AheVFzxtLQBKn1PsBJd8nCF8Jn-8-gIsiC9pCGyJlnm5e-wY11kmF35Ynf4T7Jm6j',
    rating: 4.8,
    reviews: 215
  },
  {
    id: 'artisan-burgers',
    name: 'Artisan Burgers Buckhead',
    type: 'restaurant',
    cuisine: 'American Gourmet',
    address: '3200 Peachtree Rd NE, Atlanta, GA',
    lat: 33.8435,
    lng: -84.3712,
    phone: '(404) 555-0722',
    hours: '12:00 PM - 10:00 PM',
    website: 'https://artisanburgersatl.com',
    halal_status: 'fully',
    cert_source: 'owner-attested',
    serves_alcohol: false,
    slaughter_method: 'HMS Certified Beef & Chicken',
    verified: true,
    featured: true,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJUlgRrN9Zj5iNymPeza0H6Z39iMaMmTQ10yPD5YHxpGxCbSVxPamja_sBB6GHUGK0uIEBeF6LIzYEBvb2ihIBLjYym4zqOXGCgwGgipmdQVNqIsxZfFWXfldHhxlV5GwJ2OJ37CH23ePwHojpa3ctBntpYqha7b2QUNPHKxtpe1nxyKxnwnCTGSVTwR3qv0ftCRAm2zMLaMYCCp0fxsqMBRweTuyIxnIEXyfTtU26MBw0M-DL8g232fJAEcjraH8Q-VgFIBCo6PIa',
    rating: 4.9,
    reviews: 98
  },
  {
    id: 'zayka-decatur',
    name: 'Zayka Indo-Pak Decatur',
    type: 'restaurant',
    cuisine: 'Indo-Pak / Traditional',
    address: '120 Church St, Decatur, GA',
    lat: 33.7748,
    lng: -84.2963,
    phone: '(404) 555-0811',
    hours: '11:30 AM - 10:00 PM',
    website: 'https://zaykadecatur.com',
    halal_status: 'fully',
    cert_source: 'self-reported',
    serves_alcohol: false,
    slaughter_method: '100% Zabiha Hand Slaughtered',
    verified: true,
    featured: true,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBr6I0NbZpH-sf7cgSS_XajxEsLZtsrVyrTvfywqNCVW8apnW27grJY5yVaH2NJLSI5wDojazRJ7QK51VRysmrJz6YdpO4AneHYV1vbDYbOwi4JKUzp93VGYpiNgn4s_P6OIwYzDi1m9NNTdqF0lXc0xW6fxdunt1yS7r3K_tP4Dyk_NjvLorreOKDk1BTCJaCoNvPbl-hO0eFbWQQT29VpjXhoeaoFuaj6srz5Wqfv2cHTHrlEf04uh4RtNfV81TVAIgE8DUFqpWD2',
    rating: 4.7,
    reviews: 167
  }
];

function initDb() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(initialListings, null, 2), 'utf8');
  }
}

export async function getListings(): Promise<Listing[]> {
  initDb();
  try {
    const content = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(content);
  } catch (error) {
    console.error('Error reading listings from file, returning backup:', error);
    return initialListings;
  }
}

export async function getListingById(id: string): Promise<Listing | null> {
  const listings = await getListings();
  return listings.find(item => item.id === id) || null;
}

export async function createListing(listingData: Omit<Listing, 'id' | 'rating' | 'reviews'>): Promise<Listing> {
  const listings = await getListings();
  const newId = listingData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Math.floor(Math.random() * 1000);
  const newListing: Listing = {
    ...listingData,
    id: newId,
    rating: 5.0,
    reviews: 0
  };
  listings.push(newListing);
  fs.writeFileSync(DB_FILE, JSON.stringify(listings, null, 2), 'utf8');
  return newListing;
}

export async function updateListing(id: string, listingData: Partial<Listing>): Promise<Listing | null> {
  const listings = await getListings();
  const idx = listings.findIndex(item => item.id === id);
  if (idx === -1) return null;
  
  listings[idx] = {
    ...listings[idx],
    ...listingData
  };
  fs.writeFileSync(DB_FILE, JSON.stringify(listings, null, 2), 'utf8');
  return listings[idx];
}
