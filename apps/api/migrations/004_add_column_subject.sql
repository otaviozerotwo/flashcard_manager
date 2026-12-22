-- Up Migration
ALTER TABLE decks
  ADD COLUMN subject varchar(120) NOT NULL
    CONSTRAINT decks_subject_not_blank
    CHECK (char_length(trim(BOTH FROM subject)) > 0);

-- Down Migration
ALTER TABLE decks
  DROP COLUMN subject;