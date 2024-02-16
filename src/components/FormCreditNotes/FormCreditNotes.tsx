import { useForm } from 'react-hook-form';
import { ICreditNotesForm, IFormCreditNotesComponent } from './types/FormCreditNotes.dto';
import { Col, Row } from 'react-bootstrap';
import Input from '../Input/Input';
import CustomButton from '../Buttons/Button';
import CustomTable from '../Table/Table';
import { useState } from 'react';
import { PencilFill, Trash } from 'react-bootstrap-icons';
import CustomSelectPicker from '../CustomSelectPicker/CustomSelectPicker';

const FormCreditNotes: React.FC<IFormCreditNotesComponent> = ({
    creditNotes,
    onSubmitHandler,
    removeCreditNoteHandler,
    typeInvoice
}) => {

    const [indexCreditNote,setIndexCreditNote] = useState<number | undefined>(undefined);

    const {register, formState: { errors, isValid }, getValues, setValue, reset} = useForm<ICreditNotesForm>({
        mode: 'onBlur'
    })

    const onSubmit = async () => {
        const credit_note = getValues('credit_note');
        const id_invoice_affected = getValues('id_invoice_affected');       
        const total = getValues('total');       
        reset({
            credit_note: '',
            id_invoice_affected: 0,
            total: 0,
            typeInvoice
        })
        setIndexCreditNote(undefined);
        const isEdit = indexCreditNote !== undefined ? true : false;

        onSubmitHandler({
            credit_note,
            id_invoice_affected,
            total: total,
            typeInvoice
        },isEdit,indexCreditNote);

    }

    const editCreditNote = (data: ICreditNotesForm, index: number) => {
        setValue('credit_note',data.credit_note);
        setValue('id_invoice_affected',data.id_invoice_affected);
        setValue('total',data.total);
        setIndexCreditNote(index);
    } 

    const cancelEditCreditNote = () => {
        reset({
            credit_note: '',
            id_invoice_affected: 0,
            total: 0,
            typeInvoice
        })
        setIndexCreditNote(undefined);
    }

    const customRemoveCreditNote = (index: number) => {
        removeCreditNoteHandler(index);
    }
    
  return (
    <>
        <Row className='justify-content-center'>
            <Col xs={10} sm={6}>
                <Input 
                    errors={errors}
                    label='Nota Credito'
                    name='credit_note'
                    required
                    register={register}
                    type='text'
                />
            </Col>
            <Col xs={10} sm={6}>
                <Input 
                    errors={errors}
                    label='Nro Factura Afectada'
                    name='id_invoice_affected'
                    required
                    register={register}
                    type='number'
                />
            </Col>
        </Row>
        <Row>
            <Col xs={10} sm={6}>
                <Input 
                    errors={errors}
                    label='Total'
                    name='total'
                    required
                    register={register}
                    type='number'
                    step='0.01'
                />
            </Col>
            <Col>
                <CustomSelectPicker
                    options={[{
                        label: "Test",
                        value: 'test'
                    },{
                        label: "Mama",
                        value: 'mama'
                    }]} 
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
            theads={['Nota Credito', 'Nro Factura Afectada','Total','']}
        >
            {creditNotes.map((creditNote, index: number) => (
                <tr key={`${creditNote.credit_note}-${creditNote.id_invoice_affected}-tr-${index}`}>
                    <td>{creditNote.credit_note}</td>
                    <td>{creditNote.id_invoice_affected}</td>
                    <td>{creditNote.total}</td>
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