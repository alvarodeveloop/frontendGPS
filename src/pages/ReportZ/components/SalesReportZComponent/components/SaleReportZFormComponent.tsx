import React, { ChangeEvent, useCallback, useEffect, useMemo, useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { Col, Row, Tab } from 'react-bootstrap'
import Input from '@main/components/Input/Input'
import { getCurrentDate, getValueDateToForms } from '@main/utils/time'
import SelectInput from '@main/components/SelectInput/SelectInput'
import { commonTypeTransactions } from '@main/utils/commonTypeTransactionsContaduria'
import CustomButton from '@main/components/Buttons/Button'
import { formatNumbersWithDecimas } from '@main/utils/numbers'
import { displayToastErrorMessages, displayToastSuccessMessages } from '@main/utils/generalConfigsToast'
import reportZRoutes from '@main/api/routes/reportZ.routes'
import { AxiosError } from 'axios'
import { IErrorAxios } from '@main/common/errorAxios.dto'
import { IFormSaleReportZ, ISaleReportZFormComponet } from '../types/SaleReportZComponent.dto'
import { SALE_REPORT_Z_ACTIONS } from '@main/pages/ReportZ/reducers/saleReportZ.action'
import CustomTabs from '@main/components/Tabs/CustomTabs'
import FormCreditNotes from '@main/components/FormCreditNotes/FormCreditNotes'
import { ICreditNotesData, ICreditNotesForm } from '@main/components/FormCreditNotes/types/FormCreditNotes.dto'

const SaleReportZFormComponent: React.FC<ISaleReportZFormComponet> = ({
    toggleDrawer,
    isOpenDrawer,
    dispatchSale,
    editSale
}) => {
    const [activeKey, setActiveKey] = useState<string>('venta');
    const [creditNotes, setCreditNotes] = useState<ICreditNotesData[]>([])

    const currentDate = useMemo(() => {
        return getCurrentDate();
    },[]);

    const {
        register,
        handleSubmit, 
        formState: { errors, isValid, isSubmitting }, 
        reset, 
        setValue, 
        getValues,
        setFocus
    } = useForm<IFormSaleReportZ>({
        mode: 'onBlur',
        defaultValues: {
            invoice_date: getValueDateToForms(currentDate),
            type_transaction: commonTypeTransactions[0],
            alicuota: 16,
            razon_social: 'REPORTE_Z'
        }
    })  

    const setEditData = useCallback((dataToEdit: IFormSaleReportZ) => {
        if(dataToEdit.id && dataToEdit.id > 0){
            setValue('alicuota',dataToEdit.alicuota);
            setValue('base',dataToEdit.base);
            setValue('invoice_date',getValueDateToForms(dataToEdit.invoice_date));
            setValue('invoice_nro',dataToEdit.invoice_nro);
            setValue('excempt_amount',dataToEdit.excempt_amount);
            setValue('razon_social',dataToEdit.razon_social);
            setValue('tax_iva',dataToEdit.tax_iva);
            setValue('total',dataToEdit.total);
            setValue('type_transaction',dataToEdit.type_transaction);
            setValue('iva_retained_buyer',dataToEdit.iva_retained_buyer);
            setCreditNotes(dataToEdit.creditNote);
        }
    },[setValue])

    useEffect(() => {
        if(!isOpenDrawer){
            setCreditNotes([]);
            setActiveKey('venta');
            reset()
        }else{
            setEditData(editSale)
            setTimeout(() => {
                setFocus('invoice_nro')
            },200)
        }
    },[isOpenDrawer,reset,editSale,setValue,setEditData,setFocus])

    const onSubmit : SubmitHandler<IFormSaleReportZ> = async data => {
        try {
            data.alicuota = data.alicuota ?? 16
            data.base = Number(data.base)
            data.excempt_amount = Number(data.excempt_amount ?? 0);
            data.tax_iva = Number(data.tax_iva);
            data.total = Number(data.total);
            data.invoice_nro = Number(data.invoice_nro);
            data.iva_retained_buyer = Number(data.iva_retained_buyer);
            data.creditNote = creditNotes
            const isUpdate = !!(editSale.id && editSale.id > 0); 
            let word = 'guardada';
            if(isUpdate){
                word = 'modificada';
                await reportZRoutes.updateSale(Number(editSale.id),data);
            }else{
                await reportZRoutes.storeSale(data);
            }

            displayToastSuccessMessages(`Venta ${word} con éxito`);
            dispatchSale({
                type: SALE_REPORT_Z_ACTIONS.FETCH_SALE,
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
        totalSaleWithoutIva = totalSaleWithoutIva ? Number(totalSaleWithoutIva) : 0;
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

    const tabActiveKeyHandler = (tab: string | null) => {
        if(!tab) return
        setActiveKey(tab);
    }

    const onSubmitHandlerCreditNote = useCallback((creditNote: ICreditNotesForm, isEdit: boolean, index? : number) => {
        if(!isEdit){
            setCreditNotes([...creditNotes,{
                credit_note: creditNote.credit_note,
                id_invoice_affected: creditNote.id_invoice_affected,
                base: creditNote.base,
                typeInvoice: creditNote.typeInvoice
            }]);
        }else{
            setCreditNotes(currentCreditNotes => {
                    return currentCreditNotes.map((curentCreditNote, currentIndex: number) => {
                    if(index !== undefined && currentIndex === index){
                        return creditNote
                    }

                    return curentCreditNote;
                });
            })
        }
    },[creditNotes])

    const removeCreditNoteHandler = useCallback((index: number) => {
        setCreditNotes(creditNotes.filter((_creditNote,indexCreditNote) => index !== indexCreditNote));
    },[creditNotes])


    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <CustomTabs
                defaultActiveKey='ventas'
                id="fill-tab-ventasZ"
                className="mb-3"
                fill
                activeKey={activeKey}
                onSelect={(k) => tabActiveKeyHandler(k)}
            >
                <Tab eventKey={'venta'} title="Venta">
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
                                label='Cantidad de facturas'
                                name='invoice_nro'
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
                                label='Razon Social'
                                name='razon_social'
                                required
                                register={register}
                                type='text'
                                readonly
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
                                label='Alicuota'
                                name='alicuota'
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
                                label='Ventas sin derecho a Crédito'
                                name='excempt_amount'
                                step='0.01'
                                register={register}
                                type='number'
                                min={0}
                                onChange={setTotalIvaBySaleWithoutCredit}
                            />
                        </Col>
                        <Col xs={12} md={6} lg={6}>
                            <Input 
                                errors={errors}
                                label='Iva Retenido (Comprador)'
                                name='iva_retained_buyer'
                                step='0.01'
                                register={register}
                                type='number'
                                min={0}
                            />
                        </Col>
                    </Row>
                    <Row className=''>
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
                </Tab>
                <Tab eventKey={'nota_credito'} title="Nota Crédito">
                    <FormCreditNotes 
                        creditNotes={creditNotes}
                        onSubmitHandler={onSubmitHandlerCreditNote}
                        removeCreditNoteHandler={removeCreditNoteHandler}
                        typeInvoice={0}
                        isSpecial={0}
                        lastMonthRecords={[]}
                    />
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

export default SaleReportZFormComponent