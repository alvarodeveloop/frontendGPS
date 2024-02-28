import React, { ChangeEvent, useEffect, useMemo, useState } from 'react'
import { Form, ListGroup } from 'react-bootstrap';
import { ICustomSelectPicker } from './types/CustomSelectPicker.dto';
import { ISelectOptions } from '../SelectInput/css/types/SelectInput.dto';
import styles from './css/CustomSelectPicker.module.scss';

const CustomSelectPicker: React.FC<ICustomSelectPicker> = ({
    label,
    name,
    options,
    setValuesSelectPickerHandler,
    divClassName,
    required,
    defaultSearchParam
}) => {

    const [searchParam, setSearchParam] = useState<string>('');
    const [isOpen, setIsOpen] = useState<boolean>(false);

    useEffect(() => {
        if(defaultSearchParam === null){
            setSearchParam('');
        }else{
            setSearchParam(defaultSearchParam);
        }
    },[defaultSearchParam]);

    const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setIsOpen(true);
        setSearchParam(value);
        if(!value) setValuesSelectPickerHandler(name, '');
    };

    const handleSelectOption = (option: ISelectOptions) => {
        setValuesSelectPickerHandler(name, option.title);
        setSearchParam(option.title);
        setTimeout(() => {
            setIsOpen(false);
        },300)
    };

    const filteredOptions = useMemo(() => {
        if(!searchParam) return options;

        return options.filter(option =>
            option.title.toLowerCase().includes(searchParam?.toLowerCase())
        );
    },[searchParam, options]);

    return (
        <div className={`form-floating mb-3 customInputFloating ${divClassName}`}>
            <Form.Control
                type="text"
                autoComplete={'off'}
                id={`${name}-selectPicker`}
                className={`form-select customInput`}
                value={searchParam} 
                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                    handleSearch(e)
                }}
                onBlur={() => {
                    setTimeout(() => {
                        setIsOpen(false);
                    },300)
                }}
                onFocus={() => setIsOpen(true)}      
            />
            {isOpen && (
                <ListGroup className={styles.customListGroupItems}>
                {filteredOptions.map((option, index) => (
                    <ListGroup.Item
                    key={index}
                    action
                    onClick={() => handleSelectOption(option)}
                    >
                    {option.title}
                    </ListGroup.Item>
                ))}
                </ListGroup>
            )}
            <label htmlFor={`${label}-selectPicker`} >
                {label}
                {required && <span className='markedRequiredField'>*</span>}
            </label>
        </div>
    )
}

export default CustomSelectPicker