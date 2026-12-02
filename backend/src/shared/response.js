export function ok(res, data, meta = null, statusCode = 200) {
  const payload = {
    success: true,
    data,
  };

  if (meta) {
    payload.meta = meta;
  }

  return res.status(statusCode).json(payload);
}

export function fail(res, statusCode, code, message, details = null) {
  const errorBody = {
    code,
    message,
  };

  if (details) {
    errorBody.details = details;
  }

  return res.status(statusCode).json({
    success: false,
    error: errorBody,
  });
}