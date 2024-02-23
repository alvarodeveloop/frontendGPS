import React, { ChangeEvent, useCallback, useEffect, useMemo, useState, useRef } from 'react'
import { IFormPurchaseBook, IPurchaseBookFormComponet } from './types/PurchaseBookFormComponent.dto'
import { SubmitHandler, useForm } from 'react-hook-form'
import { Col, Row, Tab } from 'react-bootstrap'
import { getCurrentDate, getValueDateToForms } from '@main/utils/time'
import { commonTypeTransactions } from '@main/utils/commonTypeTransactionsContaduria'
import CustomButton from '@main/components/Buttons/Button'
import { formatNumbersWithDecimas } from '@main/utils/numbers'
import buySellBookRoutes from '@main/api/routes/buySellBook.routes'
import { GENERAL_TOAST_ERROR_MESSAGE, displayToastErrorMessages, displayToastInfoMessages, displayToastSuccessMessages } from '@main/utils/generalConfigsToast'
import { BUY_BOOK_ACTIONS } from '@main/pages/BuySellBook/reducer/buyBook.actions'
import { AxiosError } from 'axios'
import { IErrorAxios } from '@main/common/errorAxios.dto'
import PurchaseBookMainFormComponent from './components/PurchaseBookMainFormComponent'
import CustomTabs from '@main/components/Tabs/CustomTabs'
import providersRoutes from '@main/api/routes/providers.routes'
import { AccordionEventKey } from 'react-bootstrap/esm/AccordionContext'
import FormCreditNotes from '@main/components/FormCreditNotes/FormCreditNotes'
import { ICreditNotesData, ICreditNotesForm } from '@main/components/FormCreditNotes/types/FormCreditNotes.dto'

