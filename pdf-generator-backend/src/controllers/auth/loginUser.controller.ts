import { NextFunction, Request, Response } from 'express';
import { hashCompareService, loginUserService } from '../../services/auth/index.js';
import { AuthError } from '../../errors/index.js';

function loginUserController(req: Request, res: Response, next: NextFunction): void {
  try {
    const file = req.file!;

    const isHashEqual = hashCompareService(file.buffer);

    if (!isHashEqual) {
      console.error('Image hash does not match');
      return next(new AuthError('Image hash does not match'));
    }

    const { token } = loginUserService();

    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
    });

    res.redirect(303, '/pdf-generator');
  } catch (err) {
    console.error('Error in loginUser controller: ', err);

    next(err);
  }
}

export { loginUserController };
