import { Col, Row } from 'react-bootstrap'
import './css/MainFooter.scss';
import { useMemo } from 'react';
import { getCurrentDate } from '@main/utils/time';

const MainFooter = () => {

  const currentYear = useMemo(() => { 

    return getCurrentDate().getFullYear();
  },[]);

  return (
    <Row className='mainFooter justify-content-between g-0'>
        <Col md={6} lg={8} className='d-none d-md-block divCopiright'>
            @CopyRight {currentYear}
        </Col>
    </Row>
  )
}

export default MainFooter