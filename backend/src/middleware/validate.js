import { AppError } from '../utils/AppError.js';

export const validate = (schema) => (req, _res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    const fields = Object.fromEntries(result.error.issues.map((i) => [i.path.join('.'), i.message]));
    return next(new AppError('Please check the highlighted fields.', 422, fields));
  }
  req.body = result.data;
  next();
};
