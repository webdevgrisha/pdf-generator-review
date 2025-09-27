import type { ReactNode } from "react";
import React from "react";

import styles from "./Button.module.css";

type ButtonTypes = "button" | "submit" | "reset";

interface ButtonProps {
  icon: ReactNode;
  text: string;
  styleClass: string;
  callback: () => void;
  type?: ButtonTypes;
  disabled?: boolean;
}

function ButtonBase({
  icon,
  text,
  styleClass,
  callback,
  type = "button",
  disabled = false,
}: ButtonProps) {
  return (
    <button
      className={`${styles.btn} ${styleClass}`}
      type={type}
      onClick={callback}
      disabled={disabled}
    >
      {icon}
      <span>{text}</span>
    </button>
  );
}

const Button = React.memo(ButtonBase);

export { Button };
