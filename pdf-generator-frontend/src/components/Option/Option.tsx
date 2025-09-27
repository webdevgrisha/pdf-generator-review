import type { ReactNode } from "react";
import styles from "./Option.module.css";
import classNames from "classnames";
import { useFormContext, type Path } from "react-hook-form";
import type { InvoiceType } from "../../types/enums";
import type { BrothersFormData } from "../../pages/PDFGenerator/Brothers/schema";

interface OptionProps {
  id: string;
  icon: ReactNode;
  text: string;
  name: Path<BrothersFormData>;
  value: InvoiceType;
  className?: string;
}

function Option({ id, icon, text, name, value, className }: OptionProps) {
  const { register } = useFormContext<BrothersFormData>();

  return (
    <label
      className={classNames(styles.optionCard, { [styles.active]: className })}
      htmlFor={id}
    >
      <input
        id={id}
        type="radio"
        value={value}
        {...register(name)}
        className={styles.visuallyHidden}
      />
      <div className={styles.icon}>{icon}</div>
      <span className={styles.name}>{text}</span>
    </label>
  );
}

export { Option };
