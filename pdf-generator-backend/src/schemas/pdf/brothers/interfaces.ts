import { Address } from '../common/address/address.schema.js';
import { PaymentInfo } from '../common/paymentInfo/paymentInfo.schema.js';
import { Vehicle } from '../common/vehicle/vehicle.schema.js';
import { InvoiceType } from './types.js';

interface BrothersFormData {
  invoiceType: InvoiceType;
  fullName: string;
  passportId: string;
  invoiceNum: string;
  date: string;
  address: Address,
  vehicle: Vehicle,
  payments: PaymentInfo[];
}

export type { BrothersFormData };
