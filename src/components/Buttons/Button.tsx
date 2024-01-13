import React, { useMemo } from 'react'
import { Button, Spinner } from 'react-bootstrap';
import './scss/Button.scss';

export interface IButton{
    type: "button" | "submit" | "reset" | undefined;
    size?: "sm" | "lg" | undefined;
    color: string; 
    rounded?: string;
    outlined? : boolean;
    block? : boolean;
    text: string | React.ReactNode;
    isDisabled?: boolean;
    isLoading?: boolean;
    onClick?: ({...args}) => void;
    className?: string;
}

const CustomButton: React.FunctionComponent<IButton> = ({...props}) => {

    const textAndBackGround = useMemo(() => {
        let color = '';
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
            
            case "white":
                color = 'whiteButton'
            break;

            case "transparent":
                color = 'transparentButton'
            break;
    
            case "yellow":
                color = 'yellowButton'
            break;

            case "dark":
                color = 'darkButton'
            break;
    
            case "secondary":
                color = 'secondaryButton'
            break;
        }

        return {
            color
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
                ${textAndBackGround.color}
                ${rounded}
                ${isBlock}
                mb-2 
                ${props.className}
            `}
            onClick={props.onClick}
            size={props.size ?? undefined}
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