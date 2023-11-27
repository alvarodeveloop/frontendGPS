import { useState, useEffect } from 'react';
import { INavbarResources } from '../components/Navbar/types/Navbar.dto';
import accesoRoutes from '@main/api/routes/acceso.routes';
import { displayToastErrorMessages } from '@main/utils/generalConfigsToast';
import { AxiosError } from 'axios';
import { IErrorAxios } from '@main/common/errorAxios.dto';

const GetResources = () => {
    
    const [resources, setResources] = useState<INavbarResources[]>([]) 
    const [isLoading, setIsLoading] = useState<boolean>(true) 
    const [error, setError] = useState<boolean>(false); 
    
    const fetchResources = async () => {
        const resourceKey = 'resources';
        try {
            const resourcesStoraged = localStorage.getItem(resourceKey);
            if(resourcesStoraged){
                setResources(JSON.parse(resourcesStoraged));
                setIsLoading(false);
                setError(false);
                return;
            }

            const resourcesData = await accesoRoutes.getResource();
            
            localStorage.setItem(resourceKey,JSON.stringify(resourcesData.data));
            setResources(resourcesData.data)
            setIsLoading(false);
            setError(false);
        } catch (error) {
            setError(true);
            setIsLoading(false);
            displayToastErrorMessages(error as AxiosError<IErrorAxios>);
        }
    }
    useEffect(() => {
        fetchResources();
    },[])

    return {resources,isLoading,error};
}

export default GetResources;