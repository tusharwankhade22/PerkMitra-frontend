/**
 * Detects whether a response payload follows PerkMitra-Backend's ApiResponse<T> envelope:
 * { status, message, data, errors }
 */
export function isApiResponseEnvelope(payload) {
  return (
    Boolean(payload) &&
    typeof payload === 'object' &&
    !Array.isArray(payload) &&
    typeof payload.status === 'string' &&
    ('data' in payload || 'errors' in payload)
  );
}

/**
 * Formats an ApiResponse error payload (from GlobalExceptionHandler) into a readable message.
 */
export function formatApiErrorPayload(payload, fallbackMessage = 'Request failed') {
  if (!payload || typeof payload !== 'object') {
    return fallbackMessage;
  }

  const baseMessage = payload.message || fallbackMessage;

  if (payload.errors && typeof payload.errors === 'object' && !Array.isArray(payload.errors)) {
    const fieldDetails = Object.entries(payload.errors)
      .filter(([, msg]) => Boolean(msg))
      .map(([field, msg]) => `${field}: ${msg}`);
    if (fieldDetails.length > 0) {
      return `${baseMessage} (${fieldDetails.join('; ')})`;
    }
  }

  if (typeof payload.errors === 'string' && payload.errors.trim()) {
    return `${baseMessage}: ${payload.errors.trim()}`;
  }

  return baseMessage;
}

/**
 * Unwraps ApiResponse<T> to return payload.data, or throws an Error if status === "Error".
 * Passes through unwrapped raw JSON untouched.
 */
export function unwrapApiResponse(payload) {
  if (!isApiResponseEnvelope(payload)) {
    return payload;
  }

  if (payload.status.toLowerCase() === 'error') {
    const err = new Error(formatApiErrorPayload(payload));
    err.apiPayload = payload;
    err.fieldErrors =
      payload.errors && typeof payload.errors === 'object' && !Array.isArray(payload.errors)
        ? payload.errors
        : null;
    throw err;
  }

  return payload.data;
}

/**
 * Extracts a clean, human-readable error message from Axios or ApiResponse errors.
 */
export function extractApiError(error, fallbackMessage = 'Something went wrong') {
  if (!error) return fallbackMessage;
  if (error.userMessage) return error.userMessage;
  if (error.apiPayload) return formatApiErrorPayload(error.apiPayload, fallbackMessage);
  if (error.response?.data && isApiResponseEnvelope(error.response.data)) {
    return formatApiErrorPayload(error.response.data, fallbackMessage);
  }
  if (error.response?.data?.message) {
    return error.response.data.message;
  }
  if (error instanceof Error && error.message) {
    return error.message;
  }
  return fallbackMessage;
}

/**
 * Extracts field-level validation error map { field: message } if returned by GlobalExceptionHandler.
 */
export function extractFieldErrors(error) {
  const errors = error?.fieldErrors || error?.apiPayload?.errors || error?.response?.data?.errors;
  if (errors && typeof errors === 'object' && !Array.isArray(errors)) {
    return errors;
  }
  return {};
}

/**
 * Returns true only when the backend server is unreachable / network failed (not an HTTP 4xx/5xx).
 */
export function isBackendOfflineError(error) {
  if (!error) return false;
  if (error.response) return false;
  if (error.apiPayload) return false;
  return (
    error.code === 'ERR_NETWORK' ||
    error.code === 'ECONNABORTED' ||
    error.message === 'Network Error' ||
    !error.status
  );
}
