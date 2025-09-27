import { JSONSchemaType } from 'ajv';
import { CopartFormData } from './interfaces.js';
import { paymentInfoSchema } from '../common/paymentInfo/paymentInfo.schema.js';
import { addressSchema } from '../common/address/address.schema.js';
import { vehicleSchema } from '../common/vehicle/vehicle.schema.js';

const copartFormSchema: JSONSchemaType<CopartFormData> = {
  type: 'object',
  additionalProperties: false,
  required: [
    'fullName',
    'invoiceNum',
    'date',
    'member',
    'payments',
    'address',
    'vehicle'
  ],
  properties: {
    fullName: { type: 'string', minLength: 1 },
    invoiceNum: {
      type: 'string',
      minLength: 10,
      maxLength: 10,
      pattern: '^[1-9][0-9]{9}$',
    },
    date: { type: 'string', format: 'date' },
    member: {
      type: 'string',
      minLength: 6,
      maxLength: 6,
      pattern: '^[1-9][0-9]{5}$',
    },
    address: addressSchema,
    vehicle: vehicleSchema,
    payments: {
      type: 'array',
      items: paymentInfoSchema,
      minItems: 1,
      maxItems: 1,
    },
  },
};

export { copartFormSchema };
