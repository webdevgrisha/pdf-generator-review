import { createHash, timingSafeEqual } from 'crypto';
import { loginImageConfig } from '../../config/loginImage.js';
import type { Express } from 'express';
import { AuthError } from '../../errors/index.js';

function hashCompareService(imageBuffer: Express.Multer.File['buffer']): boolean {
  try {
    const actualHashHex = createHash('sha256').update(imageBuffer).digest('hex');
    const storedHashHex = loginImageConfig.hash;

    const actual = Buffer.from(actualHashHex, 'hex');
    const stored = Buffer.from(storedHashHex, 'hex');

    if (actual.length !== stored.length) {
      throw new AuthError('Hashes have deferent length');
    }

    if (!timingSafeEqual(actual, stored)) {
      throw new AuthError('Image hash does not match');
    }

    return true;
  } catch (err) {
    console.error('Error in hashCompare service: ', err);

    throw new AuthError('Failed to compare image hash');
  }

}

export { hashCompareService };
