import { Input } from "../Input/Input";
import pageStyle from "../../pages/PDFGenerator/pageStyles.module.css";
import styles from "./Payments.module.css";
import { SVG_Close, SVG_Plus } from "../../assets";
import { useFieldArray, useFormContext, type ArrayPath, type FieldArray, type FieldValues, type Path } from "react-hook-form";
import { Button } from "../Button/Button";
import type { PaymentInfo } from "../../types/interfaces";

interface PaymentsProps {
  maxPaymentCount: number;
}

function Payments<T extends FieldValues>({ maxPaymentCount }: PaymentsProps) {
  const { control } = useFormContext<T>();
  const { fields, append, remove } = useFieldArray<T>({
    control,
    name: "payments" as ArrayPath<T>,
  });

  const addPayment = () => {
    if (fields.length >= maxPaymentCount) return;

    const newPayment: PaymentInfo = { purpose: "", price: null };

    append(newPayment as FieldArray<T>);
  };

  const removePayment = () => {
    if (fields.length > 1) remove(fields.length - 1);
  };

  return (
    <div className={styles.paymentsWrapper}>
      {fields.map((field, index) => {
        return (
          <div className={pageStyle.rowWrapper} key={field.id}>
            <div className={styles.largeBlock}>
              <Input<T>
                label="Purpose of payment"
                name={`payments.${index}.purpose` as Path<T>}
                placeholder="Vehicle price,Insurance,Container,Inland transportation etc"
                type="text"
                rules={{ required: "Filed is required" }}
              />
            </div>
            <div className={styles.smallBlock}>
              <Input<T>
                label="Total"
                name={`payments.${index}.price` as Path<T>}
                placeholder="999 999"
                type="number"
                rules={{
                  valueAsNumber: true,
                  setValueAs: (v: unknown) => (v === "" ? null : v),
                }}
              />
            </div>
          </div>
        );
      })}
      {maxPaymentCount > 1 && (
        <div className={styles.btnsWrapper}>
          <Button
            icon={<SVG_Plus />}
            text="Add payment"
            styleClass={styles.addBtn}
            callback={() => addPayment()}
            disabled={fields.length >= maxPaymentCount}
          />
          <Button
            icon={<SVG_Close />}
            text="Delete payment"
            styleClass={styles.removeBtn}
            disabled={fields.length <= 1}
            callback={() => removePayment()}
          />
        </div>
      )}
    </div>
  );
}

export { Payments };
