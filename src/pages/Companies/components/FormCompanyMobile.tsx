import React, { useCallback, useEffect, useMemo, useState } from 'react'
import FormCompanyInfo from './FormCompanyInfo'
import FormCompanyRRLL from './FormCompanyRRLL'
import FormCompanyPeriodFiscal from './FormCompanyPeriodFiscal'
import { ICompaniesForm, IFormCompanyMobile } from '../types/Companies.dto'

const FormCompanyMobile: React.FC<IFormCompanyMobile<ICompaniesForm>> = ({
    errors,
    estados,
    handleStateChange,
    isSubmitting,
    isValid,
    municipiosSelect,
    periodFiscal,
    register,
    representantesLegales,
    removePeriodFiscalHandler,
    setPeriodFiscalHandler,
    removeRRLLHandler,
    setRepresentanteLegal,
    isOpenDrawer,
    cancelToggleDrawer,
    watch
}) => {
    
    const [steps, setSteps] = useState<number>(1);

    useEffect(() => {
        if(!isOpenDrawer){
            setSteps(1);
        }
    },[isOpenDrawer])
    const stepFormHandler = useCallback((nextStep : number) => {
        setSteps(nextStep);
    },[]);

    const Step2Form = useMemo(() => {
        return <FormCompanyRRLL 
                representantesLegales={representantesLegales}
                setRepresentanteLegal={setRepresentanteLegal}
                removeRRLLHandler={removeRRLLHandler}
                stepFormHandler={stepFormHandler}
                cancelToggleDrawer={cancelToggleDrawer}
            />
    },[
        representantesLegales,
        setRepresentanteLegal,
        removeRRLLHandler,
        stepFormHandler,
        cancelToggleDrawer
    ]);

    const Step3Form = useMemo(() => {
        return <FormCompanyPeriodFiscal 
            periodFiscal={periodFiscal}
            removePeriodFiscalHandler={removePeriodFiscalHandler}
            setPeriodFiscalHandler={setPeriodFiscalHandler}
            isSubmittingPrincipalForm={isSubmitting}
            isValidPrincipalForm={isValid}
            stepFormHandler={stepFormHandler}
            cancelToggleDrawer={cancelToggleDrawer}
        />
    },[
        periodFiscal,
        removePeriodFiscalHandler,
        setPeriodFiscalHandler,
        isSubmitting,
        isValid,
        stepFormHandler,
        cancelToggleDrawer
    ]);

    const Step1Form = useMemo(() => {
        return <FormCompanyInfo 
            errors={errors}
            estados={estados}
            handleStateChange={handleStateChange}
            municipiosSelect={municipiosSelect}
            register={register}
            stepFormHandler={stepFormHandler}
            isValidPrincipalForm={isValid}
            cancelToggleDrawer={cancelToggleDrawer}
            watch={watch}
        />
    },[
        errors,
        estados,
        handleStateChange,
        municipiosSelect,
        register,
        stepFormHandler,
        isValid,
        cancelToggleDrawer,
        watch
    ]);

    if(steps === 1) return Step1Form;

    if(steps === 2) return Step2Form;

    if(steps === 3) return Step3Form;

    return <></>
}

export default FormCompanyMobile