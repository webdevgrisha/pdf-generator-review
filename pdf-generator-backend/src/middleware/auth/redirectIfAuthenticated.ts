import { NextFunction, Request, Response } from 'express';

function redirectIfAuthenticated(req: Request, res: Response, next: NextFunction): void {
  const isUserAuth = Boolean(req.user);

  if (isUserAuth && req.path === '/logout') {
    return next();
  }

  if (isUserAuth) {
    return res.redirect(303, '/pdf-generator');
  }

  next();
}

export { redirectIfAuthenticated };
