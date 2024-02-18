import React from 'react'
import { Accordion, Col, Container, Dropdown, DropdownButton, Row } from 'react-bootstrap'
import { ICompaniesMobileView, ICompaniesTable } from '../types/Companies.dto'
import CustomPagination from '@main/components/Pagination/CustomPagination'
import CustomButton from '@main/components/Buttons/Button'
import { PencilFill, XCircle } from 'react-bootstrap-icons'
import { CompaniesActions } from '../reducer/company.actions'

const MobileCompanyView: React.FC<ICompaniesMobileView> = ({
    toggleDrawer,
    toggleDrawerFilter,
    handleChangePagination,
    state,
    dispatch,
    openModalDeleteHandler
}) => {

    const editCompany = (company: ICompaniesTable) => {
        dispatch({
            type: CompaniesActions.EDIT_COMPANY,
            payload: {
                editCompany: company
            }
        })
    }

  return (
    <Container fluid className='d-md-none companyMobileMainContainer'>
        <Row className='justify-content-center d-md-none'>
            <Col xs={10} className='mt-4'>
                <DropdownButton className='applyActionsMobileButton' title="Acciones">
                    <Dropdown.Item onClick={toggleDrawer}>Crear Empresa</Dropdown.Item>
                    <Dropdown.Divider />
                    <Dropdown.Item onClick={toggleDrawerFilter}>Aplicar filtros</Dropdown.Item>
                </DropdownButton>
            </Col>
        </Row>
        <Row className='justify-content-center mt-4'>
            <Col xs={10}>
                <Accordion defaultActiveKey="0">
                    {state.companies.map((company, index: number) => (
                            <Accordion.Item className='accordionCompany' eventKey={index.toString()} key={`${index}-${company.razon_social}`}>
                            <Accordion.Header className='headerCompanyAccordion'>
                                {company.razon_social}
                            </Accordion.Header>
                            <Accordion.Body className='accordionCompanyBody'>
                                <Row>
                                    <Col className='text-center'>
                                        <p className='labelInfoAccordion'>Rif</p>
                                        {company.rif}
                                    </Col>
                                    <Col className='text-center'>
                                        <p className='labelInfoAccordion'>Direccion</p>
                                        {company.direccion}
                                    </Col>
                                </Row>
                                <Row className='mt-4'>
                                    <Col className='text-center'>
                                        <p className='labelInfoAccordion'>Estado</p>
                                        {company.estado}
                                    </Col>
                                    <Col className='text-center'>
                                        <p className='labelInfoAccordion'>Municipio</p>
                                        {company.municipio}
                                    </Col>
                                </Row>
                                <Row className='mt-4 justify-content-center'>
                                    <Col xs={10}>
                                        <CustomButton
                                            type='button'
                                            color='secondary'
                                            text={<span>Editar <PencilFill /></span>}
                                            onClick={() => editCompany(company)}
                                            block
                                        />
                                    </Col>
                                    <Col xs={10}>
                                        <CustomButton
                                            type='button'
                                            color='red'
                                            text={<span>Eliminar <XCircle /></span>}
                                            onClick={() => openModalDeleteHandler({
                                                id: company.id,
                                                razon_social: company.razon_social
                                            })}
                                            block
                                        />
                                    </Col>
                                </Row>
                            </Accordion.Body>
                        </Accordion.Item>
                    ))}
                </Accordion>
            </Col>
        </Row>
        <Row className='mt-4'>
            <Col className='d-flex justify-content-center'>
                <CustomPagination 
                    limit={state.companyFilters.limit as number}
                    onPageChange={handleChangePagination}
                    totalRecords={state.totalCompanies}
                    currentPage={state.companyFilters.offset as number}
                />
            </Col>
        </Row>
    </Container>
  )
}

export default MobileCompanyView