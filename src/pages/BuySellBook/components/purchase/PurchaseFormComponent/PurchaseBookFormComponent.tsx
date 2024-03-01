import React, { useCallback, useEffect, useMemo, useState, useRef } from 'react'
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
import { addAmountToInvoiceByIncomeNote, addNotesAmountsToBase, calculateDiffAmountNoteByUpdate, checkIfThereIsNoteToUpdate, checkIsNotCurrentInvoiceOfIncomeChange, getTypeUpdateCreditNote, handleAmountsNoteByIdInvoiceChange, removeAmountToInvoiceByOutcomingNote } from '@main/components/FormCreditNotes/utils/FormCreditNotes'

const PurchaseBookFormComponent: React.FC<IPurchaseBookFormComponet> = ({
    toggleDrawer,
    isOpenDrawer,
    dispatchPurchase,
    editPurchase,
    lastMonthRecords    
}) => {

    
    // Se usa para saber si el campo tipoContribuyente fue llenado mediante el fetch del provider
    // y mandar en el formulario de guardar la factura el valor de tipoContribuyente 
    const isSpecialProviderFetched = useRef(0);
    
    // Variables para comparar el estado viejo de las notas con los cambios nuevos que puedan tener
    const currentDebitNotes = useRef<ICreditNotesForm[]>([]);
    const currentCreditNotes = useRef<ICreditNotesForm[]>([]);

    // variable para saber si se debe ejecutar la funcion de calcular el total
    // por cambios de la base excenta
    const shouldCalculateTotalByExcempt = useRef<boolean>(true);

    // variable para saber si el cambio de las bases es ejecutado por los input del form o por 
    // el cambio de las notas
    const isByInputBaseChange = useRef<boolean>(true);

    // variable para saber si se debe ejecutar el useEffect del calculo de las bases
    // luego de haber actualizado las mismas debido de que cambiaron y hay notas agregadas que alteran su valor
    const shouldExecuteUseEffectBase = useRef<boolean>(false);

    const [tabs, setTabs] = useState<string>('main');
    const [activeKey,setActiveKey] = useState<string>('0');
    const [readonlyProviderFields, setReadonlyProviderFields] = useState<boolean>(false);
    const [debitNotes, setDebitNotes] = useState<ICreditNotesForm[]>([]);
    const [creditNotes, setCreditNotes] = useState<ICreditNotesForm[]>([]);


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
    const watchBase = watch('base')
    const watchBaseExcempt = watch('purchases_without_credits_right') 

    /**
     * Funcion para calcular el total del registro 
     * tomando en cuenta el iva
     * @param { number } value
     * @memberof setCurrentBaseByNotes|setTotalIvaByPurchaseWithoutCredit|changeBaseHandler
     */
    const calculateTotalWithIva = useCallback((value: number) => {
        const totalPurchaseWithoutIva = +getValues('purchases_without_credits_right');
        let valueAmoutWithNotes = 0;
        if(isByInputBaseChange.current){
            valueAmoutWithNotes = addNotesAmountsToBase(
                Number(value),
                totalPurchaseWithoutIva,
                creditNotes,
                debitNotes,
                false
            )
        }else{
            valueAmoutWithNotes = value;
        }

        const totalIva = formatNumbersWithDecimas(valueAmoutWithNotes * 16 /100);
        const totalWithIva = formatNumbersWithDecimas(Number(valueAmoutWithNotes) + Number(totalIva) + Number(totalPurchaseWithoutIva));

        setValue('tax_iva',totalIva);
        setValue('total_purchases_with_iva',totalWithIva);
        if(isByInputBaseChange.current){
            shouldExecuteUseEffectBase.current = false
            setValue('base',valueAmoutWithNotes);
        }else{
           isByInputBaseChange.current = true
        }
    },[setValue, getValues,creditNotes,debitNotes])

    /**
     * Funcion que calcula el total de la factura tomando en cuenta la base excenta
     * y esta binded al input de base excenta
     * @param { ChangeEvent<HTMLInputElement> } event
     */
    const setTotalIvaByPurchaseWithoutCredit = useCallback((amount: number | undefined) =>{
        const value = amount ?? 0;
        if(value){

            if(!shouldCalculateTotalByExcempt.current){
                shouldCalculateTotalByExcempt.current = true;
                return;
            }

            let totalAmountWithNotes = 0;
            if(isByInputBaseChange.current){
                totalAmountWithNotes = addNotesAmountsToBase(
                    0,
                    Number(value),
                    creditNotes,
                    debitNotes,
                    true
                )
            }else{
                totalAmountWithNotes = value;
            }

            const totalBase = +getValues('base');
            const totalIva = formatNumbersWithDecimas(totalBase * 16 / 100);
            const totalWithIva = formatNumbersWithDecimas(Number(totalBase) + Number(totalIva) + Number(totalAmountWithNotes));
            setValue('total_purchases_with_iva',totalWithIva)

            if(isByInputBaseChange.current){
                shouldExecuteUseEffectBase.current = false
                setValue('purchases_without_credits_right',totalAmountWithNotes)
            }else{
                isByInputBaseChange.current = true
            }

        }else{
            calculateTotalWithIva(getValues('base'));
        }
    },[calculateTotalWithIva,getValues,setValue,creditNotes,debitNotes])

    /**
     * Funcion manejar los cambios en las notas de credito o debito (updates)
     * @param { ICreditNotesData[] } currentNotes Variable que contiene las notas de credito | debito ya mutadas
     * @param { React.MutableRefObject<ICreditNotesData[]> } currentRefNotes Variable que contiene las notas de credito | debito que aun no se han mutado
     * @param { number } currentBase Valor de la base actualmente
     * @param { boolean } isCredit Variable para saber si las operacion matematicas son del tipo de credito o debito
     * @memberof handleDiffNotesChanges
     */
    const handleUpdateNotesChanges = useCallback((
        currentNotes: ICreditNotesData[],
        currentRefNotes: React.MutableRefObject<ICreditNotesData[]>,
        currentBase: number,
        isCredit: boolean
    ) => {

        const {incomeChange, indexSelected} = checkIfThereIsNoteToUpdate(
            currentNotes,
            currentRefNotes
        )

        const outputResult = {
            currentBase,
            exceptAmount : 0
        }

        if(incomeChange.length > 0) {
            const currentNote = currentRefNotes.current[indexSelected];
            const typeChange = getTypeUpdateCreditNote(incomeChange[0],currentNote);

            if(currentNote && typeChange === 2) {
                
                const exceptAmount = +getValues('purchases_without_credits_right');
                const currentChanges = calculateDiffAmountNoteByUpdate(
                    incomeChange[0],
                    currentNote,
                    isCredit,
                    exceptAmount,
                    currentBase
                )
                outputResult.currentBase = currentChanges.currentBase;
                outputResult.exceptAmount = currentChanges.exceptAmount;

            }else if (currentNote && typeChange === 1){
                const exceptAmount = +getValues('purchases_without_credits_right');
                const currentChanges = handleAmountsNoteByIdInvoiceChange(
                    incomeChange[0],
                    currentNote,
                    isCredit,
                    exceptAmount,
                    currentBase
                )
                outputResult.currentBase = currentChanges.currentBase;
                outputResult.exceptAmount = currentChanges.exceptAmount;
            }
        }

        return outputResult;
    },[getValues])

    /**
     * Funcion manejar los cambios en las notas de credito o debito (Insert | Deletes)
     * @param { ICreditNotesData[] } currentNotes Variable que contiene las notas de credito | debito que ya sufrieron los cambios
     * @param { React.MutableRefObject<ICreditNotesData[]> } currentRefNotes Variable que contiene las notas de credito | debito que aun no se han mutado
     * @param { boolean } isCredit Variable para saber si las operacion matematicas son del tipo de credito o debito
     * @param { number } currentBase Valor de la base actualmente
     * @memberof setCurrentBaseByNotes
     */

    const handleDiffNotesChanges = useCallback((
        currentNotes: ICreditNotesData[],
        currentRefNotes: React.MutableRefObject<ICreditNotesData[]>,
        isCredit: boolean,
        currentBase: number
    ) => {
        
        const outputResult = {
            currentBase,
            exceptAmount : 0
        }

        if(currentNotes.length > currentRefNotes.current.length){
            let incomeChange : ICreditNotesData[] | undefined = undefined;
            incomeChange = currentNotes.filter(currentNote => !currentRefNotes.current.some(currentNote2 => currentNote.credit_note === currentNote2.credit_note));                
            
            if(checkIsNotCurrentInvoiceOfIncomeChange(incomeChange)) return outputResult
            
            const exceptAmount = +getValues('purchases_without_credits_right');
            const result = addAmountToInvoiceByIncomeNote(
                incomeChange[0],
                isCredit,
                exceptAmount,
                currentBase
            )

            outputResult.currentBase = result.currentBase
            outputResult.exceptAmount = result.exceptAmount
            
        }else if(currentNotes.length < currentRefNotes.current.length){
            let incomeChange : ICreditNotesData[] | undefined = undefined;
            incomeChange = currentRefNotes.current.filter(currentNote => !currentNotes.some(currentNote2 => currentNote.credit_note === currentNote2.credit_note));                
            
            if(checkIsNotCurrentInvoiceOfIncomeChange(incomeChange)) return outputResult

            const exceptAmount = +getValues('purchases_without_credits_right');
            
            const outComeResult = removeAmountToInvoiceByOutcomingNote(
                incomeChange[0],
                isCredit,
                exceptAmount,
                currentBase
            )
            outputResult.currentBase = outComeResult.currentBase
            outputResult.exceptAmount = outComeResult.exceptAmount
        }else{
            
            const updateResultNote = handleUpdateNotesChanges(currentNotes,currentRefNotes,currentBase,isCredit);
            outputResult.currentBase = updateResultNote.currentBase
            outputResult.exceptAmount = updateResultNote.exceptAmount
        }                
            

        return outputResult
    },[getValues,handleUpdateNotesChanges])

    /**
     * Funcion que orquesta los cambios en la base de acuerdo a los cambios que sufran 
     * las notas de debito | credito
     * 
     * @param { number } currentBase base actual de factura
     * @param { boolean } isCredit si el cambio en las notas es de credito o debito
     * @memberof useEffect
     */
    const setCurrentBaseByNotes = useCallback((
        currentBase: number,
        isCredit: boolean
    ) => {
        const currentRefNotes = isCredit ? currentCreditNotes : currentDebitNotes;
        const currentNotes = isCredit ? creditNotes : debitNotes;
        const exceptAmount = +getValues('purchases_without_credits_right');
        const outComingResult = handleDiffNotesChanges(currentNotes,currentRefNotes,isCredit,currentBase);     


        if(isCredit) currentCreditNotes.current = creditNotes
        if(!isCredit) currentDebitNotes.current = debitNotes

        if(outComingResult.currentBase !== currentBase){
            isByInputBaseChange.current = false;
            shouldCalculateTotalByExcempt.current = false;
            setValue('purchases_without_credits_right',outComingResult.exceptAmount)
            setValue('base',outComingResult.currentBase);
            return
        }

        if(
            outComingResult.exceptAmount !== exceptAmount    
        ){
            isByInputBaseChange.current = false;
            setValue('purchases_without_credits_right',outComingResult.exceptAmount)
        }
    },[creditNotes,debitNotes, setValue, getValues, handleDiffNotesChanges])

    /**
     * Funcion para actualizar los valores en el formulario con los datos a editar
     * @param { IFormPurchaseBook } dataToEdit
     * @memberof useEffect
     */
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
    
    /**
     * Funcion para buscar los datos del proveedor de la factura
     * @param { string } rifValue
     * @memberof useEffect
     */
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

    /**
     * useEffect que reacciona a los cambios de las notas de credito
     */
    useEffect(() => {       
        if(creditNotes.length === 0 && currentCreditNotes.current.length === 0) return
        const currentBase = +getValues('base');
        setCurrentBaseByNotes(currentBase, true)
    },[creditNotes, setCurrentBaseByNotes,getValues]);

    /**
     * useEffect que reacciona a los cambios de las notas de debito
     */
    useEffect(() => {       
        if(debitNotes.length === 0 && currentDebitNotes.current.length === 0) return
        const currentBase = +getValues('base');
        setCurrentBaseByNotes(currentBase, false)
    },[debitNotes, setCurrentBaseByNotes,getValues]);

    /**
     * useEffect que reacciona a los cambios del input del rif
     */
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

    /**
     * useEffect que reacciona al evento de abrir o cerrar el drawer
     */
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

    /**
     * useEffect para calcular el total en base al cambio de la base de la factura
     */
    useEffect(() => {   
        if(!shouldExecuteUseEffectBase.current){
            shouldExecuteUseEffectBase.current = true;
            return () => {}
        }
        const delayDebounceFn = setTimeout(() => {
            calculateTotalWithIva(watchBase ?? 0)
        }, 500)

        return () => clearTimeout(delayDebounceFn)
    },[watchBase, calculateTotalWithIva])

    /**
     * useEffect para calcular el total en base al cambio de la base excenta de la factura
     */
    useEffect(() => {   
        if(!shouldExecuteUseEffectBase.current){
            shouldExecuteUseEffectBase.current = true;
            return () => {}
        }
        const delayDebounceFn = setTimeout(() => {
            setTotalIvaByPurchaseWithoutCredit(watchBaseExcempt)
        }, 500)

        return () => clearTimeout(delayDebounceFn)
    },[watchBaseExcempt, setTotalIvaByPurchaseWithoutCredit])

    /**
     * Funcion que maneja el evento submit del formulario de compras
     * @param { IFormPurchaseBook } data 
     */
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

    /**
     * Funcion que controla el cambio de las tabs del formulario
     * @param { string | null } tabKey 
     */
    const setTabsHandler = (tabKey: string | null) => {
        if(!tabKey) return;
        setTabs(tabKey);
    }

    /**
     * Funcion que controla el accordion del tabs de la compra
     * @param { AccordionEventKey } value 
     */
    const setActiveControlHandler = (value: AccordionEventKey) => {
        if(!value) return
        setActiveKey(value.toString());
    }

    /**
     * Funcion que controla el evento submit del fomulario de las notas de credito | debito
     * @param { ICreditNotesForm } creditNote variable que contiene la nota de credito agregada o modificada
     * @param { boolean } isEdit
     * @param { number | undefined } index variable que contiene el index de la nota que se va a modificar
     */
    const onSubmitNotesHandler = useCallback((creditNote: ICreditNotesForm, isEdit: boolean, index? : number) => {
        
        const applyFc = creditNote.typeInvoice === 1 ? setDebitNotes : setCreditNotes;

        if(!isEdit){
            applyFc(preveNotes => [...preveNotes,{
                credit_note: creditNote.credit_note,
                id_invoice_affected: creditNote.id_invoice_affected,
                base: creditNote.base,
                typeInvoice: creditNote.typeInvoice,
                base_excenta: creditNote.base_excenta,
                alicuota: creditNote.alicuota,
                igtf: creditNote.igtf,
                percentage_retained_iva: creditNote.percentage_retained_iva,
                retained_iva: creditNote.retained_iva,
                tax_iva: creditNote.tax_iva,
                total: creditNote.total,
                voucher: creditNote.voucher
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
    },[])

    /**
     * Funcion para remover una nota de credito o debito
     * @param { number } index index de la nota que se va a eliminar
     * @param { number } typeOperation indica si la nota es de credito | debito 
     */ 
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
                        setActiveControlKeyHandler={setActiveControlHandler}
                        currentDate={currentDate}
                        activeControlkey={activeKey}
                        errors={errors}
                        register={register}
                        readonlyProviderFields={readonlyProviderFields}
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