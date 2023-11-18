import React, { useMemo } from 'react'
import { Button, Spinner } from 'react-bootstrap';
import './scss/Button.scss';

export interface IButton{
    type: "button" | "submit" | "reset" | undefined;
    size?: string;
    color: string;
    rounded?: string;
    outlined? : boolean;
    block? : boolean;
    text: string;
    isDisabled?: boolean;
    isLoading?: boolean;
    onClick?: ({...args}) => void;
    className?: string;
}

const CustomButton: React.FunctionComponent<IButton> = ({...props}) => {

    const textAndBackGround = useMemo(() => {
        let color = '';
        let colorFont = 'text-white';
        switch (props.color) {
            case "main":
                color = 'mainButton'
            break;
    
            case "blue":
                color = 'bluButton'
            break;
    
            case "red":
                color = 'redButton'
            break;
    
            case "purple":
                color = 'bg-purple-700 hover:bg-purple-800'
            break;
    
            case "yellow":
                color = 'yellowButton'
            break;

            case "dark":
                color = 'darkButton'
            break;
    
            case "secondary":
                color = 'bg-white'
                colorFont = 'text-blue-500'
            break;
        }

        return {
            color,
            colorFont
        }
    },[props.color])

    const rounded = useMemo(() => {
        if(props.rounded) return props.rounded;
        return ''
    },[props.rounded])

    const isBlock = useMemo(() => {
        if(props.block) return 'full-width';
        return ''
    },[props.block])

    return (
        <Button 
            type={props.type} 
            disabled={props.isDisabled}
            className={`
                ${textAndBackGround.colorFont}
                ${textAndBackGround.color}
                ${rounded}
                ${isBlock}
                mb-2 
                ${props.className}
            `}
            onClick={props.onClick}
        >
            {props.isLoading ? (
                <>
                    <Spinner
                        as="span"
                        animation="border"
                        size="sm"
                        role="output"
                        aria-hidden="true"
                    />
                    <span style={{marginLeft: '5px'}}>Enviando...</span>
                </>
            ) : props.text}
        </Button>
    )
}

export default CustomButton;