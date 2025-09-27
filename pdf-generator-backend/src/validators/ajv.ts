import Ajv from 'ajv';
import addFormats from 'ajv-formats';

const ajv = new Ajv.default({
    allErrors: true,
    coerceTypes: true,
    allowUnionTypes: true,
    strict: true
});
addFormats.default(ajv);

export { ajv };
