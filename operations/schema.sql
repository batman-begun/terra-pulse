CREATE TABLE IF NOT EXISTS feeds (
  id INTEGER PRIMARY KEY,
  checked INTEGER,
  ok INTEGER,
  latest INTEGER,
  body TEXT,
  error TEXT
);
