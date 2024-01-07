import React from 'react'
import { Col, Container, Dropdown, DropdownButton, Row } from 'react-bootstrap'
import { ICompaniesMobileView } from '../types/Companies.dto'

const MobileCompanyView: React.FC<ICompaniesMobileView> = ({
    toggleDrawer,
    toggleDrawerFilter
}) => {
  return (
    <Container fluid className='d-md-none'>
        <Row className='justify-content-center d-md-none'>
            <Col xs={10} className='mt-4'>
                <DropdownButton className='applyActionsMobileButton' title="Acciones">
                    <Dropdown.Item onClick={toggleDrawer}>Crear Empresa</Dropdown.Item>
                    <Dropdown.Item onClick={toggleDrawerFilter}>Aplicar filtros</Dropdown.Item>
                </DropdownButton>
            </Col>
        </Row>
    </Container>
  )
}

export default MobileCompanyView