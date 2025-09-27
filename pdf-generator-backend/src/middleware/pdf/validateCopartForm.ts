import { NextFunction, Request, Response } from 'express';

import { copartFormValidation } from '../../validators/copartForm.validator.js';
import { formatAjvErrors } from '../../utils/errors/formatAjvErrors.js';
import { ValidationError } from '../../errors/index.js';

function validateCopart(req: Request, res: Response, next: NextFunction) {
  const ok: boolean = copartFormValidation(req.body);

  if (!ok) {
    const ajvErrors = formatAjvErrors(copartFormValidation.errors);

    return next(
      new ValidationError("Validation failed for copartForm", ajvErrors)
    );
  }

  next();
}

export { validateCopart };
