import { toast, type Id } from "react-toastify"
import type { ToastStatus } from "../types/enums";


interface ToastUpdateProps {
    toastId: Id;
    text: string;
    status: ToastStatus
}

function toastUpdate({ toastId, text, status }: ToastUpdateProps): void {
    toast.update(toastId, { render: text, type: status, autoClose: 3000, closeButton: true, isLoading: false })
}

export {
    toastUpdate
}