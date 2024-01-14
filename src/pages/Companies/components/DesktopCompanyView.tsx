import React from 'react'
import { Col, Container,Row } from 'react-bootstrap'
import FiltersCompanies from './FiltersCompanies'
import CustomButton from '@main/components/Buttons/Button'
import CustomTable from '@main/components/Table/Table'
import { ICompaniesDesktopView, ICompaniesTable } from '../types/Companies.dto'
import { PencilFill, XCircle } from 'react-bootstrap-icons'
import { CompaniesActions } from '../reducer/company.actions'
import { RenderTooltip } from '@main/utils/tooltip'
import CustomPagination from '@main/components/Pagination/CustomPagination'

const DesktopCompanyView: React.FC<ICompaniesDesktopView> = ({
    toggleDrawer,
    companies,
    estados,
    dispatch,
    openModalDeleteHandler,
    state,
    handleChangePagination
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
    <Container fluid className='d-none d-md-block'>
        <Row className='justify-content-between mt-4'>
            <Col md={7}>
                <FiltersCompanies 
                    estados={estados}
                    dispatch={dispatch}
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
        <br/>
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
                            <td>
                                <RenderTooltip 
                                    position='top' 
                                    message='Editar'
                                    trigger={['hover','focus']}
                                >
                                    <CustomButton
                                        type='button'
                                        color='secondary'
                                        text={<PencilFill />}
                                        onClick={() => editCompany(company)}
                                    />
                                </RenderTooltip>
                                <RenderTooltip 
                                    position='top' 
                                    message='Eliminar'
                                    trigger={['hover','focus']}
                                >
                                    <CustomButton
                                        type='button'
                                        color='red'
                                        className='actionButtonsTable'
                                        text={<XCircle />}
                                        onClick={() => openModalDeleteHandler({
                                            id: company.id,
                                            razon_social: company.razon_social
                                        })}
                                    />
                                </RenderTooltip>
                            </td>
                        </tr>
                    ))}
                </CustomTable>
            </Col>
        </Row>
        <Row className='justify-content-between'>
            <Col lg={2} md={3} className='text-center'>
                Total de registros: <b>{state.totalCompanies}</b>
            </Col>
            <Col xs={7} md={2} lg={2}>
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

export default DesktopCompanyView