-- Click log for "Open with Uber" / "Open in Maps" on the homepage court map.
-- Written only by /api/track/outbound via the service-role key.
CREATE TABLE IF NOT EXISTS outbound_clicks (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  created_at  timestamptz NOT NULL DEFAULT now(),
  target      text NOT NULL CHECK (target IN ('uber', 'maps')),
  court_id    text NOT NULL,
  court_name  text NOT NULL,
  source      text NOT NULL DEFAULT 'home_map',
  device      text,
  ip_hash     text
);

CREATE INDEX IF NOT EXISTS outbound_clicks_created_at_idx ON outbound_clicks (created_at DESC);

ALTER TABLE outbound_clicks ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "outbound_clicks_deny_all_direct_access" ON outbound_clicks;
CREATE POLICY "outbound_clicks_deny_all_direct_access" ON outbound_clicks
  FOR ALL USING (FALSE);
