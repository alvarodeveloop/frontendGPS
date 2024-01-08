import { ChangeEvent, useCallback, useMemo } from 'react'
import { FieldErrors, FieldValues, Path, UseFormRegister, UseFormWatch, ValidationRule } from 'react-hook-form'
import '../Input/css/Input.scss';
import { ISelectOptions } from './css/types/SelectInput.dto';

export interface InputInterface<T extends FieldValues>{
    name: Path<T>;
    id?: string;
    placeholder?: string;
    required?: boolean;
    label: string;
    onChange?: (e: ChangeEvent<HTMLSelectElement>) => void;
    onSelect?: (e: ChangeEvent<HTMLSelectElement>) => void;
    onBlur?: (e: ChangeEvent<HTMLInputElement>) => void;
    isDark?: boolean;
    minLength?: number;
    maxLength?: number;
    min?: number;
    max?: number;
    pattern?: ValidationRule<RegExp> | undefined;
    register: UseFormRegister<T>;
    errors: FieldErrors<T>;
    watch?: UseFormWatch<T>
    className?: string;
    divClassName?: string;
    customErrorMessage?: string;
    icon?: string;
    onClickIcon?: () => void;
    validate?: (value: string | number) => string | undefined
    options : ISelectOptions[]
}

const SelectInput = <T extends FieldValues>(parameters:InputInterface<T>) => {
        const {
            name,
            id, 
            placeholder, 
            isDark,
            register,
            errors,
            required,
            min,
            max,
            minLength,
            maxLength,
            pattern,
            validate,
            ...rest
        } = parameters; 

        const inputColor = useMemo(() => {
            if(!isDark){
                return 'text-dark-input'
            }

            return 'text-white-input'
        },[isDark])

        const displayErrorMessage = useCallback((error: FieldErrors<T>[Path<T>]) => {

            let errorMessage = '';
            const commonMessage = 'El campo no cumple con la regla de validacion'
            
            switch (error?.type) {
                case 'required':
                    errorMessage = 'El campo es requerido'
                break;

                case 'max':
                    errorMessage = 'El valor del campo es mayor al permitido'
                break;

                case 'maxLength':
                    errorMessage = 'La cantidad de caracteres es mayor al permitido'
                break;

                case 'min':
                    errorMessage = 'El valor del campo es menor al permitido'
                break;

                case 'minLength':
                    errorMessage = 'La cantidad de caracteres es menor al permitido'
                break;

                case 'pattern':
                    errorMessage = rest.customErrorMessage ?? commonMessage
                break;

                case 'validate': 
                    errorMessage = error.message?.toString() ?? commonMessage
                break
            }

            return errorMessage;
        },[rest.customErrorMessage]);
        
        return (
            <div className="form-floating mb-3 customInputFloating">
                <select
                    id={id ?? name}
                    className={`${inputColor} form-select customInput`} 
                    placeholder={placeholder ?? ''}
                    {...register(name, {
                        required,
                        min,
                        minLength,
                        maxLength,
                        max, 
                        pattern, 
                        validate,
                        onChange: (e) => {
                            if(rest.onChange){
                                rest.onChange(e);
                            }
                        },
                        onBlur: (e) => {
                            if(rest.onBlur){
                                rest.onBlur(e);
                            }
                        }
                    })}
                >
                    {rest.icon && (
                        <span className="toggle-icon" onClick={rest.onClickIcon}>
                            <i className={rest.icon}></i>
                        </span>
                    )}
                    <option value=''></option>
                    {rest.options.map((option, index: number) => (
                        <option key={`${index}-${option.title}`} value={option.value}>{option.title}</option>
                    ))}
                </select>
               
                <label htmlFor={id ?? name} >
                    {rest.label}
                    {required && <span className='markedRequiredField'>*</span>}
                </label>

                {errors[name] && (
                    <ul className='ulErrorList'>
                        <li className={'textError'}>*{displayErrorMessage(errors[name])}</li>
                    </ul>
                )}
            </div>
        )
}

export default SelectInput;
