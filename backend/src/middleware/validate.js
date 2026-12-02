import { AppError } from '../shared/AppError.js';

// Validates req.body, req.query, or req.params using a Zod schema
export function validate(schema, source = 'body') {
  return function validationMiddleware(req, _res, next) {
    const result = schema.safeParse(req[source]);

    if (!result.success) {
      const formattedIssues = result.error.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
      }));

      return next(
        new AppError('Please check your input fields.', 400, 'VALIDATION_ERROR', formattedIssues),
      );
    }

    req[source] = result.data;
    return next();
  };
}