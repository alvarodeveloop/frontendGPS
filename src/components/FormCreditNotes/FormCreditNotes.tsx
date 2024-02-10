import { useForm } from 'react-hook-form';
import { ICreditNotesForm, IFormCreditNotesComponent } from './types/FormCreditNotes.dto';
import { Col, Row } from 'react-bootstrap';
import Input from '../Input/Input';
import CustomButton from '../Buttons/Button';
import CustomTable from '../Table/Table';
import { useState } from 'react';
import { PencilFill, Trash } from 'react-bootstrap-icons';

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
        const creditNote = getValues('creditNote');
        const idInvoiceAffected = getValues('idInvoiceAffected');       
        const total = getValues('totalCreditNote');       
        reset()
        setIndexCreditNote(undefined);
        const isEdit = indexCreditNote !== undefined ? true : false;

        onSubmitHandler({
            creditNote,
            idInvoiceAffected,
            totalCreditNote: total,
            typeInvoice
        },isEdit,indexCreditNote);

    }

    const editCreditNote = (data: ICreditNotesForm, index: number) => {
        setValue('creditNote',data.creditNote);
        setValue('idInvoiceAffected',data.idInvoiceAffected);
        setValue('totalCreditNote',data.totalCreditNote);
        setIndexCreditNote(index);
    } 

    const cancelEditCreditNote = () => {
        reset();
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
                    name='creditNote'
                    required
                    register={register}
                    type='text'
                />
            </Col>
            <Col xs={10} sm={6}>
                <Input 
                    errors={errors}
                    label='Nro Factura Afectada'
                    name='idInvoiceAffected'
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
                    name='totalCreditNote'
                    required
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
            theads={['Nota Credito', 'Nro Factura Afectada','Total','']}
        >
            {creditNotes.map((creditNote, index: number) => (
                <tr key={`${creditNote.creditNote}-${creditNote.idInvoiceAffected}-tr-${index}`}>
                    <td>{creditNote.creditNote}</td>
                    <td>{creditNote.idInvoiceAffected}</td>
                    <td>{creditNote.totalCreditNote}</td>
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