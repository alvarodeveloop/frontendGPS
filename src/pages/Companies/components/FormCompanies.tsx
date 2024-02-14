import { SubmitHandler, useForm } from 'react-hook-form'
import { ICompaniesForm, ICompaniesFormComponent, ICompaniesTable, ICompanyPeriod, IRepresentantesLegal } from '../types/Companies.dto'
import { displayToastErrorMessages, displayToastSuccessMessages } from '@main/utils/generalConfigsToast'
import { AxiosError } from 'axios'
import { IErrorAxios } from '@main/common/errorAxios.dto'
import { Container } from 'react-bootstrap'
import React, { ChangeEvent, useCallback, useEffect, useMemo, useState } from 'react'
import { IMunicipioResult } from '@main/common/estados.dto'
import companiesRoutes from '@main/api/routes/companies.routes'
import { CompaniesActions } from '../reducer/company.actions'
import FormCompanyDesktop from './FormCompanyDesktop'
import FormCompanyMobile from './FormCompanyMobile'
import { getValueDateToForms } from '@main/utils/time'
import { getAllCompanies } from '@main/redux-store/companiesSlice/companies.slice'
import { AppDispatch, useAppDispatch } from '@main/redux-store/appStore'

const FormCompanies: React.FC<ICompaniesFormComponent> = ({
    estados,
    dispatch,
    editCompany,
    isOpenDrawer
}) => {
    const [municipios,setMunicipios] = useState<IMunicipioResult[]>([]);
    const [representantesLegales,setRepresentantesLegal] = useState<IRepresentantesLegal[]>([]);
    const [periodFiscal,setPeriodFiscal] = useState<ICompanyPeriod[]>([]);
    const [activeKey,setActiveKey] = useState<string>('info');
    const globalDispatch: AppDispatch = useAppDispatch();
    
    const {register,handleSubmit, formState: { errors, isValid, isSubmitting }, reset, setFocus,watch} = useForm<ICompaniesForm>({
        mode: 'onBlur',
        defaultValues: {
            contribuyente_especial: 0
        }
    })

    const isMobile = useMemo(() => {
        if(window && window.screen.width > 767) return false

        return true
    },[]);

    const handleStateChange = useCallback((event: ChangeEvent<HTMLSelectElement>) => {
        const id_estado = event.currentTarget.value;
        if(!id_estado){
            setMunicipios([]);
        }
        const municipios = estados.filter(estado => estado.id_estado === +id_estado)[0].municipios;
        setMunicipios(municipios);
    },[estados, setMunicipios])

    const setEditDataHandler = useCallback((dataToEdit : ICompaniesTable) => {
        if(dataToEdit.id > 0){
            const id_estado = {
                currentTarget : {
                    value: dataToEdit.id_estado.toString()
                }
            } as ChangeEvent<HTMLSelectElement>

            handleStateChange(id_estado);
            setTimeout(() => {
                reset({
                    direccion : dataToEdit.direccion,
                    razon_social : dataToEdit.razon_social,
                    rif : dataToEdit.rif,
                    id_estado : dataToEdit.id_estado,
                    id_municipio : dataToEdit.id_municipio,
                    fecha_impositiva : getValueDateToForms(dataToEdit.fecha_impositiva),
                    contribuyente_especial : dataToEdit.contribuyente_especial
                })
            },200)
            getExtraInfoCompanyRequest(dataToEdit.id);
        }
    },[handleStateChange, reset]);

    useEffect(() => {
        if(!isOpenDrawer){
            reset({
                direccion: '',
                id_estado: 0,
                razon_social: '',
                rif: '',
                id_municipio: 0,
                fecha_impositiva: '',
                contribuyente_especial: 0
            });

            setRepresentantesLegal([]);
            setPeriodFiscal([]);
            setActiveKey('info');
        }else{
            setEditDataHandler(editCompany)
            setTimeout(() => {
                setFocus('razon_social')
            },200)
        }
    },[isOpenDrawer,reset,setEditDataHandler,editCompany,setFocus])

    const municipiosSelect = useMemo(() => {
        return municipios.map(municipio => ({
            title: municipio.municipio,
            value: municipio.id_municipio
        }))
    },[municipios])


    const getExtraInfoCompanyRequest = async (idCompany: number) => {
        try {
            const result = await Promise.all([
                companiesRoutes.getRrll(idCompany),
                companiesRoutes.getPeriodFiscal(idCompany)
            ]);

            setRepresentantesLegal(result[0].data)
            setPeriodFiscal(result[1].data)
        } catch (error) {
            console.log(error);
            displayToastErrorMessages('Ha ocurrido un error buscando los datos de la empresa, contacte con soporte')
        }
    }

    const onSubmit : SubmitHandler<ICompaniesForm> = async data => {
        try {
            
            if(representantesLegales.length < 1){
                displayToastErrorMessages('Debe ingresar al menos 1 representante legal')
                return;
            }

            if(periodFiscal.length < 1){
                displayToastErrorMessages('Debe ingresar al menos 1 periodo fiscal')
                return;
            }

            data.id_municipio = Number(data.id_municipio);
            data.id_estado = Number(data.id_estado);
            data.rrll = representantesLegales;
            data.contribuyente_especial = Number(data.contribuyente_especial)
            data.periodFiscal = periodFiscal;

            let successWord = 'registrada';
            if(editCompany.id){
                await companiesRoutes.updateCompany(data,editCompany.id);
                successWord = 'modificada';
            }else{
                await companiesRoutes.storeCompany(data);

            }
            setRepresentantesLegal([]);
            displayToastSuccessMessages(`La empresa ha sido ${successWord} con exito`)
            globalDispatch(getAllCompanies(true))
            
        } catch (error: unknown) {
            displayToastErrorMessages(error as AxiosError<IErrorAxios>);
        }
    }

    const cancelToggleDrawer = () => {
        dispatch({
            type: CompaniesActions.TOGGLE_DRAWER,
        })
    }

    const handleSetRRLL = useCallback((rrll: IRepresentantesLegal) => {
        rrll.rif = rrll.rif.trim();
        rrll.nombre = rrll.nombre.trim();
        const existRrll = representantesLegales.find(rrllExist => rrllExist.rif === rrll.rif)
        if(!existRrll){
            setRepresentantesLegal(prevState => [...prevState,rrll]);
            return
        } 

        displayToastErrorMessages(`Ya existe un representante para el rif ${rrll.rif}`);
        
    },[representantesLegales,setRepresentantesLegal])

    const handleRemoveRRLL = useCallback((rrll: IRepresentantesLegal) => {
        const newRRLLArray = representantesLegales.filter(rrllTable => rrllTable.rif !== rrll.rif);
        setRepresentantesLegal(newRRLLArray);
    },[representantesLegales,setRepresentantesLegal])

    const handleSetPeriodFiscal = useCallback((newPeriod: ICompanyPeriod, isUpdate = false, index = 0) => {
        if(!isUpdate){
            newPeriod.period = newPeriod.period.trim();
            const existPeriod = periodFiscal.find(period => period.period === newPeriod.period);
            if(!existPeriod){
                setPeriodFiscal(prevState => [...prevState,newPeriod]);
                return
            } 
            displayToastErrorMessages('Ya existe un periodo con la misma fecha');

        }else{

            setPeriodFiscal(prevState => {
                return prevState.map((currentPeriod,currentIndex: number) => {
                    if(currentIndex === index){
                        currentPeriod.period = newPeriod.period
                    }

                    return currentPeriod;
                })
            });

        }
    },[periodFiscal])

    const handleRemovePeriodFiscal = useCallback((period: ICompanyPeriod) => {
        const newPeriodFiscalArray = periodFiscal.filter(periodFiscal => periodFiscal.period !== period.period);
        setPeriodFiscal(newPeriodFiscalArray);
    },[periodFiscal])

    const handleTabActiveKey = useCallback((tabActive : string | null) => {
        if(!tabActive) return
        setActiveKey(tabActive);
    },[]);
    
    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            {isMobile ? (
                <Container fluid>
                    <FormCompanyMobile
                        cancelToggleDrawer={cancelToggleDrawer}
                        errors={errors}
                        estados={estados}
                        handleStateChange={handleStateChange}
                        isSubmitting={isSubmitting}
                        isValid={isValid}
                        municipiosSelect={municipiosSelect}
                        periodFiscal={periodFiscal}
                        register={register}
                        removePeriodFiscalHandler={handleRemovePeriodFiscal}
                        removeRRLLHandler={handleRemoveRRLL}
                        representantesLegales={representantesLegales}
                        setPeriodFiscalHandler={handleSetPeriodFiscal}
                        setRepresentanteLegal={handleSetRRLL}
                        isOpenDrawer={isOpenDrawer}
                        watch={watch}
                    />
                </Container>

            ) : (
                <Container fluid>
                    <FormCompanyDesktop 
                        activeKey={activeKey}
                        cancelToggleDrawer={cancelToggleDrawer}
                        errors={errors}
                        estados={estados}
                        handleStateChange={handleStateChange}
                        handleTabActiveKey={handleTabActiveKey}
                        isSubmitting={isSubmitting}
                        isValid={isValid}
                        municipiosSelect={municipiosSelect}
                        periodFiscal={periodFiscal}
                        register={register}
                        removePeriodFiscalHandler={handleRemovePeriodFiscal}
                        removeRRLLHandler={handleRemoveRRLL}
                        representantesLegales={representantesLegales}
                        setPeriodFiscalHandler={handleSetPeriodFiscal}
                        setRepresentanteLegal={handleSetRRLL}
                        watch={watch}
                    />
                </Container>
            )}

        </form>
    )
}

export default FormCompanies