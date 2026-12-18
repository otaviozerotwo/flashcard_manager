-- Up Migration
ALTER TABLE decks
  ADD COLUMN updated_at timestamptz NOT NULL DEFAULT now();
  
ALTER TABLE flashcards
  ADD COLUMN updated_at timestamptz NOT NULL DEFAULT now();

-- Down Migration
ALTER TABLE decks
  DROP COLUMN updated_at;
  
ALTER TABLE flashcards
  DROP COLUMN updated_at;