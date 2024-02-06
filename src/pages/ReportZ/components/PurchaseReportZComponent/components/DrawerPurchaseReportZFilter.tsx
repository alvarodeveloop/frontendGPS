import React, { useMemo } from 'react'
import 'react-modern-drawer/dist/index.css'
import CustomDrawer from '@main/components/Drawer/CustomDrawer'
import { SubmitHandler, useForm } from 'react-hook-form'
import { Col, Row } from 'react-bootstrap'
import Input from '@main/components/Input/Input'
import { getCurrentDate, getValueDateToForms } from '@main/utils/time'
import CustomButton from '@main/components/Buttons/Button'
import { commonTypeTransactions } from '@main/utils/commonTypeTransactionsContaduria'
import SelectInput from '@main/components/SelectInput/SelectInput'
import { IDrawerPurchaseReportZFilter, IDrawerPurchaseReportZFilterForm } from '../types/PurchaseReportZComponent.dto'
import { PURCHASE_REPORT_Z_ACTIONS } from '@main/pages/ReportZ/reducers/purchaseReportZ.actions'

const DrawerPurchaseReportZFilter: React.FC<IDrawerPurchaseReportZFilter> = ({
    state,
    toggleDrawer,
    dispatchPurchase
}) => {

    const currentDate = useMemo(() => {
        return getCurrentDate();
    },[]);

    const {register,handleSubmit, formState: { errors, isValid, isSubmitting }, reset} = useForm<IDrawerPurchaseReportZFilterForm>({
        mode: 'onBlur',
        defaultValues: {
            fromDate: state.customFilters.fromDate,
            nroControl: state.customFilters.nroControl,
            nroInvoice: state.customFilters.nroInvoice,
            toDate: state.customFilters.toDate,
            type_transaction: state.customFilters.type_transaction,
            razon_social: state.customFilters.razon_social,
            nro_rif: state.customFilters.nro_rif
        }
    })

    const onSubmitHandler : SubmitHandler<IDrawerPurchaseReportZFilterForm> = async data => {
        dispatchPurchase({
            type: PURCHASE_REPORT_Z_ACTIONS.APPLY_FILTER_PURCHASE,
            payload: {
                customFilters: {
                    ...state.customFilters,
                    fromDate: data.fromDate,
                    nroControl: data.nroControl,
                    nroInvoice: data.nroInvoice,
                    toDate: data.toDate,
                    type_transaction: data.type_transaction,
                    razon_social: data.razon_social,
                    nro_rif: data.nro_rif
                }
            }
        })
    }

    const customToggleDrawer = () => {
        reset()
        dispatchPurchase({
            type: PURCHASE_REPORT_Z_ACTIONS.CLEAR_DRAWER_FILTER_PURCHASE
        })
    }

    return (
        <CustomDrawer
        isOpen={state.isOpenDrawerFilterPurchase}
        title='Filtro de Compras'
        toggleDrawer={toggleDrawer}
        >
            <form onSubmit={handleSubmit(onSubmitHandler)}>
                <Row className=''>
                    <Col xs={12} md={6} lg={6}>
                        <Input 
                            errors={errors}
                            label='Fecha desde'
                            name='fromDate'
                            register={register}
                            type='date'
                            max={getValueDateToForms(currentDate)}
                        />
                    </Col>
                    <Col xs={12} md={6} lg={6}>
                        <Input 
                            errors={errors}
                            label='Fecha hasta'
                            name='toDate'
                            register={register}
                            type='date'
                            max={getValueDateToForms(currentDate)}
                        />
                    </Col>
                </Row>
                <Row className=''>
                    <Col xs={12} md={6} lg={6}>
                        <Input 
                            errors={errors}
                            label='Nro Control'
                            name='nroControl'
                            register={register}
                            type='string'
                            minLength={3}
                        />
                    </Col>
                    <Col xs={12} md={6} lg={6}>
                        <Input 
                            errors={errors}
                            label='Nro de Factura'
                            name='nroInvoice'
                            register={register}
                            type='string'
                            minLength={3}
                        />
                    </Col>
                </Row>
                <Row>
                    <Col xs={12} md={6} lg={6}>
                        <SelectInput 
                            errors={errors}
                            register={register}
                            label='Tipo Transacción'
                            name='type_transaction'
                            options={commonTypeTransactions.map(type => ({
                                title: type,
                                value: type
                            }))}
                        />
                    </Col>
                    <Col xs={12} md={6} lg={6}>
                        <Input 
                            errors={errors}
                            register={register}
                            label='Razon social'
                            name='razon_social'
                            type='text'
                            minLength={3}
                        />
                    </Col>
                </Row>
                <Row>
                    <Col xs={12} md={6} lg={6}>
                        <Input 
                            errors={errors}
                            register={register}
                            label='Nro Rif'
                            name='nro_rif'
                            type='text'
                            minLength={3}
                        />
                    </Col>
                </Row>
                <Row>
                    <Col xs={10} lg={6}>
                        <CustomButton 
                            color='main'
                            text='Aplicar Filtros'
                            type='submit'
                            block
                            isDisabled={!isValid || isSubmitting}
                            isLoading={isValid && isSubmitting}
                        />
                    </Col>
                    <Col xs={10} lg={6} className='mt-2 mt-lg-0'>
                        <CustomButton 
                            color='secondary'
                            text='Borrar filtros'
                            type='button'
                            block
                            onClick={customToggleDrawer}
                        />
                    </Col>
                </Row>
            </form>
        </CustomDrawer>
    )
}

export default DrawerPurchaseReportZFilter