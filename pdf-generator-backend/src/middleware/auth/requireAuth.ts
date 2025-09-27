import { NextFunction, Request, Response } from 'express';

function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (req.user) return next();

  // return res.status(404).json({ error: 'Not Found' });
  return res.redirect(303, '/not-found');
}

export { requireAuth };
