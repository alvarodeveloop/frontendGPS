/* eslint-disable @typescript-eslint/no-explicit-any */
import { useForm } from 'react-hook-form';
import { ICreditNotesForm, IFormCreditNotesComponent } from './types/FormCreditNotes.dto';
import { Col, Row } from 'react-bootstrap';
import Input from '../Input/Input';
import CustomButton from '../Buttons/Button';
import CustomTable from '../Table/Table';
import { useMemo, useState } from 'react';
import { PencilFill, Trash } from 'react-bootstrap-icons';
import { displayToastErrorMessages } from '@main/utils/generalConfigsToast'
import CustomSelectPicker from '../CustomSelectPicker/CustomSelectPicker';
import { ISelectOptions } from '../SelectInput/css/types/SelectInput.dto';
import { formatNumbersWithDecimas } from '@main/utils/numbers';

const FormCreditNotes: React.FC<IFormCreditNotesComponent> = ({
    creditNotes,
    onSubmitHandler,
    removeCreditNoteHandler,
    typeInvoice,
    lastMonthRecords
}) => {

    const [indexCreditNote,setIndexCreditNote] = useState<number | undefined>(undefined);
    const [defaultSearchParam,setDefaultSearchParam] = useState<string | null>(null);

    const {register, formState: { errors, isValid }, getValues, setValue, reset, trigger} = useForm<ICreditNotesForm>({
        mode: 'onBlur',
        defaultValues: {
            base: 0,
            base_excenta: 0
        }
    })

    const onSubmit = async () => {
        const credit_note = getValues('credit_note');
        const id_invoice_affected = getValues('id_invoice_affected');       
        const base = +getValues('base');       
        const base_excenta = getValues('base_excenta');       
        if(!id_invoice_affected){
            displayToastErrorMessages('Debe seleccionar el id de una factura')
            return;
        }
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        setIndexCreditNote(undefined);

        const paramDefault = defaultSearchParam === null ? '' : null;
        setDefaultSearchParam(paramDefault);

        const isEdit = indexCreditNote !== undefined;
        
        onSubmitHandler({
            credit_note,
            id_invoice_affected,
            base : formatNumbersWithDecimas(Number(base)),
            base_excenta: formatNumbersWithDecimas(Number(base_excenta)),
            typeInvoice
        },isEdit,indexCreditNote);

        reset({
            credit_note: '',
            id_invoice_affected: '',
            base: 0,
            base_excenta: 0,
            typeInvoice
        })
    }

    const editCreditNote = (data: ICreditNotesForm, index: number) => {
        setValue('credit_note',data.credit_note);
        setValue('id_invoice_affected',data.id_invoice_affected);
        setValue('base',data.base);
        setValue('base_excenta',data.base_excenta);
        setIndexCreditNote(index);
        const searchParam = data.id_invoice_affected === '0' ? 'Actual' : data.id_invoice_affected
        setDefaultSearchParam(searchParam)
    } 

    const cancelEditCreditNote = () => {
        reset({
            credit_note: '',
            id_invoice_affected: '',
            base: 0,
            base_excenta: 0,
            typeInvoice
        })
        setDefaultSearchParam('');
        setIndexCreditNote(undefined);
    }

    const customRemoveCreditNote = (index: number) => {
        removeCreditNoteHandler(index,typeInvoice);
    }

    const setValuesSelectPickerHandler = (field: string, value: string | number) => {
        setValue(field as keyof ICreditNotesForm,value);
        trigger('id_invoice_affected')
    }

    const optionInvoices: ISelectOptions[] = useMemo(() => {
        const records = lastMonthRecords.map(record => ({
            title: record.invoice,
            value: record.id
        }))
        records.unshift({
            title: 'Actual',
            value: 0
        })

        return records;
    },[lastMonthRecords])
    
  return (
    <>
        <Row className='justify-content-center'>
            <Col xs={10} sm={6}>
                <Input 
                    errors={errors}
                    label={typeInvoice === 1 ? 'Nota de debito' : 'Nota de Credito'}
                    name='credit_note'
                    required
                    register={register}
                    type='text'
                />
            </Col>
            <Col xs={10} sm={6}>
                <CustomSelectPicker
                    options={optionInvoices} 
                    required
                    label='Nro Factura Afectada'
                    name='id_invoice_affected'
                    setValuesSelectPickerHandler={setValuesSelectPickerHandler}
                    defaultSearchParam={defaultSearchParam}
                />
            </Col>
        </Row>
        <Row>
            <Col xs={10} sm={6}>
                <Input 
                    errors={errors}
                    label='Base'
                    name='base'
                    register={register}
                    type='number'
                    step='0.01'
                />
            </Col>
            <Col xs={10} sm={6}>
                <Input 
                    errors={errors}
                    label='Base Excenta'
                    name='base_excenta'
                    register={register}
                    type='number'
                    step='0.01'
                />
            </Col>
        </Row>
        <Row className='justify-content-center mt-2 mb-2'>
            <Col xs={10} md={6} lg={3}>
                <CustomButton 
                    type='button'
                    color='secondary'
                    text={
                        indexCreditNote !== undefined ? 
                        'Modificar' :
                        'Agregar'}
                    block
                    isDisabled={!isValid}
                    onClick={onSubmit}
                />
            </Col>
            {indexCreditNote !== undefined && (
                <Col xs={10} sm={6} lg={3}>
                    <CustomButton 
                        type='button'
                        block
                        color='red'
                        text={'Cancelar'}
                        onClick={cancelEditCreditNote}
                    />
                </Col>
            )}
        </Row>
        <CustomTable
            theads={['Nota Credito', 'Nro Factura Afectada','Base','Base Excenta','']}
        >
            {creditNotes.map((creditNote, index: number) => (
                <tr key={`${creditNote.credit_note}-${creditNote.id_invoice_affected}-tr-${index}`}>
                    <td>{creditNote.credit_note}</td>
                    <td>{creditNote.id_invoice_affected}</td>
                    <td>{creditNote.base}</td>
                    <td>{creditNote.base_excenta}</td>
                    <td>
                        <CustomButton
                            type='button'
                            color='secondary'
                            className=''
                            text={<PencilFill />}
                            onClick={() => editCreditNote(creditNote, index)}
                            size='sm'
                        />
                        <CustomButton
                            type='button'
                            color='red'
                            className='actionButtonsTable'
                            text={<Trash />}
                            onClick={() => customRemoveCreditNote(index)}
                            size='sm'
                        />
                    </td>
                </tr>
            ))}
        </CustomTable>
    </>
    
  )
}

export default FormCreditNotes