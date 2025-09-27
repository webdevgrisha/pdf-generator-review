import type { PaymentInfo } from "../../../types/interfaces";
import { generateInvoiceNumber, initDate } from "../../../utils";
import type { CopartFormData } from "./schema";

const defaultValues: CopartFormData = {
    fullName: "",
    get invoiceNum() { return generateInvoiceNumber(); },
    get date() { return initDate(); },
    vehicle: {
        vinNum: "",
        lotNum: "",
        carInfo: "",
    },
    address: {
        streetName: "",
        houseNum: "",
        room: "",
        index: "",
        city: "",
        country: "",
    },
    member: "",
    payments: [{ purpose: "Vehicle price", price: null }] as [PaymentInfo],
};

export { defaultValues }