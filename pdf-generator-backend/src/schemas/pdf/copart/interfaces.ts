import { Address } from "../common/address/address.schema.js";
import { PaymentInfo } from "../common/paymentInfo/paymentInfo.schema.js";
import { Vehicle } from "../common/vehicle/vehicle.schema.js";

interface CopartFormData {
  fullName: string;
  invoiceNum: string;
  date: string;
  member: string;
  address: Address;
  vehicle: Vehicle;
  payments: PaymentInfo[];
}

export type { CopartFormData };
