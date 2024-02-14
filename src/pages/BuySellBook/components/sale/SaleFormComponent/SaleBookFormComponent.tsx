import React, { ChangeEvent, useCallback, useEffect, useMemo, useState } from 'react'
import { IFormSaleBook, ISaleBookFormComponet } from './types/SaleBookFormComponent.dto'
import { SubmitHandler, useForm } from 'react-hook-form'
import { Col, Row, Tab } from 'react-bootstrap'
import Input from '@main/components/Input/Input'
import { getCurrentDate, getValueDateToForms } from '@main/utils/time'
import SelectInput from '@main/components/SelectInput/SelectInput'
import { commonTypeTransactions } from '@main/utils/commonTypeTransactionsContaduria'
import CustomButton from '@main/components/Buttons/Button'
import { formatNumbersWithDecimas } from '@main/utils/numbers'
import buySellBookRoutes from '@main/api/routes/buySellBook.routes'
import { displayToastErrorMessages, displayToastSuccessMessages } from '@main/utils/generalConfigsToast'
import { SELL_BOOK_ACTIONS } from '@main/pages/BuySellBook/reducer/sellBook.actions'
import CustomTabs from '@main/components/Tabs/CustomTabs'
import { AxiosError } from 'axios'
import { IErrorAxios } from '@main/common/errorAxios.dto'

const SaleBookFormComponent: React.FC<ISaleBookFormComponet> = ({
    toggleDrawer,
    isOpenDrawer,
    dispatchSale,
    editSale
}) => {

    const [activeKey, setActiveKey] = useState<string>('montos_venta');

    const currentDate = useMemo(() => {
        return getCurrentDate();
    },[]);

    const {register,handleSubmit, formState: { errors, isValid, isSubmitting }, reset, setValue, getValues, setFocus} = useForm<IFormSaleBook>({
        mode: 'onBlur',
        defaultValues: {
            invoice_date: getValueDateToForms(currentDate),
            type_transaction: commonTypeTransactions[0],
            alicuota: 16,
        }
    })

    const setDataEdit = useCallback((dataToEdit : IFormSaleBook) =>{
        if(dataToEdit.id && dataToEdit.id > 0){
            setValue('alicuota',dataToEdit.alicuota);
            setValue('base',dataToEdit.base);
            setValue('invoice_date',getValueDateToForms(dataToEdit.invoice_date));
            setValue('nro_control',dataToEdit.nro_control);
            setValue('nro_rif',dataToEdit.nro_rif);
            setValue('exempt_sales',dataToEdit.exempt_sales);
            setValue('razon_social',dataToEdit.razon_social);
            setValue('tax_iva',dataToEdit.tax_iva);
            setValue('total_sales_with_iva',dataToEdit.total_sales_with_iva);
            setValue('islr_retained_buyer',dataToEdit.islr_retained_buyer);
            setValue('iva_retained_buyer',dataToEdit.iva_retained_buyer);
            setValue('type_transaction',dataToEdit.type_transaction);
        }
    },[setValue])

    useEffect(() => {
        if(!isOpenDrawer){
            reset()
            setActiveKey('montos_venta');
        }else{
            setDataEdit(editSale)
            setTimeout(() => {
                setFocus('nro_rif')
            },200)
        }
    },[isOpenDrawer,reset,editSale,setValue, setDataEdit,setFocus])

    const onSubmit : SubmitHandler<IFormSaleBook> = async data => {
        try {
            data.alicuota = data.alicuota ?? 16
            data.base = Number(data.base)
            data.exempt_sales = Number(data.exempt_sales ?? 0);
            data.tax_iva = Number(data.tax_iva);
            data.total_sales_with_iva = Number(data.total_sales_with_iva);
            data.islr_retained_buyer = Number(data.islr_retained_buyer);
            data.iva_retained_buyer = Number(data.iva_retained_buyer);
            const isUpdate = !!(editSale.id && editSale.id > 0); 
            let wordOperation = 'guardada';
            if(isUpdate){
                wordOperation = 'modificada';
                await buySellBookRoutes.updateSales(Number(editSale.id),data);
            }else{
                await buySellBookRoutes.storeSales(data);
            }

            displayToastSuccessMessages(`Venta ${wordOperation} con éxito`);
            dispatchSale({
                type: SELL_BOOK_ACTIONS.FETCH_SALES,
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
        let excemptSales = getValues('exempt_sales');
        excemptSales = excemptSales ? Number(excemptSales) : 0;
        const totalWithIva = formatNumbersWithDecimas(+value + totalIva + excemptSales);

        setValue('tax_iva',totalIva);
        setValue('total_sales_with_iva',totalWithIva);
    },[setValue, getValues])

    const setTotalIvaByPurchaseWithoutCredit = useCallback((event: ChangeEvent<HTMLInputElement>) =>{
        const value =  event.target.value ?? 0;
        if(value){
            const totalBase = getValues('base');
            const totalBaseFormat = totalBase ?? 0;
            const totalIva = formatNumbersWithDecimas(totalBaseFormat * 16 / 100);
            const totalWithIva = formatNumbersWithDecimas(Number(totalBaseFormat) + Number(totalIva) + Number(value));
            setValue('total_sales_with_iva',totalWithIva)
        }else{
            calculateTotalWithIva(getValues('base'));
        }
    },[calculateTotalWithIva,getValues,setValue])

    const tabActiveKeyHandler = (tab: string | null) => {
        if(!tab) return
        setActiveKey(tab);
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <CustomTabs
                defaultActiveKey='montos_venta'
                id="fill-tab-ventas-form"
                className="mb-3"
                fill
                activeKey={activeKey}
                onSelect={(k) => tabActiveKeyHandler(k)}
            >
                <Tab eventKey={'montos_venta'} title='Montos de Venta'>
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
                                name='nro_invoice_sale'
                                required
                                register={register}
                                type='text'
                                maxLength={10}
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
                                label='Venta excentas'
                                name='exempt_sales'
                                step='0.01'
                                register={register}
                                type='number'
                                min={0}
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
                                name='total_sales_with_iva'
                                required
                                register={register}
                                type='number'
                                readonly
                            />
                        </Col>
                    </Row>
                </Tab>
                <Tab eventKey={'monto_retenido'} title='Montos Retenidos'>
                    <Row>
                        <Col xs={12} md={6} lg={6}>
                            <Input 
                                errors={errors}
                                label='Iva Ret (Comprador)'
                                name='iva_retained_buyer'
                                register={register}
                                type='number'
                                min={0}
                                step='0.01'
                            />
                        </Col>
                        <Col xs={12} md={6} lg={6}>
                            <Input 
                                errors={errors}
                                label='ISLR (Comprador)'
                                name='islr_retained_buyer'
                                register={register}
                                type='number'
                                min={0}
                                step='0.01'
                            />
                        </Col>
                    </Row>
                </Tab>
            </CustomTabs>
            <Row className='justify-content-center mt-4'>
                <Col xs={10} lg={6}>
                    <CustomButton 
                        color='main'
                        text='Guardar Venta'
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

export default SaleBookFormComponent