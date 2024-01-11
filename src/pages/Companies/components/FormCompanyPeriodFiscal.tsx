import Input from '@main/components/Input/Input'
import CustomTable from '@main/components/Table/Table'
import { Col, Row } from 'react-bootstrap'
import { ICompanyFormPeriod, ICompanyPeriod } from '../types/Companies.dto'
import { useForm } from 'react-hook-form'
import CustomButton from '@main/components/Buttons/Button'
import { PencilFill, Trash } from 'react-bootstrap-icons'
import { useEffect, useState } from 'react'

const FormCompanyPeriodFiscal: React.FC<ICompanyFormPeriod> = ({
    periodFiscal,
    removePeriodFiscalHandler,
    setPeriodFiscalHandler
}) => {

    const [editPeriod, setEditPeriod] = useState< ICompanyPeriod & {index: number} | null>(null);

    const {register, formState: { errors, isValid }, watch, reset} = useForm<ICompanyPeriod>({
        mode: 'onBlur'
    })

    useEffect(() => {
        if(editPeriod){
            reset({
                period: editPeriod.period
            });
        }else{
            reset({
                period: ''
            })
        }
    },[editPeriod]);

    const onSubmit= async () => {

        const period = watch('period');
        if(editPeriod){
            setPeriodFiscalHandler({
                id: editPeriod.id,
                period,
                id_empresa: editPeriod.id_empresa
            },true, editPeriod.index)

            setEditPeriod(null);
        }else{
            setPeriodFiscalHandler({
                period,
            })

            reset({
                period: '',
            })
        }

    }

    const editPeriodHandler = (editPeriodRegister: ICompanyPeriod, index: number) =>{
        setEditPeriod({...editPeriodRegister, index});
    }

    const customRemovePeriodHandler = (period: ICompanyPeriod) => {
        if(watch('period') === period.period && editPeriod){
            setEditPeriod(null);
        }

        removePeriodFiscalHandler(period);
    }

    const cancelEditPeriod = () => {
        setEditPeriod(null);
    }

  return (
    <>
        <Row className='justify-content-center align-items-center'>
            <Col xs={12} md={6} lg={4}>
                <Input 
                    errors={errors}
                    label='Agregar'
                    name='period'
                    required
                    maxLength={4}
                    register={register}
                    type='number'
                />
            </Col>
        </Row>
        <Row className='justify-content-center mt-2 mb-2'>
            <Col xs={10} md={6} lg={3}>
                <CustomButton 
                    type='button'
                    color='secondary'
                    text={'Periodo'}
                    block
                    isDisabled={!isValid}
                    onClick={onSubmit}
                />
            </Col>
            {editPeriod && (
                <Col xs={10} md={6} lg={3}>
                    <CustomButton 
                        type='button'
                        block
                        color='red'
                        text={'Cancelar'}
                        onClick={cancelEditPeriod}
                    />
                </Col>
            )}
        </Row>
        <CustomTable
            theads={['Periodo','']}
        >
            {periodFiscal.map((periodFiscal, index: number) => (
                <tr key={`periodFiscal-tr-${index}`}>
                    <td>{periodFiscal.period}</td>
                    <td>
                        <CustomButton
                            type='button'
                            color='secondary'
                            className=''
                            text={<PencilFill />}
                            onClick={() => editPeriodHandler(periodFiscal, index)}
                            size='sm'
                        />
                        <CustomButton
                            type='button'
                            color='red'
                            className='actionButtonsTable'
                            text={<Trash />}
                            onClick={() => customRemovePeriodHandler(periodFiscal)}
                            size='sm'
                        />
                    </td>
                </tr>
            ))}
        </CustomTable>
    </>
    
  )
}

export default FormCompanyPeriodFiscal