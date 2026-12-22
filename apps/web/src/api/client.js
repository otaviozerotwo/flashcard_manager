const API_BASE_URL = '/api/v1';

export class ApiError extends Error {
  constructor(message, { status = null, details = null, cause } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;

    if (cause !== undefined) {
      this.cause = cause;
    }
  }
}

async function readResponseBody(response) {
  if (response.status === 204) {
    return null;
  }

  const contentType = response.headers.get('content-type') ?? '';

  if (contentType.includes('/json') || contentType.includes('+json')) {
    return response.json();
  }

  const text = await response.text();
  return text || null;
}

function getErrorMessage(body, status) {
  if (typeof body?.error === 'string' && body.error) {
    return body.error;
  }

  if (typeof body === 'string' && body) {
    return body;
  }

  return `The request failed (HTTP ${status}).`;
}

export async function apiRequest(path, options = {}) {
  const { body, headers, ...fetchOptions } = options;
  const requestHeaders = new Headers(headers);

  if (!requestHeaders.has('Accept')) {
    requestHeaders.set('Accept', 'application/json');
  }

  if (body !== undefined && !requestHeaders.has('Content-Type')) {
    requestHeaders.set('Content-Type', 'application/json');
  }

  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  let response;

  try {
    response = await fetch(`${API_BASE_URL}${normalizedPath}`, {
      ...fetchOptions,
      headers: requestHeaders,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch (cause) {
    throw new ApiError('Unable to connect to the API.', { cause });
  }

  let responseBody;

  try {
    responseBody = await readResponseBody(response);
  } catch (cause) {
    throw new ApiError('The API returned an invalid response.', {
      status: response.status,
      cause,
    });
  }

  if (!response.ok) {
    throw new ApiError(getErrorMessage(responseBody, response.status), {
      status: response.status,
      details: responseBody?.details ?? null,
    });
  }

  return responseBody;
}
