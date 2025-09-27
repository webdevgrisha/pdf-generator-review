import type { Request, Response, NextFunction } from 'express';
import multer from 'multer';
import { loginImageConfig } from '../../config/loginImage.js';
import { AuthError } from '../../errors/AuthError.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: loginImageConfig.fileSize },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype !== loginImageConfig.mime) {
      return cb(new AuthError('Invalid file type'));
    }

    cb(null, true);
  },
});

const uploadSingleImage = upload.single(loginImageConfig.fieldname);

function uploadImage(req: Request, res: Response, next: NextFunction): void {
  uploadSingleImage(req, res, (err) => {
    if (!req.file) {
      console.error("File wasn't uploaded");
      return next(new AuthError('No file uploaded'));
    }

    if (err) {
      console.error('Error when uploading file:', err);
      return next(new AuthError('Failed to upload image'));
    }

    next();
  });
}

export { uploadImage };
