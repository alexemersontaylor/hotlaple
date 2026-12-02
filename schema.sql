CREATE TABLE IF NOT EXISTS runs (
  game    TEXT    NOT NULL DEFAULT 'wakeline',
  day     TEXT    NOT NULL,
  player  TEXT    NOT NULL,
  name    TEXT    NOT NULL,
  time    REAL    NOT NULL,
  updated INTEGER NOT NULL,
  PRIMARY KEY (game, day, player)
);
CREATE INDEX IF NOT EXISTS runs_game_day_time ON runs (game, day, time);

-- which version of each day's track is live (Gridline's approve / reroll)
CREATE TABLE IF NOT EXISTS tracks (
  game    TEXT    NOT NULL,
  day     TEXT    NOT NULL,
  variant INTEGER NOT NULL DEFAULT 0,
  status  TEXT    NOT NULL DEFAULT 'pending',
  updated INTEGER NOT NULL,
  PRIMARY KEY (game, day)
);

-- each player's best lap of the day, for the owner's daily replay
CREATE TABLE IF NOT EXISTS ghosts (
  game    TEXT    NOT NULL,
  day     TEXT    NOT NULL,
  player  TEXT    NOT NULL,
  name    TEXT    NOT NULL,
  liv     INTEGER NOT NULL DEFAULT 0,
  time    REAL    NOT NULL,
  g       TEXT    NOT NULL,
  sec     TEXT    NOT NULL DEFAULT '[]',
  updated INTEGER NOT NULL,
  PRIMARY KEY (game, day, player)
);

-- driver names: one owner per name (lname = lower-case name)
CREATE TABLE IF NOT EXISTS names (
  game    TEXT    NOT NULL,
  lname   TEXT    NOT NULL,
  player  TEXT    NOT NULL,
  name    TEXT    NOT NULL,
  updated INTEGER NOT NULL,
  PRIMARY KEY (game, lname)
);
CREATE INDEX IF NOT EXISTS names_player ON names (game, player);

-- visitor counter: one row per visitor per day (vid is a one-way daily code, no cookies), and page views per page per day
CREATE TABLE IF NOT EXISTS visits (day TEXT NOT NULL, vid TEXT NOT NULL, country TEXT NOT NULL DEFAULT '??', mobile INTEGER NOT NULL DEFAULT 0, path TEXT NOT NULL DEFAULT '/', ts INTEGER NOT NULL, PRIMARY KEY (day, vid));
CREATE TABLE IF NOT EXISTS pageviews (day TEXT NOT NULL, path TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (day, path));

-- races started: one row per device per day, n = how many races it started (capped at 400)
CREATE TABLE IF NOT EXISTS starts (game TEXT NOT NULL, day TEXT NOT NULL, vid TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (game, day, vid));
CREATE TABLE IF NOT EXISTS daytotals (game TEXT NOT NULL, day TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (game, day));