const PurchaseBookFormComponent: React.FC<IPurchaseBookFormComponet> = ({
    toggleDrawer,
    isOpenDrawer,
    dispatchPurchase,
    editPurchase,
    lastMonthRecords    
}) => {

    const isSpecialProviderFetched = useRef(0);

    const [tabs, setTabs] = useState<string>('main');
    const [activeKey,setActiveKey] = useState<string>('0');
    const [readonlyProviderFields, setReadonlyProviderFields] = useState<boolean>(false);
    const [debitNotes, setDebitNotes] = useState<ICreditNotesData[]>([]);
    const [creditNotes, setCreditNotes] = useState<ICreditNotesData[]>([]);


    const currentDate = useMemo(() => {
        return getCurrentDate();
    },[]);

    const {register,handleSubmit, formState: { errors, isValid, isSubmitting }, reset, watch, setValue, getValues, setFocus} = useForm<IFormPurchaseBook>({
        mode: 'onBlur',
        defaultValues: {
            invoice_date: getValueDateToForms(currentDate),
            type_transaction: commonTypeTransactions[0],
            alicuota: 16,
            purchases_without_credits_right: 0
        }
    })

    const watchRif = watch('nro_rif') 
    const watchIsSpecial = watch('is_special_provider')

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
            setTabs('main');
            setActiveKey('0');
        }else{
            setDataEdit(editPurchase)
            setTimeout(() => {
                setFocus('nro_rif')
            },200)
        }
    },[isOpenDrawer,reset,editPurchase,setValue, setDataEdit, setFocus])

    const onChangeRifHandler = useCallback(async (rifValue: string) => {
        try {
            const result = await providersRoutes.findOneProvider(rifValue);
            if(result.data){
                const {data} = result; 
                const valueSpecial = !data.is_special ? 0 : 1;
                setValue('razon_social',data.razon_social);
                setValue('phone_provider',data.phone);
                setValue('address_provider',data.address);
                setValue('is_special_provider',valueSpecial);
                
                isSpecialProviderFetched.current = valueSpecial;

                setReadonlyProviderFields(true);
            }else{
                setReadonlyProviderFields(false);
                setValue('razon_social','');
                setValue('phone_provider','');
                setValue('address_provider','');
                setValue('is_special_provider',0);
                isSpecialProviderFetched.current = 0
                displayToastInfoMessages('No se encuentra registrado el proveedor, complete los campos');
            }
        } catch (error) {
            displayToastErrorMessages(GENERAL_TOAST_ERROR_MESSAGE);
            setReadonlyProviderFields(false);    
        }
    },[setValue])

    useEffect(() => {   
        if(watchRif){
            const delayDebounceFn = setTimeout(() => {
                if(watchRif.length !== 10){
                    displayToastInfoMessages('Debe colocar un rif de 10 caracteres')
                }else{
                    onChangeRifHandler(watchRif)
                }
            }, 1500)

            return () => clearTimeout(delayDebounceFn)
        }else{
            setReadonlyProviderFields(false);
        }
    },[watchRif, onChangeRifHandler])

    const onSubmit : SubmitHandler<IFormPurchaseBook> = async data => {
        try {
            data.alicuota = data.alicuota ?? 16
            data.base = Number(data.base)
            data.purchases_without_credits_right = Number(data.purchases_without_credits_right ?? 0);
            data.tax_iva = Number(data.tax_iva);
            data.total_purchases_with_iva = Number(data.total_purchases_with_iva);
            const isUpdate = !!(editPurchase.id && editPurchase.id > 0); 
            data.isRegisteredProvider = readonlyProviderFields;
            data.is_special_provider = readonlyProviderFields ? isSpecialProviderFetched.current : Number(data.is_special_provider)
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

    const setCurrentBaseByNotes = useCallback((currentBase: number) => {
        creditNotes.forEach(creditNote => {
            currentBase-= +creditNote.base;
            currentBase-= +creditNote.base;
        })

        debitNotes.forEach(debitNote => {
            currentBase+= +debitNote.base;
            currentBase+= +debitNote.base;
        })

        return currentBase;
    },[creditNotes,debitNotes])

    const calculateTotalWithIva = useCallback((value: number) => {
        const currentBase = setCurrentBaseByNotes(value);
        
        const totalIva = formatNumbersWithDecimas(+currentBase * 16 /100);
        let totalPurchaseWithoutIva = getValues('purchases_without_credits_right');
        totalPurchaseWithoutIva = totalPurchaseWithoutIva ? Number(totalPurchaseWithoutIva) : 0;
        const totalWithIva = formatNumbersWithDecimas(+currentBase + totalIva + totalPurchaseWithoutIva);
        if(currentBase !== value){
            setValue('base',currentBase)
        }
        setValue('tax_iva',totalIva);
        setValue('total_purchases_with_iva',totalWithIva);
    },[setValue, getValues,setCurrentBaseByNotes])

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

    const setTabsHandler = (tabKey: string | null) => {
        if(!tabKey) return;
        setTabs(tabKey);
    }

    const setActiveControlHandler = (value: AccordionEventKey) => {
        if(!value) return
        setActiveKey(value.toString());
    }

    const onSubmitNotesHandler = useCallback((creditNote: ICreditNotesForm, isEdit: boolean, index? : number) => {
        
        const applyFc = creditNote.typeInvoice === 1 ? setDebitNotes : setCreditNotes;
        
        if(!isEdit){
            applyFc(preveNotes => [...preveNotes,{
                credit_note: creditNote.credit_note,
                id_invoice_affected: creditNote.id_invoice_affected,
                base: creditNote.base,
                typeInvoice: creditNote.typeInvoice,
                base_excenta: creditNote.base_excenta 
            }]);
        }else{
            applyFc(currentNotes => {
                    return currentNotes.map((curentNote, currentIndex: number) => {
                    if(index !== undefined && currentIndex === index){
                        return creditNote
                    }

                    return curentNote;
                });
            })
        }

        const currentBase = +getValues('base');
        calculateTotalWithIva(currentBase);
    },[calculateTotalWithIva,getValues])

    const onSubmitRemoveNotesHandler = useCallback((index: number, typeOperation?: number) => {
        const applyFc = typeOperation === 1 ? setDebitNotes : setCreditNotes;
        const notes = typeOperation === 1 ? debitNotes : creditNotes;
        applyFc(notes.filter((_note,indexNote) => index !== indexNote));
    },[creditNotes,debitNotes])

    return (    
        <form onSubmit={handleSubmit(onSubmit)}>
            <CustomTabs
                activeKey={tabs}
                defaultActiveKey='main'
                onSelect={(k) => setTabsHandler(k)}
                fill
                className="mb-3"
                id="fill-tab-buySellBookPurchaseForm"
            >   
                <Tab eventKey={'main'} title='Compra'>
                    <PurchaseBookMainFormComponent
                        changeBaseHandler={changeBaseHandler}
                        setActiveControlKeyHandler={setActiveControlHandler}
                        currentDate={currentDate}
                        activeControlkey={activeKey}
                        errors={errors}
                        register={register}
                        readonlyProviderFields={readonlyProviderFields}
                        setTotalIvaByPurchaseWithoutCredit={setTotalIvaByPurchaseWithoutCredit} 
                        watchIsSpecial={watchIsSpecial}
                    />
                </Tab>
                <Tab eventKey={'nota_debito'} title='Nota Debito'>
                    <FormCreditNotes 
                        isSpecial={watchIsSpecial}
                        creditNotes={debitNotes}
                        onSubmitHandler={onSubmitNotesHandler}
                        removeCreditNoteHandler={onSubmitRemoveNotesHandler}
                        typeInvoice={1}
                        lastMonthRecords={lastMonthRecords}
                    />
                </Tab>
                <Tab eventKey={'nota_credito'} title='Nota Credito'>
                    <FormCreditNotes 
                        isSpecial={watchIsSpecial}
                        creditNotes={creditNotes}
                        onSubmitHandler={onSubmitNotesHandler}
                        removeCreditNoteHandler={onSubmitRemoveNotesHandler}
                        typeInvoice={0}
                        lastMonthRecords={lastMonthRecords}
                    />
                </Tab>
            </CustomTabs>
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