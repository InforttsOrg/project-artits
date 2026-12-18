-- Cloudflare D1 Migration: Infortts Real-Time Visitor & Telemetry Analytics
-- Database: infortts-artits-db (or shared infortts edge d1)

CREATE TABLE IF NOT EXISTS page_views (
  id TEXT PRIMARY KEY,
  path TEXT NOT NULL DEFAULT '/',
  visitor_hash TEXT NOT NULL,
  country TEXT,
  city TEXT,
  asn TEXT,
  ref TEXT,
  referrer TEXT,
  screen TEXT,
  date TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_page_views_date ON page_views(date);
CREATE INDEX IF NOT EXISTS idx_page_views_visitor_date ON page_views(visitor_hash, date);

CREATE TABLE IF NOT EXISTS daily_analytics (
  date TEXT PRIMARY KEY,
  unique_visitors INTEGER NOT NULL DEFAULT 0,
  total_views INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS recruiter_inquiries (
  id TEXT PRIMARY KEY,
  recruiter_name TEXT NOT NULL,
  recruiter_org TEXT,
  linkedin_url TEXT,
  notes TEXT,
  path TEXT,
  country TEXT,
  city TEXT,
  created_at TEXT NOT NULL
);
