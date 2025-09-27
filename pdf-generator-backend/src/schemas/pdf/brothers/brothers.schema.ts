import { JSONSchemaType } from 'ajv';
import { BrothersFormData } from './interfaces.js';
import { paymentInfoSchema } from '../common/paymentInfo/paymentInfo.schema.js';
import { addressSchema } from '../common/address/address.schema.js';
import { vehicleSchema } from '../common/vehicle/vehicle.schema.js';

const brothersFormSchema: JSONSchemaType<BrothersFormData> = {
  type: 'object',
  additionalProperties: false,
  required: [
    'invoiceType',
    'fullName',
    'passportId',
    'invoiceNum',
    'date',
    'address',
    'vehicle',
    'payments',
  ],
  properties: {
    invoiceType: { type: 'string', enum: ['individual', 'company'] as const },
    fullName: { type: 'string', minLength: 1 },
    passportId: { type: 'string', minLength: 1 },
    invoiceNum: {
      type: 'string',
      minLength: 10,
      maxLength: 10,
      pattern: '^[1-9][0-9]{9}$',
    },
    date: { type: 'string', format: 'date' },
    address: addressSchema,
    vehicle: vehicleSchema,
    payments: {
      type: 'array',
      items: paymentInfoSchema,
      minItems: 1,
      maxItems: 5,
    },
  },
};

export { brothersFormSchema };
