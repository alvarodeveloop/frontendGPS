import { AppState } from '@main/redux-store/appStore'
import { ICompaniesStoreSlice } from '@main/redux-store/companiesSlice/companies.slice.dto'
import { Col, Container, Row } from 'react-bootstrap'
import { useSelector } from 'react-redux'
import CustomBreadcrumbs from '@main/components/Breadcrumbs/CustomBreadcrumbs'
import ReporteZBookComponent from './components/ReporteZBookComponent/ReporteZBookComponent'

export const ReportZ = () => {
  const companySelector: ICompaniesStoreSlice = useSelector(
    (state: AppState) => state.companyReducer
  )

  return (
    <Container fluid>
      <Row>
        <Col>
          <CustomBreadcrumbs items={['Contaduria', 'Reporte Z']} />
        </Col>
      </Row>
      <Row className="mt-4">
        <Col>
          <ReporteZBookComponent
            idPeriod={companySelector.currentCompany.idPeriod}
            typeOperation={1}
          />
        </Col>
      </Row>
    </Container>
  )
}
