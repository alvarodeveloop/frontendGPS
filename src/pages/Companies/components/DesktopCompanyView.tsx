import React from 'react'
import { Col, Container,Row } from 'react-bootstrap'
import FiltersCompanies from './FiltersCompanies'
import CustomButton from '@main/components/Buttons/Button'
import CustomTable from '@main/components/Table/Table'
import { ICompaniesDesktopView } from '../types/Companies.dto'

const DesktopCompanyView: React.FC<ICompaniesDesktopView> = ({
    toggleDrawer,
    companies,
    estados,
}) => {
  return (
    <Container fluid className='d-none d-md-block'>
        <Row className='justify-content-between mt-4'>
            <Col md={7}>
                <FiltersCompanies 
                    estados={estados}
                />
            </Col>
            <Col md={4} className='mt-4'>
                <CustomButton
                    color='main'
                    text='Crear nueva empresa'
                    type='button'
                    block
                    onClick={toggleDrawer} 
                />
            </Col>
        </Row>
        <br/><br/>
        <Row>
            <Col>
                <CustomTable
                    theads={['Razon social','Rif', 'Direccion','Estado','Municipio','']}
                >
                    {companies.map((company, index: number) => (
                        <tr key={`${index}-${company.razon_social}-company`}>
                            <td>{company.razon_social}</td>
                            <td>{company.rif}</td>
                            <td>{company.direccion}</td>
                            <td>{company.estado}</td>
                            <td>{company.municipio}</td>
                            <td></td>
                        </tr>
                    ))}
                </CustomTable>
            </Col>
        </Row>
    </Container>
  )
}

export default DesktopCompanyView