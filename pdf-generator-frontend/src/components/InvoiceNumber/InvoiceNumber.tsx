import { SVG_Copy } from "../../assets";
import styles from "./InvoiceNumber.module.css";
import { toast } from "react-toastify";
import { Input } from "../Input/Input";
import { useFormContext, type FieldValues, type Path } from "react-hook-form";
import { toastUpdate } from "../../utils";
import { ToastStatus } from "../../types/enums";

function InvoiceNumber<T extends FieldValues>() {
  const { getValues } = useFormContext<T>();

  const value = getValues("invoiceNum" as Path<T>) ?? "";

  const handleCopy = async () => {
    const toastId = toast.loading("Copying...");

    try {
      await navigator.clipboard.writeText(value);
      toastUpdate({ toastId, text: "Copied to clipboard!", status: ToastStatus.Success });
    } catch (err) {
      toastUpdate({ toastId, text: "Failed to copy!", status: ToastStatus.Error });
      console.error(err);
    }
  };

  const CopyBtn = (<button type="button" className={styles.copy} onClick={handleCopy}>
    <SVG_Copy />
  </button>);

  return (
    <Input<T>
      label="Invoice number"
      name={"invoiceNum" as Path<T>}
      type="number"
      mode="numeric"
      iconNode={CopyBtn}
      inputProps={{
        min: 1000000000,
        max: 9999999999,
        step: 1
      }}
    />
  );
}

export { InvoiceNumber };
