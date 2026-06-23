DROP TABLE  IF EXISTS counties;
DROP TABLE  IF EXISTS states;

CREATE TABLE states (
  id SERIAL PRIMARY KEY,
  state VARCHAR (100) UNIQUE NOT NULL,
  counties INTEGER,
  population INTEGER
);

CREATE TABLE counties (
  id SERIAL PRIMARY KEY,
  state_id INTEGER references states(id),
  county VARCHAR(100) NOT NULL,
  population INTEGER,
  UNIQUE(state_id, county)
);

