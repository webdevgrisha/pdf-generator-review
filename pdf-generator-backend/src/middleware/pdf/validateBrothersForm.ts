import { NextFunction, Request, Response } from 'express';

import { brothersFormValidator } from '../../validators/brothersForm.validator.js';
import { formatAjvErrors } from '../../utils/errors/formatAjvErrors.js';
import { ValidationError } from '../../errors/index.js';

function validateBrothers(req: Request, res: Response, next: NextFunction) {
  const ok: boolean = brothersFormValidator(req.body);

  if (!ok) {
    const ajvErrors = formatAjvErrors(brothersFormValidator.errors);

    return next(
      new ValidationError("Validation failed for brothersForm", ajvErrors)
    );
  }

  return next();
}


export { validateBrothers };
