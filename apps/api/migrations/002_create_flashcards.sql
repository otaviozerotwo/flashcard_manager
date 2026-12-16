CREATE TABLE flashcards (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  front text NOT NULL
    CHECK (char_length(btrim(front)) > 0),
  back text NOT NULL
    CHECK (char_length(btrim(back)) > 0),
  created_at timestamptz NOT NULL DEFAULT now(),
  deck_id integer NOT NULL,
  CONSTRAINT fk_flashcards_decks
    FOREIGN KEY (deck_id)
    REFERENCES decks (id)
    ON DELETE CASCADE
);

CREATE INDEX flashcards_deck_id_idx
  ON flashcards (deck_id);