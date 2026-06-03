-- Enable PostGIS for "near me" geosearch
CREATE EXTENSION IF NOT EXISTS postgis;

-- Enums
CREATE TYPE business_type AS ENUM ('restaurant', 'butcher', 'grocery');
CREATE TYPE halal_status_type AS ENUM ('fully', 'partial', 'varies');
CREATE TYPE cert_source_type AS ENUM ('HMS', 'HFSAA', 'self-reported', 'owner-attested');

-- Core Table
CREATE TABLE listings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  type business_type NOT NULL,
  cuisine TEXT,
  address TEXT NOT NULL,
  location geometry(Point, 4326), -- For postgis geospatial search
  lat FLOAT NOT NULL,
  lng FLOAT NOT NULL,
  phone TEXT,
  hours JSONB,
  website TEXT,
  halal_status halal_status_type NOT NULL,
  cert_source cert_source_type NOT NULL,
  serves_alcohol BOOLEAN NOT NULL DEFAULT false,
  slaughter_method TEXT,
  verified BOOLEAN NOT NULL DEFAULT false,
  claimed_by UUID REFERENCES auth.users(id), -- Connects to Supabase Auth
  featured BOOLEAN NOT NULL DEFAULT false,
  featured_until TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Create a spatial index for fast distance calculations
CREATE INDEX listings_location_idx ON listings USING GIST (location);
