/*
  # Create Products and Pages Tables for E-commerce Site

  ## 1. New Tables
    
    ### `products`
    - `id` (uuid, primary key) - Unique identifier for each product
    - `slug` (text, unique) - URL-friendly product identifier
    - `name` (text) - Product title
    - `description` (text) - Full product description
    - `price` (numeric) - Product price
    - `image` (text) - Main product image URL
    - `category` (text) - Product category (bags, hats, croptops)
    - `color` (text) - Primary color (Earthy Red, Sage Green, Warm Beige, Light Cream, Soft Pink, Olive Dark)
    - `featured` (boolean) - Whether product should appear in featured section
    - `created_at` (timestamptz) - Creation timestamp
    - `updated_at` (timestamptz) - Last update timestamp
    
    ### `pages`
    - `id` (uuid, primary key) - Unique identifier for each page
    - `slug` (text, unique) - URL-friendly page identifier
    - `title` (text) - Page title
    - `body` (text) - Main page content (supports HTML/markdown)
    - `created_at` (timestamptz) - Creation timestamp
    - `updated_at` (timestamptz) - Last update timestamp

  ## 2. Security
    - Enable RLS on both tables
    - Add policies for public read access (e-commerce site needs public viewing)
    - Restrict write operations to authenticated users only

  ## 3. Indexes
    - Add indexes on slug fields for faster lookups
    - Add index on category field for filtering
    - Add index on color field for filtering
    - Add index on featured field for homepage queries
*/

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  name text NOT NULL,
  description text DEFAULT '',
  price numeric(10, 2) NOT NULL,
  image text DEFAULT '',
  category text NOT NULL CHECK (category IN ('bags', 'hats', 'croptops')),
  color text NOT NULL CHECK (color IN ('Earthy Red', 'Sage Green', 'Warm Beige', 'Light Cream', 'Soft Pink', 'Olive Dark')),
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS pages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  body text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_color ON products(color);
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(featured);
CREATE INDEX IF NOT EXISTS idx_pages_slug ON pages(slug);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE pages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view products"
  ON products FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can view pages"
  ON pages FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert products"
  ON products FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update products"
  ON products FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete products"
  ON products FOR DELETE
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert pages"
  ON pages FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update pages"
  ON pages FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete pages"
  ON pages FOR DELETE
  TO authenticated
  USING (true);