import express from 'express';
import { Router } from 'express';
import {
  uploadImage,
  ensureImageType,
  securityHeaders,
  redirectIfAuthenticated,
} from '../../middleware/auth/index.js';
import { loginUserController, logoutUserController } from '../../controllers/auth/index.js';
import path from 'path';
import { authErrorHandler } from '../../middleware/errors/index.js';

const authRouter = Router();

authRouter.use(redirectIfAuthenticated);

authRouter.use(securityHeaders, express.static(path.resolve('static/not-found')));

authRouter.post('/report', uploadImage, ensureImageType, loginUserController);
authRouter.post('/logout', logoutUserController);

authRouter.use(authErrorHandler);

export { authRouter };
