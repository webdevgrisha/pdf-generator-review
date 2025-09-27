import { NextFunction, Request, Response } from 'express';

function logoutUserController(req: Request, res: Response, next: NextFunction): void {
  try {
    res.clearCookie('token', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
    });

    res.setHeader('Clear-Site-Data', '"cache", "cookies", "storage", "executionContexts"');

    res.redirect(303, '/');
  } catch (err) {
    console.error('Error in logoutUser controller: ', err);

    next(err);
  }

}

export { logoutUserController };
