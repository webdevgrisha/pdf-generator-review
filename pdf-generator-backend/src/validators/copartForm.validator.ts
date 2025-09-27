import { ValidateFunction } from 'ajv';
import { ajv } from './ajv.js';
import { copartFormSchema } from '../schemas/pdf/copart/copart.schema.js';

const copartFormValidation: ValidateFunction = ajv.compile(copartFormSchema);

export { copartFormValidation };
