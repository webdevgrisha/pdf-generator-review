import 'express';
import type { JwtPayload } from 'jsonwebtoken';
import type { File as MulterFile } from 'multer';

declare global {
  namespace Express {
    interface Request {
      file?: MulterFile;
      pdfBuffer?: Buffer<ArrayBuffer>,
      user: null | string | JwtPayload;
    }
  }
}
