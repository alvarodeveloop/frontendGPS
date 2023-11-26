import { useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";
import MainLayout from '../../MainLayout';

const AccessValidation: React.FunctionComponent = () => {
    
        const navigate = useNavigate();
        const [isValid, setIsValid] = useState<boolean>(false);

        const checkIsAlreadyValid = () => {
            if(!isValid){
                setIsValid(true);
            }
        }

        useEffect(() => {
            const authToken = localStorage.getItem('Authorization');
            if(!authToken){
                localStorage.clear();
                setTimeout(() => {
                    navigate('/',{
                        replace: true
                    });
                },250)
             }else{
                checkIsAlreadyValid()
             }
        },[navigate]);

        if(!isValid) return <></>

        return <MainLayout />
}

export default AccessValidation;