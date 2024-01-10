import Input from '@main/components/Input/Input'
import CustomTable from '@main/components/Table/Table'
import { Col, Row } from 'react-bootstrap'
import { ICompanyPeriodFiscal, IFormCompanyRRLL, IRepresentantesLegalForm } from '../types/Companies.dto'
import { useForm } from 'react-hook-form'
import CustomButton from '@main/components/Buttons/Button'
import { PersonAdd, Trash } from 'react-bootstrap-icons'

const FormCompanyPeriodFiscal: React.FC<IFormCompanyRRLL> = ({
    setRepresentanteLegal,
    representantesLegales,
    removeRRLLHandler
}) => {

    const {register, formState: { errors, isValid }, watch, reset} = useForm<ICompanyPeriodFiscal>({
        mode: 'onBlur'
    })

    const onSubmit= async () => {
        const period = watch('period');
        setRepresentanteLegal({
            nombre,
            rif
        })

        reset({
            period: '',
        })
    }

  return (
    <>
        <Row className='justify-content-center'>
            <Col xs={12} md={6} lg={6}>
                <Input 
                    errors={errors}
                    label='Periodo'
                    name='period'
                    required
                    max={4}
                    register={register}
                    type='text'
                />
            </Col>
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
        </Row>
        <Row className='justify-content-center mt-2 mb-2'>
            
        </Row>
        <CustomTable
            theads={['RIf', 'Nombre','']}
        >
            {representantesLegales.map((rrll, index: number) => (
                <tr key={`rrll-tr-${index}`}>
                    <td>{rrll.nombre}</td>
                    <td>{rrll.rif}</td>
                    <td>
                        <CustomButton
                            type='button'
                            color='red'
                            className='actionButtonsTable'
                            text={<Trash />}
                            onClick={() => removeRRLLHandler(rrll)}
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