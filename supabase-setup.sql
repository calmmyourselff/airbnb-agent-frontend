-- Create properties table for Airbnb Property Finder
CREATE TABLE IF NOT EXISTS properties (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  location TEXT NOT NULL,
  price_per_night NUMERIC NOT NULL,
  max_guests INTEGER NOT NULL,
  bedrooms INTEGER NOT NULL,
  bathrooms INTEGER NOT NULL,
  property_type TEXT NOT NULL,
  amenities TEXT[] NOT NULL,
  images TEXT[] NOT NULL,
  rating NUMERIC NOT NULL,
  review_count INTEGER NOT NULL,
  is_beachside BOOLEAN DEFAULT false,
  is_available BOOLEAN DEFAULT true
);

-- Enable Row Level Security (RLS)
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows anyone to read properties (since no login is needed)
CREATE POLICY "Allow public read access" ON properties
  FOR SELECT
  USING (true);

-- Create a policy that allows anyone to insert properties (for initialization)
CREATE POLICY "Allow public insert access" ON properties
  FOR INSERT
  WITH CHECK (true);

