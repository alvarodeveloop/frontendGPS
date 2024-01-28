import React, { useMemo } from 'react'
import 'react-modern-drawer/dist/index.css'
import CustomDrawer from '@main/components/Drawer/CustomDrawer'
import { SubmitHandler, useForm } from 'react-hook-form'
import { IDrawerPurchaseFilterBook, IDrawerPurchaseFilterFormBook } from './types/DrawerPurchaseFilterBook.dto'
import { Col, Row } from 'react-bootstrap'
import Input from '@main/components/Input/Input'
import { getCurrentDate, getValueDateToForms } from '@main/utils/time'
import CustomButton from '@main/components/Buttons/Button'
import { commonTypeTransactions } from '@main/utils/commonTypeTransactionsContaduria'
import SelectInput from '@main/components/SelectInput/SelectInput'
import { BUY_BOOK_ACTIONS } from '@main/pages/BuySellBook/reducer/buyBook.actions'

const DrawerPurchaseFilterBook: React.FC<IDrawerPurchaseFilterBook> = ({
    state,
    toggleDrawer,
    dispatchPurchase
}) => {

    const currentDate = useMemo(() => {
        return getCurrentDate();
    },[]);

    const {register,handleSubmit, formState: { errors, isValid, isSubmitting }, reset} = useForm<IDrawerPurchaseFilterFormBook>({
        mode: 'onBlur',
        defaultValues: {
            fromDate: state.customFilters.fromDate,
            nroControl: state.customFilters.nroControl,
            nroInvoice: state.customFilters.nroInvoice,
            toDate: state.customFilters.toDate,
            type_transaction: state.customFilters.type_transaction
        }
    })

    const onSubmitHandler : SubmitHandler<IDrawerPurchaseFilterFormBook> = async data => {
        dispatchPurchase({
            type: BUY_BOOK_ACTIONS.APPLY_FILTER_PURCHASE,
            payload: {
                customFilters: {
                    ...state.customFilters,
                    fromDate: data.fromDate,
                    nroControl: data.nroControl,
                    nroInvoice: data.nroInvoice,
                    toDate: data.toDate,
                    type_transaction: data.type_transaction
                }
            }
        })
    }

    const customToggleDrawer = () => {
        reset()
        dispatchPurchase({
            type: BUY_BOOK_ACTIONS.CLEAR_DRAWER_FILTER_PURCHASE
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

export default DrawerPurchaseFilterBook