import { JSONSchemaType } from 'ajv';

interface PaymentInfo {
  purpose: string;
  price: number;
}

const paymentInfoSchema: JSONSchemaType<PaymentInfo> = {
  $id: 'urn:sch:paymentInfo',
  type: 'object',
  additionalProperties: false,
  required: ['purpose', 'price'],
  properties: {
    purpose: { type: 'string', minLength: 1 },
    price: { type: 'number', minimum: 0 },
  },
};

export type { PaymentInfo };
export { paymentInfoSchema };
