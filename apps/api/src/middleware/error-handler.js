function errorHandler(err, _req, res, next) {
  console.error(err);

  if (res.headersSent) {
    return next(err);
  }

  const candidateStatus = err.status ?? err.statusCode;
  const status =
    Number.isInteger(candidateStatus) &&
    candidateStatus >= 400 &&
    candidateStatus < 600
      ? candidateStatus
      : 500;

  const message =
    status < 500
      ? err.message || 'Request error'
      : 'Internal server error'

  res.status(status).json({ error: message });
}

export default errorHandler;