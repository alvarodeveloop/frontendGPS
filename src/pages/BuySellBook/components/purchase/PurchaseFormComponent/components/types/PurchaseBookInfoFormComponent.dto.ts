import { ChangeEvent } from 'react';
import { FieldErrors, FieldValues, UseFormRegister} from 'react-hook-form';

export interface IPurchaseBookInfoFormComponent<T extends FieldValues>{
    currentDate: Date;
    register: UseFormRegister<T>;
    errors: FieldErrors<T>;
    setTotalIvaByPurchaseWithoutCredit: (event: ChangeEvent<HTMLInputElement>) => void
    changeBaseHandler: (event: ChangeEvent<HTMLInputElement>) => void
}