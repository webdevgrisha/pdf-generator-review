import jwt, { JwtPayload } from 'jsonwebtoken';
import { jwtConfig } from '../../config/jwt.js';
import { AuthError } from '../../errors/AuthError.js';

interface TokenObj {
  token: string;
}

function loginUserService(): TokenObj {
  try {
    const payload: JwtPayload = {};

    const options = { expiresIn: jwtConfig.expiresIn } as jwt.SignOptions;

    const token: string = jwt.sign(payload, jwtConfig.secret, options);

    return { token };
  } catch (err) {
    console.error('Error in loginUser service: ', err);

    throw new AuthError('Failed to generate JWT token');
  }
}

export { loginUserService };
