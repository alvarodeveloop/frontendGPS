import Input from '@main/components/Input/Input'
import CustomTable from '@main/components/Table/Table'
import { Col, Row } from 'react-bootstrap'
import { IFormCompanyRRLL, IRepresentantesLegal } from '../types/Companies.dto'
import { useForm } from 'react-hook-form'
import CustomButton from '@main/components/Buttons/Button'
import { PersonAdd, Trash } from 'react-bootstrap-icons'

const FormCompanyRRLL: React.FC<IFormCompanyRRLL> = ({
    setRepresentanteLegal,
    representantesLegales,
    removeRRLLHandler
}) => {

    const {register, formState: { errors, isValid }, watch, reset} = useForm<IRepresentantesLegal>()

    const onSubmit= async () => {
        const nombre = watch('nombre');
        const rif = watch('rif');       
        setRepresentanteLegal({
            nombre,
            rif
        })

        reset()
    }

  return (
    <>
        <Row className=''>
            <Col xs={12} md={6} lg={6}>
                <Input 
                    errors={errors}
                    label='Nombre'
                    name='nombre'
                    required
                    register={register}
                    type='text'
                />
            </Col>
            <Col xs={12} md={6} lg={6}>
                <Input 
                    errors={errors}
                    label='Rif'
                    name='rif'
                    required
                    register={register}
                    type='text'
                />
            </Col>
        </Row>
        <Row className='justify-content-center mt-2 mb-2'>
            <Col xs={10} md={6} lg={3}>
                <CustomButton 
                    type='button'
                    color='secondary'
                    text={<span>Agregar R.L <PersonAdd /></span>}
                    block
                    isDisabled={!isValid}
                    onClick={onSubmit}
                />
            </Col>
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

export default FormCompanyRRLL