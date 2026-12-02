-- Cookieless page-view analytics. `visitor` is a salted, daily-rotating hash
-- (no IPs or cookies are stored).
CREATE TABLE IF NOT EXISTS pageviews (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  ts        INTEGER NOT NULL,
  day       TEXT    NOT NULL,
  path      TEXT    NOT NULL,
  locale    TEXT,
  referrer  TEXT,
  device    TEXT,
  country   TEXT,
  visitor   TEXT    NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_pageviews_day ON pageviews(day);

CREATE TABLE IF NOT EXISTS messages (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  ts        INTEGER NOT NULL,
  name      TEXT    NOT NULL,
  email     TEXT    NOT NULL,
  topic     TEXT,
  message   TEXT    NOT NULL,
  locale    TEXT,
  emailed   INTEGER NOT NULL DEFAULT 0
);
