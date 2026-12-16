function errorHandler(err, _req, res, next) {
  console.error(err);

  if (res.headersSent) {
    return next(err);
  }

  const isMissingFlashcardDeck =
    err.code === '23503' && err.constraint === 'fk_flashcards_decks';
  const candidateStatus = isMissingFlashcardDeck
    ? 404
    : err.status ?? err.statusCode;
  const status =
    Number.isInteger(candidateStatus) &&
    candidateStatus >= 400 &&
    candidateStatus < 600
      ? candidateStatus
      : 500;

  const message = isMissingFlashcardDeck
    ? 'Deck not found.'
    : status < 500
      ? err.message || 'Request error'
      : 'Internal server error';

  res.status(status).json({ error: message });
}

export default errorHandler;
