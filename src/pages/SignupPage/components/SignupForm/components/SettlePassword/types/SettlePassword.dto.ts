import { FieldErrors, FieldValues, UseFormRegister, UseFormWatch } from "react-hook-form";

export interface ISettlePassword <T extends FieldValues>{
    register: UseFormRegister<T>;
    errors: FieldErrors<T>;
    isValid: boolean;
    isSubmitting: boolean;
    setShowPasswordSection: (param: boolean) => void
    watch: UseFormWatch<T>
}