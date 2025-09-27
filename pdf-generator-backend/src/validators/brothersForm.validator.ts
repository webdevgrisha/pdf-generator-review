import { ValidateFunction } from 'ajv';
import { brothersFormSchema } from '../schemas/pdf/brothers/brothers.schema.js';
import { ajv } from './ajv.js';

const brothersFormValidator: ValidateFunction = ajv.compile(brothersFormSchema);

export { brothersFormValidator };
