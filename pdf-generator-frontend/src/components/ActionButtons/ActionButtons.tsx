import { SVG_Create, SVG_Download, SVG_Loader, SVG_Reset, SVG_Share } from "../../assets";
import { Button } from "../Button/Button";

import styles from "./ActionButtons.module.css";

interface ButtonProps {
  disabled?: boolean;
  callback: () => void;
}


function ResetButton({ callback }: ButtonProps) {
  return (
    <Button
      icon={<SVG_Reset />}
      text="Reset form"
      styleClass={styles.greyBtn}
      callback={callback}
    />
  );
}


interface SubmitButtonProps {
  isSubmitting: boolean;
}

function SubmitButton({ isSubmitting }: SubmitButtonProps) {
  return (
    <Button
      type="submit"
      icon={isSubmitting ? <SVG_Loader /> : <SVG_Create />}
      text="Generate invoice"
      styleClass={styles.blueBtn}
      callback={() => { }}
      disabled={isSubmitting}
    />
  );
}

function ShareButton({ disabled = true, callback }: ButtonProps) {
  return (
    <Button
      icon={<SVG_Share />}
      text="Send to Email"
      styleClass={styles.greyBtn}
      callback={callback}
      disabled={disabled}
    />
  );
}

function DownloadButton({ disabled = true, callback }: ButtonProps) {
  return (
    <Button
      icon={<SVG_Download />}
      text="Download PDF"
      styleClass={styles.blueBtn}
      callback={callback}
      disabled={disabled}
    />
  );
}

export { ResetButton, SubmitButton, ShareButton, DownloadButton };
