import React, { ChangeEvent, useCallback, useEffect, useMemo } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { Col, Row } from 'react-bootstrap'
import Input from '@main/components/Input/Input'
import { getCurrentDate, getValueDateToForms } from '@main/utils/time'
import SelectInput from '@main/components/SelectInput/SelectInput'
import { commonTypeTransactions } from '@main/utils/commonTypeTransactionsContaduria'
import CustomButton from '@main/components/Buttons/Button'
import { formatNumbersWithDecimas } from '@main/utils/numbers'
import { displayToastErrorMessages, displayToastSuccessMessages } from '@main/utils/generalConfigsToast'
import reportZRoutes from '@main/api/routes/reportZ.routes'
import { PURCHASE_REPORT_Z_ACTIONS } from '@main/pages/ReportZ/reducers/purchaseReportZ.actions'
import { AxiosError } from 'axios'
import { IErrorAxios } from '@main/common/errorAxios.dto'
import { IFormSaleReportZ, ISaleReportZFormComponet } from '../types/SaleReportZComponent.dto'

const SaleReportZFormComponent: React.FC<ISaleReportZFormComponet> = ({
    toggleDrawer,
    isOpenDrawer,
    dispatchSale,
    editSale
}) => {

    const currentDate = useMemo(() => {
        return getCurrentDate();
    },[]);

    const {register,handleSubmit, formState: { errors, isValid, isSubmitting }, reset, setValue, getValues} = useForm<IFormSaleReportZ>({
        mode: 'onBlur',
        defaultValues: {
            invoice_date: getValueDateToForms(currentDate),
            type_transaction: commonTypeTransactions[0],
            alicuota: 16,
        }
    })

    useEffect(() => {
        if(!isOpenDrawer){
            reset()
        }else{
            if(editSale.id && editSale.id > 0){
                setValue('alicuota',editSale.alicuota);
                setValue('base',editSale.base);
                setValue('invoice_date',getValueDateToForms(editSale.invoice_date));
                setValue('nro_control_purchase',editSale.nro_control_purchase);
                setValue('invoice_nro_purchase',editSale.invoice_nro_purchase);
                setValue('nro_rif',editSale.nro_rif);
                setValue('excempt_amount',editSale.excempt_amount);
                setValue('razon_social',editSale.razon_social);
                setValue('tax_iva',editSale.tax_iva);
                setValue('total',editSale.total);
                setValue('type_transaction',editSale.type_transaction);
            }
        }
    },[isOpenDrawer,reset,editSale,setValue])

    const onSubmit : SubmitHandler<IFormSaleReportZ> = async data => {
        try {
            data.alicuota = data.alicuota ?? 16
            data.base = Number(data.base)
            data.excempt_amount = Number(data.excempt_amount ?? 0);
            data.tax_iva = Number(data.tax_iva);
            data.total = Number(data.total);
            data.invoice_nro_purchase = Number(data.invoice_nro_purchase);
            const isUpdate = !!(editSale.id && editSale.id > 0); 
            if(isUpdate){
                await reportZRoutes.updateSale(Number(editSale.id),data);
            }else{
                await reportZRoutes.storeSale(data);
            }

            displayToastSuccessMessages('Compra guardada con éxito');
            dispatchSale({
                type: PURCHASE_REPORT_Z_ACTIONS.FETCH_PURCHASES,
            });
        } catch (error) {
            displayToastErrorMessages(error as AxiosError<IErrorAxios>)
        }
    }

    const changeBaseHandler = (event:  ChangeEvent<HTMLInputElement>) => {
        const { value } = event.target;
        const valueFormat = value ?? 0
        calculateTotalWithIva(+valueFormat);
    }

    const calculateTotalWithIva = useCallback((value: number) => {
        const totalIva = formatNumbersWithDecimas(+value * 16 /100);
        let totalSaleWithoutIva = getValues('excempt_amount');
        totalSaleWithoutIva = totalSaleWithoutIva ?? 0;
        const totalWithIva = formatNumbersWithDecimas(+value + totalIva + totalSaleWithoutIva);

        setValue('tax_iva',totalIva);
        setValue('total',totalWithIva);
    },[setValue, getValues])

    const setTotalIvaBySaleWithoutCredit = useCallback((event: ChangeEvent<HTMLInputElement>) =>{
        const value =  event.target.value ?? 0;
        if(value){
            const totalBase = getValues('base');
            const totalBaseFormat = totalBase ?? 0;
            const totalIva = formatNumbersWithDecimas(totalBaseFormat * 16 / 100);
            const totalWithIva = formatNumbersWithDecimas(Number(totalBaseFormat) + Number(totalIva) + Number(value));
            setValue('total',totalWithIva)
        }else{
            calculateTotalWithIva(getValues('base'));
        }
    },[calculateTotalWithIva,getValues,setValue])

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <Row className=''>
                <Col xs={12} md={6} lg={6}>
                    <Input 
                        errors={errors}
                        label='Fecha Factura'
                        name='invoice_date'
                        required
                        register={register}
                        type='date'
                        max={getValueDateToForms(currentDate)}
                    />
                </Col>
                <Col xs={12} md={6} lg={6}>
                    <Input 
                        errors={errors}
                        label='Rif'
                        name='nro_rif'
                        maxLength={20}
                        required
                        register={register}
                        type='text'
                    />
                </Col>
            </Row>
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
                        label='Nro Factura'
                        name='invoice_nro_purchase'
                        maxLength={8}
                        required
                        register={register}
                        type='number'
                    />
                </Col>
            </Row>
            <Row className=''>
                <Col xs={12} md={6} lg={6}>
                    <Input 
                        errors={errors}
                        label='Nro Control'
                        name='nro_control_purchase'
                        required
                        register={register}
                        type='text'
                        maxLength={11}
                    />
                </Col>
                <Col xs={12} md={6} lg={6}>
                    <SelectInput 
                        errors={errors}
                        register={register}
                        label='Tipo Transacción'
                        name='type_transaction'
                        required
                        options={commonTypeTransactions.map(type => ({
                            title: type,
                            value: type
                        }))}
                    />
                </Col>
            </Row>
            <Row className=''>
                <Col xs={12} md={6} lg={6}>
                    <Input 
                        errors={errors}
                        label='Base'
                        name='base'
                        required
                        register={register}
                        type='number'
                        min={0}
                        step='0.01'
                        onChange={changeBaseHandler}
                    />
                </Col>
                <Col xs={12} md={6} lg={6}>
                    <Input 
                        errors={errors}
                        label='Compras sin derecho a Crédito'
                        name='excempt_amount'
                        step='0.01'
                        register={register}
                        type='number'
                        min={0}
                        onChange={setTotalIvaBySaleWithoutCredit}
                    />
                </Col>
            </Row>
            <Row className=''>
                <Col xs={12} md={6} lg={6}>
                    <Input 
                        errors={errors}
                        label='Alicuota'
                        name='alicuota'
                        required
                        register={register}
                        type='number'
                        readonly
                    />
                </Col>
                <Col xs={12} md={6} lg={6}>
                    <Input 
                        errors={errors}
                        label='Impuesto Iva'
                        name='tax_iva'
                        required
                        register={register}
                        type='number'
                        readonly
                    />
                </Col>
            </Row>
            <Row className=''>
                <Col xs={12} md={6} lg={6}>
                    <Input 
                        errors={errors}
                        label='Total con Iva'
                        name='total'
                        required
                        register={register}
                        type='number'
                        readonly
                    />
                </Col>
            </Row>
            <Row className='justify-content-center mt-4'>
            <Col xs={10} lg={6}>
                <CustomButton 
                    color='main'
                    text='Guardar Compra'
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
                    onClick={toggleDrawer}
                />
            </Col>
        </Row>
        </form> 
    )
}

export default SaleReportZFormComponent