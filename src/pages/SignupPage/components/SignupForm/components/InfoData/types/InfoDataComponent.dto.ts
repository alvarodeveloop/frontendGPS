import { FieldErrors, FieldValues, UseFormRegister } from "react-hook-form";

export interface IInfoDataComponent <T extends FieldValues>{
    register: UseFormRegister<T>;
    errors: FieldErrors<T>;
    setShowPasswordSection: (param: boolean) => void
}