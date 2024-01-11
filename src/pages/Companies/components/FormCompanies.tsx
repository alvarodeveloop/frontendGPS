import { SubmitHandler, useForm } from 'react-hook-form'
import { ICompaniesForm, ICompaniesFormComponent, ICompanyPeriod, IRepresentantesLegal } from '../types/Companies.dto'
import { displayToastErrorMessages, displayToastSuccessMessages } from '@main/utils/generalConfigsToast'
import { AxiosError } from 'axios'
import { IErrorAxios } from '@main/common/errorAxios.dto'
import { Col, Row, Tab } from 'react-bootstrap'
import CustomButton from '@main/components/Buttons/Button'
import { ChangeEvent, useCallback, useEffect, useMemo, useState } from 'react'
import { IMunicipioResult } from '@main/common/estados.dto'
import companiesRoutes from '@main/api/routes/companies.routes'
import { CompaniesActions } from '../reducer/company.actions'
import FormCompanyInfo from './FormCompanyInfo'
import CustomTabs from '@main/components/Tabs/CustomTabs'
import FormCompanyRRLL from './FormCompanyRRLL'
import FormCompanyPeriodFiscal from './FormCompanyPeriodFiscal'

const FormCompanies: React.FC<ICompaniesFormComponent> = ({
    estados,
    dispatch,
    editCompany,
    isOpenDrawer
}) => {
    const [municipios,setMunicipios] = useState<IMunicipioResult[]>([]);
    const [representantesLegal,setRepresentantesLegal] = useState<IRepresentantesLegal[]>([]);
    const [periodFiscal,setPeriodFiscal] = useState<ICompanyPeriod[]>([]);
    const [activeKey,setActiveKey] = useState<string>('info');
    
    const {register,handleSubmit, formState: { errors, isValid, isSubmitting }, reset} = useForm<ICompaniesForm>({
        mode: 'onBlur'
    })

    useEffect(() => {
        if(!isOpenDrawer){
            reset({
                direccion: '',
                id_estado: 0,
                razon_social: '',
                rif: '',
                id_municipio: 0,
                fecha_impositiva: new Date(),
                contribuyente_especial: 0
            });

            setRepresentantesLegal([]);
            setPeriodFiscal([]);
            setActiveKey('info');
        }
    },[isOpenDrawer,reset])

     const handleStateChange = useCallback((event: ChangeEvent<HTMLSelectElement>) => {
        const id_estado = event.currentTarget.value;
        if(!id_estado){
            setMunicipios([]);
        }
        const municipios = estados.filter(estado => estado.id_estado === +id_estado)[0].municipios;
        setMunicipios(municipios);
    },[estados])

    useEffect(() => {
        if(editCompany.id > 0){
            reset({
                direccion: editCompany.direccion,
                id_estado: editCompany.id_estado,
                razon_social: editCompany.razon_social,
                rif: editCompany.rif,
                id_municipio: editCompany.id_municipio,
                fecha_impositiva: editCompany.fecha_impositiva,
                contribuyente_especial: editCompany.contribuyente_especial
            })

            getExtraInfoCompanyRequest(editCompany.id);

            const id_estado = {
                currentTarget : {
                    value: editCompany.id_estado.toString()
                }
            } as ChangeEvent<HTMLSelectElement>

            handleStateChange(id_estado);
        }
    },[editCompany, reset, handleStateChange])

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
            
            data.id_municipio = Number(data.id_municipio);
            data.id_estado = Number(data.id_estado);
            data.rrll = representantesLegal;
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
            customToggleDrawer()
            
        } catch (error: unknown) {
            displayToastErrorMessages(error as AxiosError<IErrorAxios>);
        }
    }

    const customToggleDrawer = () => {
        dispatch({
            type: CompaniesActions.STORE_COMPANY,
        })
    }

    const cancelToggleDrawer = () => {
        dispatch({
            type: CompaniesActions.TOGGLE_DRAWER,
        })
    }

    const handleSetRRLL = (rrll: IRepresentantesLegal) => {
        rrll.rif = rrll.rif.trim();
        rrll.nombre = rrll.nombre.trim();
        const existRrll = representantesLegal.find(rrllExist => rrllExist.rif === rrll.rif)
        if(!existRrll){
            setRepresentantesLegal(prevState => [...prevState,rrll]);
            return
        } 

        displayToastErrorMessages(`Ya existe un representante para el rif ${rrll.rif}`);
        
    }

    const handleRemoveRRLL = (rrll: IRepresentantesLegal) => {
        const newRRLLArray = representantesLegal.filter(rrllTable => rrllTable.rif !== rrll.rif);
        setRepresentantesLegal(newRRLLArray);
    }

    const handleSetPeriodFiscal = (newPeriod: ICompanyPeriod, isUpdate = false, index = 0) => {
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
    }

    const handleRemovePeriodFiscal = (period: ICompanyPeriod) => {
        const newPeriodFiscalArray = periodFiscal.filter(periodFiscal => periodFiscal.period !== period.period);
        setPeriodFiscal(newPeriodFiscalArray);
    }

    const handleTabActiveKey = (tabActive : string | null) => {
        if(!tabActive) return
        setActiveKey(tabActive);
    }
    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <CustomTabs
                defaultActiveKey='info'
                id="fill-tab-companies"
                className="mb-3"
                fill
                activeKey={activeKey}
                onSelect={(k) => handleTabActiveKey(k)}
            >
                <Tab eventKey="info" title="Datos Empresa">
                    <FormCompanyInfo 
                        errors={errors}
                        estados={estados}
                        handleStateChange={handleStateChange}
                        municipiosSelect={municipiosSelect}
                        register={register}
                    />
                </Tab>
                <Tab eventKey="rrll" title="Representantes Legales">
                    <FormCompanyRRLL 
                        representantesLegales={representantesLegal}
                        setRepresentanteLegal={handleSetRRLL}
                        removeRRLLHandler={handleRemoveRRLL}
                    />
                </Tab>
                <Tab eventKey="periodo_fiscal" title="Periodos Fiscales">
                    <FormCompanyPeriodFiscal 
                        periodFiscal={periodFiscal}
                        removePeriodFiscalHandler={handleRemovePeriodFiscal}
                        setPeriodFiscalHandler={handleSetPeriodFiscal}
                    />  
                </Tab>
            </CustomTabs>

            <Row className='justify-content-center mt-4'>
                <Col xs={10} lg={6}>
                    <CustomButton 
                        color='main'
                        text='Guardar Empresa'
                        type='submit'
                        block
                        isDisabled={!isValid || isSubmitting}
                        isLoading={isValid && isSubmitting}
                    />
                </Col>
                <Col xs={10} lg={6} className='mt-2 mt-lg-0'>
                    <CustomButton 
                        color='secondary'
                        text='Cancelar'
                        type='button'
                        block
                        onClick={cancelToggleDrawer}
                    />
                </Col>
            </Row>
        </form>
    )
}

export default FormCompanies