
import { InvoiceType } from "../../../types/enums";
import { generateInvoiceNumber, initDate } from "../../../utils";
import type { BrothersFormData } from "./schema";

const defaultValues: BrothersFormData = {
    invoiceType: InvoiceType.Individual,
    fullName: "",
    passportId: "",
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
    payments: [{ purpose: "", price: null }],
};

export { defaultValues }