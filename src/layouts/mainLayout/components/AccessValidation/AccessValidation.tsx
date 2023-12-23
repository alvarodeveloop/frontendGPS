import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";
import MainLayout from '../../MainLayout';
import { refreshTokenSession } from '@main/utils/session.functions';

const AccessValidation: React.FunctionComponent = () => {
    
        const navigate = useNavigate();
        const [isValid, setIsValid] = useState<boolean>(false);

        const checkIsAlreadyValid = useCallback((authToken: string) => {
            if(!isValid){
                setIsValid(true);
                refreshTokenSession(authToken)
            }
        },[])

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
                checkIsAlreadyValid(authToken)
             }
        },[navigate,checkIsAlreadyValid]);

        if(!isValid) return <></>

        return <MainLayout />
}

export default AccessValidation;