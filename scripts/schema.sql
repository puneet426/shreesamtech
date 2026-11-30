CREATE TABLE IF NOT EXISTS leads (
  id          BIGSERIAL PRIMARY KEY,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  name        VARCHAR(80)  NOT NULL,
  phone       VARCHAR(15)  NOT NULL,
  email       VARCHAR(120),
  service     VARCHAR(60)  NOT NULL,
  package     VARCHAR(80),
  time_slot   VARCHAR(20),
  city        VARCHAR(60),
  event_date  VARCHAR(30),
  message     VARCHAR(1500),
  source      VARCHAR(40)  NOT NULL,
  status      VARCHAR(12)  NOT NULL DEFAULT 'NEW' CHECK (status IN ('NEW','CONTACTED','CONVERTED','CLOSED')),
  ip_hash     VARCHAR(64)
);
CREATE INDEX IF NOT EXISTS leads_created_at_idx ON leads (created_at DESC);
CREATE INDEX IF NOT EXISTS leads_status_idx ON leads (status);
