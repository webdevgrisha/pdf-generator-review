import { Request, Response, NextFunction } from 'express';
import { fileTypeFromBuffer } from 'file-type';
import { loginImageConfig } from '../../config/loginImage.js';
import { AuthError } from '../../errors/AuthError.js';

async function ensureImageType(req: Request, res: Response, next: NextFunction) {
  try {
    const file = req.file!;

    const ft = await fileTypeFromBuffer(file.buffer);

    if (!ft) {
      console.error('Unknown file format.');
      return next(new AuthError('Unknown file format.'));
    }

    if (ft.ext !== loginImageConfig.ext) {
      console.error(`Bad file format: ${ft.ext}, mime: ${ft.mime}`);
      return next(new AuthError(`Bad file format: ${ft.ext}, mime: ${ft.mime}`));
    }

    next();
  } catch (err) {
    console.error('Error in ensureImageType middleware:', err);
    next(err);
  }
}

export { ensureImageType };
