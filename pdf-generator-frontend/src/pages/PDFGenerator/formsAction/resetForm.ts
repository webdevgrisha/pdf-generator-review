import type { FieldValues, UseFormReset } from "react-hook-form";

function resetForm<T extends FieldValues>(resetFn: UseFormReset<T>, defaults: T): void {
    resetFn(defaults, {
        keepErrors: false,
        keepDirty: false,
        keepTouched: false,
        keepIsSubmitted: false,
        keepSubmitCount: false,
        keepValues: false,
        keepDefaultValues: false,
    });
}

export { resetForm }