import Input from '@main/components/Input/Input'
import CustomTable from '@main/components/Table/Table'
import { Col, Row } from 'react-bootstrap'
import { IFormCompanyRRLL, IRepresentantesLegalForm } from '../types/Companies.dto'
import { useForm } from 'react-hook-form'
import CustomButton from '@main/components/Buttons/Button'
import { PersonAdd, Trash } from 'react-bootstrap-icons'

const FormCompanyRRLL: React.FC<IFormCompanyRRLL> = ({
    setRepresentanteLegal,
    representantesLegales,
    removeRRLLHandler,
    stepFormHandler,
    cancelToggleDrawer
}) => {

    const {register, formState: { errors, isValid }, watch, reset} = useForm<IRepresentantesLegalForm>({
        mode: 'onBlur'
    })

    const onSubmit= async () => {
        const nombre = watch('nombre_rrll');
        const rif = watch('rif_rrll');       
        setRepresentanteLegal({
            nombre,
            rif
        })

        reset({
            nombre_rrll: '',
            rif_rrll: ''
        })
    }

  return (
    <>
        <Row className='justify-content-center'>
            <Col xs={10} sm={6}>
                <Input 
                    errors={errors}
                    label='Nombre'
                    name='nombre_rrll'
                    required
                    register={register}
                    type='text'
                />
            </Col>
            <Col xs={10} sm={6}>
                <Input 
                    errors={errors}
                    label='Rif'
                    name='rif_rrll'
                    maxLength={10}
                    minLength={10}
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
            theads={['Nombre', 'RIf','']}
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
        <Row className='d-flex d-md-none justify-content-center align'>
            <Col xs={6} className=''>
                <CustomButton 
                    type='button'
                    color='secondary'
                    text='Atrás'
                    block
                    onClick={() => stepFormHandler(1)}
                />
            </Col>
            <Col xs={6}>
                <CustomButton 
                    type='button'
                    color='main'
                    text='Continuar'
                    isDisabled={representantesLegales.length < 1}
                    block
                    onClick={() => stepFormHandler(3)}
                />
            </Col>
            <Col xs={10} className='mt-2'>
                <CustomButton 
                    type='button'
                    color='white'
                    text='Cerrar'
                    block
                    onClick={cancelToggleDrawer}
                />
            </Col>
        </Row>
    </>
    
  )
}

export default FormCompanyRRLL