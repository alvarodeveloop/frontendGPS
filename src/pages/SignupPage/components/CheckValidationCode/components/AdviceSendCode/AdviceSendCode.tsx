import React, { useState, useEffect } from 'react'
import { Col } from 'react-bootstrap';
import { IAdviceSendCode } from './types/AdviceSendCode.dto';
import './css/AdviceSendCode.scss';

const AdviceSendCode : React.FunctionComponent<IAdviceSendCode> = ({setIsAbleToSendCode}) => {

    const [counter, setCounter] = useState<number>(60);

    useEffect(() => {
        const intervalId = setInterval(() => {
            setCounter((prevSegundos) => prevSegundos - 1);
        }, 1000);

        return () => clearInterval(intervalId);
    }, []);

    useEffect(() => {
        if (counter <= 0) {
        setIsAbleToSendCode(true)
        }
    }, [counter,setIsAbleToSendCode]);

    console.log('aqui el interval');


  return (
    <Col xs={12}>
        <p className='text-center'>
            <span className='noPaddingBotton textVolverDatosGenerales'>Puede volver a solicitar un codigo en {counter}</span>
        </p>
    </Col>
  )
}

export default AdviceSendCode;
