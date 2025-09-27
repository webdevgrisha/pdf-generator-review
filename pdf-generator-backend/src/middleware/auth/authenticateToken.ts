import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { jwtConfig } from '../../config/jwt.js';

async function authenticateToken(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies.token;

  if (!token) {
    req.user = null;

    return next();
  }

  try {
    const payload = jwt.verify(token, jwtConfig.secret);

    req.user = payload;

    next();
  } catch (err) {
    console.error(`Error in authenticateToken middleware: ${err}, token: ${token}`);

    req.user = null;

    next();
  }
}

export { authenticateToken };
