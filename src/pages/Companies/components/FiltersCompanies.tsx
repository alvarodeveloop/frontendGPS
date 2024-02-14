import CustomButton from '@main/components/Buttons/Button'
import React, { ChangeEvent, useCallback, useEffect, useState } from 'react';
import { Col, Row, Form } from 'react-bootstrap'
import { IFilterCompaniesParams, IFilterCompaniesValues } from '../types/Companies.dto';
import { SubmitHandler, useForm } from 'react-hook-form';
import { IMunicipioResult } from '@main/common/estados.dto';
import { Search } from 'react-bootstrap-icons';
import { CompaniesActions } from '../reducer/company.actions';

const FiltersCompanies : React.FC<IFilterCompaniesParams> = ({
    estados,
    dispatch
}) => {

    const [municipios, setMunicipios] = useState<IMunicipioResult[]>([]);
    const [showClearButton, setShowClearButton] = useState<boolean>(false);

    const {register,handleSubmit, formState: { isSubmitting }, watch, reset} = useForm<IFilterCompaniesValues>({
        mode:'onBlur'
    })

    const watch_estado_filter = watch('id_estado_filter');
    const watch_municipio_filter = watch('id_municipio_filter');
    const watch_razon_filter = watch('razon_social_filter');
    const watch_rif_filter = watch('rif_filter');
    

    const displayClearFilterButton = useCallback(() => {
        if(watch_estado_filter || watch_municipio_filter || watch_razon_filter || watch_rif_filter){
            
            if(!showClearButton){
                setShowClearButton(true);
            }
        }else if(showClearButton){
            setShowClearButton(false);
        }
    },[watch_estado_filter,watch_municipio_filter,watch_razon_filter,watch_rif_filter,showClearButton]);

    useEffect(() => {
        displayClearFilterButton();
    },[displayClearFilterButton,watch_estado_filter,watch_municipio_filter,watch_razon_filter,watch_rif_filter]);

    

    const filterCompanies: SubmitHandler<IFilterCompaniesValues> = async data => {
        dispatch({
            type: CompaniesActions.FILTER_COMPANIES,
            payload:{
                companyFilters: {
                    id_estado: data.id_estado_filter,
                    id_municipio: data.id_municipio_filter,
                    razon_social: data.razon_social_filter,
                    rif: data.rif_filter,
                    shouldFetchAll: false
                }
            }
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

    const clearFilters = () => {
        reset();
        dispatch({
            type: CompaniesActions.CLEAR_FILTERS
        })
    }

    return (
        <form onSubmit={handleSubmit(filterCompanies)}>
            <Row className='align-items-center'>
                <Col xs={12} md={3}>
                    <Form.Label htmlFor="razon_social_filter">Razon social</Form.Label>
                    <Form.Control
                        type="text"
                        id="razon_social_filter"
                        {...register("razon_social_filter")}
                    />
                </Col>
                <Col xs={12} md={3} className='mt-3 mt-md-0'>
                    <Form.Label htmlFor="rif_filter">Rif</Form.Label>
                    <Form.Control
                        type="text"
                        id="rif_filter"
                        {...register("rif_filter")}
                    />
                </Col>
                <Col xs={12} md={3} className='mt-3 mt-md-0'>
                    <Form.Label>Estados</Form.Label>
                    <Form.Select 
                        aria-label="Estados"
                        {...register("id_estado_filter")}
                        onChange={handleStateChange}
                    >
                        <option value=''></option>
                        {estados.map(estado => (
                            <option key={`${estado.id_estado}-option_estado_filtro`} value={estado.id_estado}>{estado.estado}</option>
                        ))}
                    </Form.Select>
                </Col>
                <Col xs={12} md={3} className='mt-3 mt-md-0'>
                    <Form.Label>Municipios</Form.Label>
                    <Form.Select aria-label="Municipios" {...register("id_municipio_filter")}>
                        <option value=''></option>
                        {municipios.map((municipio) => (
                            <option key={`${municipio.id_municipio}-municipio_filter`} value={municipio.id_municipio}>{municipio.municipio}</option>
                        ))}
                    </Form.Select>
                </Col>
            </Row>
            <Row className='justify-content-center mt-4'>
                <Col xs={12} md={6} lg={4} >
                    <CustomButton 
                        type='submit'
                        text={<span>Filtrar <Search className='ml-3' /></span>}
                        color='secondary'
                        className='d-none d-md-block'
                        block
                        isDisabled={isSubmitting}
                        isLoading={isSubmitting}
                    />
                    <CustomButton 
                        type='submit'
                        text={<span>Filtrar <Search className='ml-3' /></span>}
                        color='main'
                        className='d-block d-md-none'
                        block
                        isDisabled={isSubmitting}
                        isLoading={isSubmitting}
                    />
                </Col>
                {showClearButton && (
                    <Col xs={12} md={6} lg={4} className='mt-3 mt-md-0'>
                        <CustomButton 
                            type='button'
                            text={'Limpiar filtros'}
                            color='secondary'
                            block
                            onClick={clearFilters}
                            isDisabled={isSubmitting}
                            isLoading={isSubmitting}
                        />
                    </Col>
                )}
            </Row>
        </form>
    )
}

export default FiltersCompanies