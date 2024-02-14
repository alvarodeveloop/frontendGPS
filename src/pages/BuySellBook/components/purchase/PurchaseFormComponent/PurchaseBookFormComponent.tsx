import React, { ChangeEvent, useCallback, useEffect, useMemo } from 'react'
import { IFormPurchaseBook, IPurchaseBookFormComponet } from './types/PurchaseBookFormComponent.dto'
import { SubmitHandler, useForm } from 'react-hook-form'
import { Col, Row } from 'react-bootstrap'
import Input from '@main/components/Input/Input'
import { getCurrentDate, getValueDateToForms } from '@main/utils/time'
import SelectInput from '@main/components/SelectInput/SelectInput'
import { commonTypeTransactions } from '@main/utils/commonTypeTransactionsContaduria'
import CustomButton from '@main/components/Buttons/Button'
import { formatNumbersWithDecimas } from '@main/utils/numbers'
import buySellBookRoutes from '@main/api/routes/buySellBook.routes'
import { displayToastErrorMessages, displayToastSuccessMessages } from '@main/utils/generalConfigsToast'
import { BUY_BOOK_ACTIONS } from '@main/pages/BuySellBook/reducer/buyBook.actions'
import { AxiosError } from 'axios'
import { IErrorAxios } from '@main/common/errorAxios.dto'

const PurchaseBookFormComponent: React.FC<IPurchaseBookFormComponet> = ({
    toggleDrawer,
    isOpenDrawer,
    dispatchPurchase,
    editPurchase
}) => {

    const currentDate = useMemo(() => {
        return getCurrentDate();
    },[]);

    const {register,handleSubmit, formState: { errors, isValid, isSubmitting }, reset, setValue, getValues, setFocus} = useForm<IFormPurchaseBook>({
        mode: 'onBlur',
        defaultValues: {
            invoice_date: getValueDateToForms(currentDate),
            type_transaction: commonTypeTransactions[0],
            alicuota: 16,
            purchases_without_credits_right: 0
        }
    })

    const setDataEdit = useCallback((dataToEdit : IFormPurchaseBook) =>{
        if(dataToEdit.id && dataToEdit.id > 0){
                setValue('alicuota',dataToEdit.alicuota);
                setValue('base',dataToEdit.base);
                setValue('invoice_date',getValueDateToForms(dataToEdit.invoice_date));
                setValue('nro_control',dataToEdit.nro_control);
                setValue('nro_invoice_purchase',dataToEdit.nro_invoice_purchase);
                setValue('nro_rif',dataToEdit.nro_rif);
                setValue('purchases_without_credits_right',dataToEdit.purchases_without_credits_right);
                setValue('razon_social',dataToEdit.razon_social);
                setValue('tax_iva',dataToEdit.tax_iva);
                setValue('total_purchases_with_iva',dataToEdit.total_purchases_with_iva);
                setValue('type_transaction',dataToEdit.type_transaction);
            }
    },[setValue])
    

    useEffect(() => {
        if(!isOpenDrawer){
            reset()
        }else{
            setDataEdit(editPurchase)
            setTimeout(() => {
                setFocus('nro_rif')
            },200)
        }
    },[isOpenDrawer,reset,editPurchase,setValue, setDataEdit, setFocus])

    const onSubmit : SubmitHandler<IFormPurchaseBook> = async data => {
        try {
            data.alicuota = data.alicuota ?? 16
            data.base = Number(data.base)
            data.purchases_without_credits_right = Number(data.purchases_without_credits_right ?? 0);
            data.tax_iva = Number(data.tax_iva);
            data.total_purchases_with_iva = Number(data.total_purchases_with_iva);
            const isUpdate = !!(editPurchase.id && editPurchase.id > 0); 
            if(isUpdate){
                await buySellBookRoutes.updatePurchase(Number(editPurchase.id),data);
            }else{
                await buySellBookRoutes.storePurchase(data);
            }

            displayToastSuccessMessages('Compra guardada con éxito');
            dispatchPurchase({
                type: BUY_BOOK_ACTIONS.FETCH_PURCHASES,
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
        let totalPurchaseWithoutIva = getValues('purchases_without_credits_right');
        totalPurchaseWithoutIva = totalPurchaseWithoutIva ? Number(totalPurchaseWithoutIva) : 0;
        const totalWithIva = formatNumbersWithDecimas(+value + totalIva + totalPurchaseWithoutIva);

        setValue('tax_iva',totalIva);
        setValue('total_purchases_with_iva',totalWithIva);
    },[setValue, getValues])

    const setTotalIvaByPurchaseWithoutCredit = useCallback((event: ChangeEvent<HTMLInputElement>) =>{
        const value =  event.target.value ?? 0;
        if(value){
            const totalBase = getValues('base');
            const totalBaseFormat = totalBase ?? 0;
            const totalIva = formatNumbersWithDecimas(totalBaseFormat * 16 / 100);
            const totalWithIva = formatNumbersWithDecimas(Number(totalBaseFormat) + Number(totalIva) + Number(value));
            setValue('total_purchases_with_iva',totalWithIva)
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
                        name='nro_invoice_purchase'
                        maxLength={8}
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
                        label='Nro Control'
                        name='nro_control'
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
                        name='purchases_without_credits_right'
                        step='0.01'
                        register={register}
                        type='number'
                        min={0}
                        required
                        onChange={setTotalIvaByPurchaseWithoutCredit}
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
                        name='total_purchases_with_iva'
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

export default PurchaseBookFormComponent