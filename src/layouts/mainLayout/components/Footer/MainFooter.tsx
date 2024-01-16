import { Col, OverlayTrigger, Row, Tooltip } from 'react-bootstrap'
import './css/MainFooter.scss';
import { useMemo } from 'react';
import { getCurrentDate } from '@main/utils/time';
import { IMainFooter } from './types/MainFooter.dto';

const MainFooter: React.FC<IMainFooter> = ({
  currentCompany,
  toggleModalCompanies
}) => {

  const currentYear = useMemo(() => { 

    return getCurrentDate().getFullYear();
  },[]);

  return (
    <Row className='mainFooter justify-content-between g-0'>
      <OverlayTrigger
        placement={'top'}
        delay={{ show: 100, hide: 400 }}
        overlay={
            <Tooltip style={{position: 'fixed'}}>
              {currentCompany.idPeriod > 0 ? 
                'Haga click para cambiar su empresa o el periodo fiscal' : 
                'No tiene empresas asociadas'
              }
            </Tooltip>
          }
        trigger={['focus','hover']}
      >
          <Col xs={12} md={6} lg={4} className='divCompanyFooter' onClick={toggleModalCompanies}>
              Empresa: {currentCompany.razon_social} - Periodo: {currentCompany.period}
          </Col>
        </OverlayTrigger>
        <Col md={6} lg={8} className='d-none d-md-block divCopiright'>
            @CopyRight {currentYear}
        </Col>
    </Row>
  )
}

export default MainFooter