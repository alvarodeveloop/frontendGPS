import React, { useState } from 'react'
import { useForm, SubmitHandler } from 'react-hook-form'
import { ISignupForm, ISignupFormComponent } from './types/SignupForm.dto'
import registroRoutes from '@main/api/routes/registro.routes'
import { displayToastErrorMessages, displayToastSuccessMessages } from '@main/utils/generalConfigsToast'
import { AxiosError } from 'axios'
import { IErrorAxios } from '@main/common/errorAxios.dto'
import { useNavigate } from 'react-router-dom'
import InfoDataComponent from './components/InfoData/InfoData'
import SettlePassword from './components/SettlePassword/SettlePassword'

const SignupForm: React.FunctionComponent<ISignupFormComponent> = ({email, validationCode}) => {
    
    const [showPasswordSection , setShowPasswordSection] = useState<boolean>(false)

    const navigate = useNavigate();

    const {register,handleSubmit, formState: { errors, isValid, isSubmitting }, watch} = useForm<ISignupForm>({
        mode:'onBlur',
        defaultValues: {
            email
        }
    })
    
    const onSubmit : SubmitHandler<ISignupForm> = async data => {
        try {
            await registroRoutes.signUp(data,validationCode);
            displayToastSuccessMessages('Ha sido registrado con exito, inicie sesion')
            setTimeout(() => {
                navigate('/login',{
                    replace: true
                })
            },3000)
        } catch (error: unknown) {
            displayToastErrorMessages(error as AxiosError<IErrorAxios>);
        }
    }
    
    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            {showPasswordSection ? 
                <SettlePassword
                    errors={errors}
                    register={register}
                    isSubmitting={isSubmitting}
                    isValid={isValid} 
                    setShowPasswordSection={setShowPasswordSection}
                    watch={watch}
                /> 
            : 
                <InfoDataComponent
                    errors={errors}
                    register={register}
                    setShowPasswordSection={setShowPasswordSection}
                />
            }
        </form>
    )
}

export default SignupForm;
