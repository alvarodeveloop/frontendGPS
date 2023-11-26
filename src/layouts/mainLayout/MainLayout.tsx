import { Outlet } from 'react-router-dom'
import './css/mainLayout.scss';
import {Container, Row, Col} from 'react-bootstrap'
import NavbarComponent from './components/Navbar/Navbar';

const MainLayout = () => {

  return (
    <Container fluid className='mainContainer'>
      <Row className='full-height'>
        <NavbarComponent />
        <Col className='full-height full-width'>
          <Outlet />
        </Col>
      </Row>
    </Container>
  )
}

export default MainLayout;
