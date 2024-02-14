import Input from '@main/components/Input/Input'
import CustomTable from '@main/components/Table/Table'
import { Col, Row } from 'react-bootstrap'
import { ICompanyFormPeriod, ICompanyPeriod } from '../types/Companies.dto'
import { useForm } from 'react-hook-form'
import CustomButton from '@main/components/Buttons/Button'
import { BuildingAdd, PencilFill, Trash } from 'react-bootstrap-icons'
import { useEffect, useState } from 'react'

const FormCompanyPeriodFiscal: React.FC<ICompanyFormPeriod> = ({
    periodFiscal,
    removePeriodFiscalHandler,
    setPeriodFiscalHandler,
    stepFormHandler,
    isSubmittingPrincipalForm,
    isValidPrincipalForm,
    cancelToggleDrawer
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
    },[editPeriod,reset]);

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
            <Col xs={10} sm={6} lg={4}>
                <Input 
                    errors={errors}
                    label='Ejercicio'
                    name='period'
                    required
                    maxLength={4}
                    minLength={4}
                    register={register}
                    type='number'
                    customErrorMessage='Permitido máximo 4 caracteres'
                />
            </Col>
        </Row>
        <Row className='justify-content-center mzt-2 mb-2'>
            <Col xs={10} sm={6} lg={3}>
                <CustomButton 
                    type='button'
                    color='secondary'
                    text={ editPeriod ? "Modificar" : "Agregar" }
                    block
                    isDisabled={!isValid}
                    onClick={onSubmit}
                />
            </Col>
            {editPeriod && (
                <Col xs={10} sm={6} lg={3}>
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
            theads={['Ejercicio','']}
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
        <Row className='d-flex d-md-none justify-content-center'>
            <Col xs={6} lg={6} className=''>
                <CustomButton 
                    color='secondary'
                    text='Atrás'
                    type='button'
                    block
                    onClick={() => stepFormHandler(2)}
                />
            </Col>
            <Col xs={6} lg={6}>
                <CustomButton 
                    color='main'
                    text={<span>Guardar <BuildingAdd /> </span>}
                    type='submit'
                    block
                    isDisabled={!isValidPrincipalForm || isSubmittingPrincipalForm}
                    isLoading={isValidPrincipalForm && isSubmittingPrincipalForm}
                />
            </Col>
            <Col xs={10} className='mt-2 mt-lg-0'>
                <CustomButton 
                    color='white'
                    text='Cerrar'
                    type='button'
                    block
                    onClick={cancelToggleDrawer}
                />
            </Col>
        </Row>
    </>
    
  )
}

export default FormCompanyPeriodFiscal