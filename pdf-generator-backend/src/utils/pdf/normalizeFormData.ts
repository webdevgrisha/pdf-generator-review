import { BrothersFormData } from '../../schemas/pdf/brothers/interfaces.js';
import { Address } from '../../schemas/pdf/common/address/address.schema.js';
import { PaymentInfo } from '../../schemas/pdf/common/paymentInfo/paymentInfo.schema.js';
import { TemplateData } from '../../schemas/pdf/common/types.js';
import { CopartFormData } from '../../schemas/pdf/copart/interfaces.js';

function buildAddress(address: Address): string {
  const line1 = `${address.streetName} ${address.houseNum}${address.room ? `, flat ${address.room}` : ''}`.trim();
  const line2 = `${address.index} ${address.city}`.trim();
  const line3 = `${address.country}`.trim();

  return [line1, line2, line3].join('\n');
}

function buildPayments(payments: PaymentInfo[]): TemplateData {
  const resultObj: TemplateData = {};
  let totalAmount = 0;

  payments.forEach((payment, index) => {
    const { purpose, price } = payment;

    const purposeKey = `purpose_${index + 1}`;
    const priceKey = `price_${index + 1}`;

    totalAmount += price;

    resultObj[purposeKey] = purpose;
    resultObj[priceKey] = `$${price}`;
  });

  resultObj.totalAmount = `$${totalAmount}`;

  return resultObj;

}

function normalizeFormDataCopart(formData: CopartFormData): TemplateData {
  const address = buildAddress(formData.address);
  const totalAmount = `$${formData.payments[0].price}`;

  const template: TemplateData = {
    date: formData.date,
    invoiceNum: formData.invoiceNum,
    member: formData.member,
    fullName: formData.fullName,
    address: address,
    carInfo: formData.vehicle.carInfo.toLocaleUpperCase(),
    vinNum: formData.vehicle.vinNum,
    lotNum: formData.vehicle.lotNum,
    totalAmount: totalAmount,
  };

  return template;
}


function normalizeFormDataBrothers(formData: BrothersFormData): TemplateData {
  const [surname, name] = formData.fullName.split(' ');
  const address = buildAddress(formData.address);
  const processPayments = buildPayments(formData.payments);

  const template: TemplateData = {
    invoiceNum: formData.invoiceNum,
    date: formData.date,
    name: name || surname,
    surname: surname,
    passportId: formData.passportId,
    address: address,
    carInfo: `${formData.vehicle.carInfo} / ${formData.vehicle.vinNum}`.toLocaleUpperCase(),
    ...processPayments,
  };

  return template;
}

export { normalizeFormDataCopart, normalizeFormDataBrothers };
