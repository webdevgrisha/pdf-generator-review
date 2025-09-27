import { Input } from "../../../components/Input/Input";

import pageStyle from "../pageStyles.module.css";
import { InvoiceNumber } from "../../../components/InvoiceNumber/InvoiceNumber";
import { defaultValues } from "./defaultValues";
import { Payments } from "../../../components/Payments/Payments";
import { FormProvider, useForm } from "react-hook-form";
import {
  DownloadButton,
  ResetButton,
  ShareButton,
  SubmitButton,
} from "../../../components/ActionButtons/ActionButtons";
import { downloadPDF, generateInvoice, resetForm, sendToEmail } from "../formsAction";
import type { PDFInfo } from "../../../types/interfaces";
import { InvoiceTemplate } from "../../../types/enums";
import React from "react";
import { CopartFormDataSchema, type CopartFormData } from "./schema";
import { zodResolver } from "@hookform/resolvers/zod";

const InputCopart = Input<CopartFormData>;
const InvoiceNumberCopart = InvoiceNumber<CopartFormData>;
const PaymentsCopart = Payments<CopartFormData>;

function Copart() {
  const methods = useForm<CopartFormData>({
    resolver: zodResolver(CopartFormDataSchema),
    defaultValues,
    mode: "onChange",
  });

  const [pdfInfo, setPdfInfo] = React.useState<PDFInfo | null>(null);

  const { handleSubmit, reset, setError, formState: { isSubmitting, isSubmitSuccessful } } = methods;

  const disabledDownloadBtn = !isSubmitSuccessful && isSubmitting;
  const disabledShareBtn = disabledDownloadBtn;

  const onSubmit = async (formData: CopartFormData): Promise<void> => {
    try {
      const result: PDFInfo = await generateInvoice<CopartFormData>(InvoiceTemplate.Copart, formData);

      setPdfInfo(result);

      resetForm<CopartFormData>(reset, defaultValues);
    } catch (err) {
      setError("root", {
        type: "server",
        message: (err as Error).message,
      });

      setPdfInfo(null);
    }
  }

  return (
    <FormProvider {...methods}>
      <form className={pageStyle.form} onSubmit={handleSubmit(onSubmit)}>
        <fieldset className={pageStyle.fieldsetWrapper} disabled={isSubmitting}>
          <InputCopart
            label="Full name"
            name="fullName"
            placeholder="Surname Name"
            type="text"
          />

          <div className={pageStyle.rowWrapper}>
            <InvoiceNumberCopart />

            <InputCopart
              label="Date"
              name="date"
              type="date"
            />
          </div>

          <div className={pageStyle.rowWrapper}>
            <InputCopart
              label="VIN number"
              name="vehicle.vinNum"
              placeholder={"X".repeat(17)}
              type="text"
              inputProps={{
                maxLength: 17
              }}
            />

            <InputCopart
              label="Lot / stock - number"
              name="vehicle.lotNum"
              placeholder={"X".repeat(8)}
              type="number"
              mode="numeric"
              inputProps={{
                min: 10000000,
                max: 99999999,
                step: 1
              }}
            />
          </div>

          <div className={pageStyle.rowWrapper}>
            <InputCopart
              label="Street"
              name="address.streetName"
              placeholder={"Baker Street"}
              type="text"
            />
            <InputCopart
              label="House number"
              name="address.houseNum"
              placeholder={"221B"}
              type="text"
            />
            <InputCopart label="Room" name="address.room" placeholder={"Apt 2B"} type="text" />
          </div>

          <div className={pageStyle.rowWrapper}>
            <InputCopart
              label="Postal code"
              name="address.index"
              placeholder="NW1 6XE"
              type="text"
            />
            <InputCopart
              label="City"
              name="address.city"
              placeholder="London"
              type="text"
            />
            <InputCopart
              label="Country"
              name="address.country"
              placeholder="United Kingdom"
              type="text"
            />
          </div>

          <div className={pageStyle.rowWrapper}>
            <InputCopart
              label="Member/Buyer"
              name="member"
              placeholder="909122"
              type="number"
              mode="numeric"
              inputProps={{
                min: 100000,
                max: 999999,
                step: 1
              }}
            />
            <InputCopart
              label="Make / model / year of manufacture"
              name="vehicle.carInfo"
              placeholder="TOYOTA / CAMRY XSE  / 2019"
              type="text"
            />
          </div>

          <PaymentsCopart maxPaymentCount={1} />
        </fieldset>

        <div className={`${pageStyle.rowWrapper} ${pageStyle.rowWrapperRight}`}>
          <ResetButton
            callback={() => resetForm<CopartFormData>(reset, defaultValues)}
          />
          <SubmitButton isSubmitting={isSubmitting} />
        </div>

        <div className={`${pageStyle.rowWrapper} ${pageStyle.rowWrapperRight}`}>
          <ShareButton disabled={disabledShareBtn} callback={() => {
            if (!pdfInfo) return;

            sendToEmail(pdfInfo)
          }} />
          <DownloadButton disabled={disabledDownloadBtn} callback={() => {
            if (!pdfInfo) return;

            downloadPDF(pdfInfo)
          }} />
        </div>
      </form>
    </FormProvider>
  );
}

export { Copart };
