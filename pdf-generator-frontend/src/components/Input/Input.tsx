import classNames from "classnames";
import {
  useFormContext,
  useWatch,
  type FieldValues,
  type Path,
  type RegisterOptions,
} from "react-hook-form";

import styles from "./Input.module.css";

type InputTypes = "text" | "number" | "date";
type InputMode = "none" | "text" | "decimal" | "numeric";

interface InputProps<T extends FieldValues> {
  label: string;
  name: Path<T>;
  rules?: RegisterOptions<T, Path<T>>;
  placeholder?: string;
  type?: InputTypes;
  mode?: InputMode;
  iconNode?: React.ReactNode;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
}

function Input<T extends FieldValues>({
  label,
  name,
  rules,
  placeholder = "",
  type = "text",
  mode = "text",
  iconNode,
  inputProps
}: InputProps<T>) {
  const { register, control, getFieldState, formState } =
    useFormContext<T>();
  const { error, invalid } = getFieldState(name, formState);

  const value = useWatch({ control, name, exact: true });

  const inputClass = classNames({
    [styles.input]: true,
    [styles.inputIcon]: iconNode,
    [styles.inputFill]: value && !invalid,
    [styles.inputError]: invalid,
  });

  return (
    <div className={styles.inputWrapper}>
      <label className={styles.label} htmlFor={name}>
        {label}
      </label>

      <div className={styles.control}>
        <input
          id={name}
          className={inputClass}
          type={type}
          inputMode={mode}
          placeholder={placeholder}
          {...register(name, rules)}
          {...inputProps}
        />
        {iconNode && <div className={styles.icon}>{iconNode}</div>}
      </div>

      <p className={styles.inputErrorText}>{error?.message}</p>
    </div>
  );
}

export { Input };
