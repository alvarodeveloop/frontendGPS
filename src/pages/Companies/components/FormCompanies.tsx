/* eslint-disable no-debugger */
import { SubmitHandler, useForm } from 'react-hook-form'
import { ICompaniesForm, ICompaniesFormComponent } from '../types/Companies.dto'
import { displayToastErrorMessages, displayToastSuccessMessages } from '@main/utils/generalConfigsToast'
import { AxiosError } from 'axios'
import { IErrorAxios } from '@main/common/errorAxios.dto'
import { Col, Row } from 'react-bootstrap'
import Input from '@main/components/Input/Input'
import SelectInput from '@main/components/SelectInput/SelectInput'
import CustomButton from '@main/components/Buttons/Button'
import { ChangeEvent, useMemo, useState } from 'react'
import { IMunicipioResult } from '@main/common/estados.dto'
import companiesRoutes from '@main/api/routes/companies.routes'
import { CompaniesActions } from '../reducer/company.actions'

const FormCompanies: React.FC<ICompaniesFormComponent> = ({
    estados,
    dispatch
}) => {

    const [municipios,setMunicipios] = useState<IMunicipioResult[]>([]);

    const municipiosSelect = useMemo(() => {
        return municipios.map(municipio => ({
            title: municipio.municipio,
            value: municipio.id_municipio
        }))
    },[municipios])

    const {register,handleSubmit, formState: { errors, isValid, isSubmitting }, reset} = useForm<ICompaniesForm>({
        mode:'onBlur',
    })

    const onSubmit : SubmitHandler<ICompaniesForm> = async data => {
        try {
            
            data.id_municipio = Number(data.id_municipio);
            data.id_estado = Number(data.id_estado);
            await companiesRoutes.storeCompany(data);

            displayToastSuccessMessages('La empresa ha sido registrada con exito')
            customToggleDrawer()
            
        } catch (error: unknown) {
            displayToastErrorMessages(error as AxiosError<IErrorAxios>);
        }
    }

    const customToggleDrawer = () => {
        reset();
        dispatch({
            type: CompaniesActions.STORE_COMPANY,
        })
    }

    const handleStateChange = (event: ChangeEvent<HTMLSelectElement>) => {
        const id_estado = event.currentTarget.value;
        if(!id_estado){
            setMunicipios([]);
        }
        const municipios = estados.filter(estado => estado.id_estado === +id_estado)[0].municipios;
        setMunicipios(municipios);
    }


    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <Row className=''>
                <Col xs={12} md={6} lg={6}>
                    <Input 
                        errors={errors}
                        label='Razon Social'
                        name='razon_social'
                        required
                        register={register}
                        type='text'
                    />
                </Col>
                <Col xs={12} md={6} lg={6}>
                    <Input 
                        errors={errors}
                        label='Rif'
                        name='rif'
                        required
                        register={register}
                        type='text'
                    />
                </Col>
            </Row>
            <Row className=''>
                <Col xs={12} md={12}>
                    <Input 
                        errors={errors}
                        label='Direccion'
                        name='direccion'
                        required
                        register={register}
                        type='text'
                    />
                </Col>
            </Row>
            <Row>
                <Col xs={12} md={6} lg={6}>
                    <SelectInput 
                        errors={errors}
                        label='Estado'
                        name='id_estado'
                        required
                        options={
                            estados.map(estado => ({
                                title: estado.estado,
                                value: estado.id_estado
                            }))
                        }
                        register={register}
                        onChange={handleStateChange}
                    />
                </Col>
                <Col xs={12} md={6}  lg={6}>
                    <SelectInput 
                        errors={errors}
                        label='Municipio'
                        name='id_municipio'
                        required
                        options={municipiosSelect ?? []}
                        register={register}
                    />
                </Col>
            </Row>
            <Row className='justify-content-center mt-3'>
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
                        onClick={customToggleDrawer}
                    />
                </Col>
            </Row>
        </form>
    )
}

export default FormCompanies