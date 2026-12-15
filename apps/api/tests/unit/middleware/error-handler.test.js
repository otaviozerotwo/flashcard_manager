import assert from 'node:assert/strict';
import { test } from 'node:test';

import errorHandler from '../../../src/middleware/error-handler.js';

function createResponse(headersSent = false) {
  return {
    headersSent,
    statusCode: null,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };
}

test('uses the status and message of a client error', () => {
  const res = createResponse();
  const err = Object.assign(new Error('Invalid input'), { status: 400 });

  errorHandler(err, {}, res, () => {});

  assert.equal(res.statusCode, 400);
  assert.deepEqual(res.body, { error: 'Invalid input' });
});

test('hides details of internal errors', () => {
  const res = createResponse();

  errorHandler(new Error('internal detail'), {}, res, () => {});

  assert.equal(res.statusCode, 500);
  assert.deepEqual(res.body, { error: 'Internal server error' });
});

test('forwards the error if the headers have already been sent', () => {
  const res = createResponse(true);
  const err = new Error('Error during response');
  let forwardedError;

  errorHandler(err, {}, res, (error) => {
    forwardedError = error;
  });

  assert.equal(forwardedError, err);
  assert.equal(res.statusCode, null);
});