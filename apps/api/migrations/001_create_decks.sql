CREATE TABLE decks (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name varchar(120) NOT NULL
    CHECK (char_length(btrim(name)) > 0),
  description varchar(1000),
  created_at timestamptz NOT NULL DEFAULT now()
);