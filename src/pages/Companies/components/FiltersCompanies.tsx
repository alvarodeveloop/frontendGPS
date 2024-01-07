import CustomButton from '@main/components/Buttons/Button'
import React, { ChangeEvent, useState } from 'react';
import { Col, Row, Form } from 'react-bootstrap'
import { IFilterCompaniesParams, IFilterCompaniesValues } from '../types/Companies.dto';
import { SubmitHandler, useForm } from 'react-hook-form';
import { displayToastErrorMessages } from '@main/utils/generalConfigsToast';
import { IMunicipioResult } from '@main/common/estados.dto';
import { Search } from 'react-bootstrap-icons';

const FiltersCompanies : React.FC<IFilterCompaniesParams> = ({
    estados
}) => {

    const [municipios, setMunicipios] = useState<IMunicipioResult[]>([]);

    const {register,handleSubmit, formState: { isSubmitting } } = useForm<IFilterCompaniesValues>({
        mode:'onBlur'
    })

    const filterCompanies: SubmitHandler<IFilterCompaniesValues> = async data => {
        if(!data.id_estado_filter && !data.id_municipio_filter && !data.razon_social_filter && !data.rif_filter){
            displayToastErrorMessages('Debe seleccionar al menos un filtro');
            return;
        }

        console.log(data);
        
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
        <>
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
                    <Col xs={12} md={3}>
                        <Form.Label htmlFor="rif_filter">Rif</Form.Label>
                        <Form.Control
                            type="text"
                            id="rif_filter"
                            {...register("rif_filter")}
                        />
                    </Col>
                    <Col xs={12} md={3}>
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
                    <Col xs={12} md={3}>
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
                    <Col xs={12} md={4}>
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
                </Row>
            </form>
        </>
    )
}

export default FiltersCompanies