import { ISelectOptions } from "@main/components/SelectInput/css/types/SelectInput.dto";

export interface ICustomSelectPicker{
    setValuesSelectPickerHandler : (name: string , value: string) => void;
    options: ISelectOptions[]
    name: string;
    label: string;
    required?: boolean
    divClassName?: string 
    defaultSearchParam: string | null
}