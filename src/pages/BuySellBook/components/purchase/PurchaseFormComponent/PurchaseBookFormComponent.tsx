import React, { ChangeEvent, useCallback, useEffect, useMemo, useState } from 'react'
import { IFormPurchaseBook, IPurchaseBookFormComponet } from './types/PurchaseBookFormComponent.dto'
import { SubmitHandler, useForm } from 'react-hook-form'
import { Col, Row, Tab } from 'react-bootstrap'
import { getCurrentDate, getValueDateToForms } from '@main/utils/time'
import { commonTypeTransactions } from '@main/utils/commonTypeTransactionsContaduria'
import CustomButton from '@main/components/Buttons/Button'
import { formatNumbersWithDecimas } from '@main/utils/numbers'
import buySellBookRoutes from '@main/api/routes/buySellBook.routes'
import { displayToastErrorMessages, displayToastSuccessMessages } from '@main/utils/generalConfigsToast'
import { BUY_BOOK_ACTIONS } from '@main/pages/BuySellBook/reducer/buyBook.actions'
import { AxiosError } from 'axios'
import { IErrorAxios } from '@main/common/errorAxios.dto'
import PurchaseBookInfoFormComponent from './components/PurchaseBookInfoFormComponent'
import CustomTabs from '@main/components/Tabs/CustomTabs'

const PurchaseBookFormComponent: React.FC<IPurchaseBookFormComponet> = ({
    toggleDrawer,
    isOpenDrawer,
    dispatchPurchase,
    editPurchase
}) => {

    const [tabs, setTabs] = useState<string>('main');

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

    const setTabsHandler = (tabKey: string | null) => {
        if(!tabKey) return;
        setTabs(tabKey);
    }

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
                    <PurchaseBookInfoFormComponent
                        changeBaseHandler={changeBaseHandler}
                        currentDate={currentDate}
                        errors={errors}
                        register={register}
                        setTotalIvaByPurchaseWithoutCredit={setTotalIvaByPurchaseWithoutCredit} 
                    />
                </Tab>
                <Tab eventKey={'nota_debito'} title='Nota Debito'>
                    nota debito
                </Tab>
                <Tab eventKey={'nota_credito'} title='Nota Credito'>
                    nota credito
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