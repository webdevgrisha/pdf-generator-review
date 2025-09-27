import { SVG_Individual, SVG_LegalEntity } from "../../../assets";

import { Option } from "../../../components/Option/Option";
import { Input } from "../../../components/Input/Input";
import { InvoiceNumber } from "../../../components/InvoiceNumber/InvoiceNumber";
import { Payments } from "../../../components/Payments/Payments";
import { defaultValues } from "./defaultValues";

import { fieldConfig } from "./fieldConfig";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import styles from "./Brothers.module.css";

import pageStyle from "../pageStyles.module.css";
import {
  DownloadButton,
  ResetButton,
  ShareButton,
  SubmitButton,
} from "../../../components/ActionButtons/ActionButtons";
import { generateInvoice, resetForm, sendToEmail } from "../formsAction";
import { InvoiceTemplate, InvoiceType } from "../../../types/enums";
import React from "react";
import type { PDFInfo } from "../../../types/interfaces";
import { BrothersFormDataSchema, type BrothersFormData } from "./schema";
import { downloadPDF } from "../formsAction/index";

const InputBrothers = Input<BrothersFormData>;
const InvoiceNumberBrothers = InvoiceNumber<BrothersFormData>;
const PaymentsBrothers = Payments<BrothersFormData>;

function Brothers() {
  const methods = useForm<BrothersFormData>({
    resolver: zodResolver(BrothersFormDataSchema),
    defaultValues,
    mode: "onChange",
  });

  const [pdfInfo, setPdfInfo] = React.useState<PDFInfo | null>(null);

  const { control, handleSubmit, reset, setError, formState: { isSubmitting } } = methods;

  const invoiceType = useWatch({ control, name: "invoiceType" });
  const fullNameCfg = fieldConfig.fullName[invoiceType];
  const passportCfg = fieldConfig.passport[invoiceType];

  const disabledDownloadBtn = isSubmitting || !pdfInfo;
  const disabledShareBtn = disabledDownloadBtn;

  const onSubmit = async (formData: BrothersFormData): Promise<void> => {
    try {
      const result: PDFInfo = await generateInvoice(InvoiceTemplate.Brothers, formData);

      setPdfInfo(result);

      resetForm<BrothersFormData>(reset, defaultValues);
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
          <div className={pageStyle.rowWrapper}>
            <fieldset className={styles.optionsBlock}>
              <legend className="label">Choose your option</legend>
              <div className={styles.optionsWrapper}>
                <Option
                  id="opt-individual"
                  icon={<SVG_Individual />}
                  text="Individual"
                  name="invoiceType"
                  value={InvoiceType.Individual}
                />
                <Option
                  id="opt-company"
                  icon={<SVG_LegalEntity />}
                  text="Legal entity"
                  name="invoiceType"
                  value={InvoiceType.Company}
                />
              </div>
            </fieldset>
          </div>

          <div className={pageStyle.rowWrapper}>
            <InputBrothers
              label={fullNameCfg.name}
              name="fullName"
              placeholder={fullNameCfg.placeholder}
              type="text"
            />

            <InputBrothers
              label={passportCfg.name}
              name="passportId"
              placeholder={passportCfg.placeholder}
              type="text"
            />
          </div>

          <div className={pageStyle.rowWrapper}>
            <InvoiceNumberBrothers />

            <InputBrothers
              label="Date"
              name="date"
              type="date"
            />
          </div>

          <div className={pageStyle.rowWrapper}>
            <InputBrothers
              label="VIN number"
              name="vehicle.vinNum"
              placeholder={"X".repeat(17)}
              type="text"
              inputProps={{
                maxLength: 17
              }}
            />

            <InputBrothers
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
            <InputBrothers
              label="Street"
              name="address.streetName"
              placeholder={"Baker Street"}
              type="text"
            />
            <InputBrothers
              label="House number"
              name="address.houseNum"
              placeholder={"221B"}
              type="text"
            />
            <InputBrothers label="Room" name="address.room" placeholder={"Apt 2B"} type="text" />
          </div>

          <div className={pageStyle.rowWrapper}>
            <InputBrothers
              label="Postal code"
              name="address.index"
              placeholder="NW1 6XE"
              type="text"
            />
            <InputBrothers
              label="City"
              name="address.city"
              placeholder="London"
              type="text"
            />
            <InputBrothers
              label="Country"
              name="address.country"
              placeholder="United Kingdom"
              type="text"
            />
          </div>

          <InputBrothers
            label="Make / model / year of manufacture"
            name="vehicle.carInfo"
            placeholder="TOYOTA / CAMRY XSE  / 2019"
            type="text"
          />

          <PaymentsBrothers maxPaymentCount={5} />
        </fieldset>

        <div className={`${pageStyle.rowWrapper} ${pageStyle.rowWrapperRight}`}>
          <ResetButton
            callback={() => resetForm<BrothersFormData>(reset, defaultValues)}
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

export { Brothers };
