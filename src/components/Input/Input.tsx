import { ChangeEvent, useCallback, useMemo } from 'react'
import { FieldErrors, FieldValues, Path, PathValue, UseFormRegister, UseFormWatch, ValidationRule } from 'react-hook-form'
import './css/Input.scss';

export interface InputInterface<T extends FieldValues>{
    type: string;
    name: Path<T>;
    id?: string;
    placeholder?: string;
    required?: boolean;
    label: string;
    onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
    onSelect?: (e: ChangeEvent<HTMLInputElement>) => void;
    onBlur?: (e: ChangeEvent<HTMLInputElement>) => void;
    isDark?: boolean;
    minLength?: number;
    maxLength?: number;
    min?: number | string;
    max?: number | string;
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
    disabled?: boolean
    defaultValue?: PathValue<T, Path<T>> | undefined
    step?: string
    readonly?: boolean
}

const Input = <T extends FieldValues>(parameters:InputInterface<T>) => {
        const {
            type,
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
                    errorMessage = 'Cantidad de caracteres permitidos '+maxLength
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
                <input 
                    type={type} 
                    id={id ?? name}
                    className={`${inputColor} form-control customInput`} 
                    placeholder={placeholder ?? ''}
                    step={rest.step ?? 0}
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
                        },
                        value: rest.defaultValue,
                        disabled: rest.disabled
                    })}
                    readOnly={rest.readonly}
                />
                    {rest.icon && (
                        <span className="toggle-icon" onClick={rest.onClickIcon}>
                            <i className={rest.icon}></i>
                        </span>
                    )}
                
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

export default Input;
