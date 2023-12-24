import { Outlet } from 'react-router-dom'
import './css/mainLayout.scss';
import {Container, Row, Col} from 'react-bootstrap'
import NavbarComponent from './components/Navbar/Navbar';
import GetResources from './hooks/MainLayout.hooks';
import LoadingComponent from '@main/components/Loading/LoadingComponent';
import { useNavigate } from 'react-router-dom';
import InactivitySession from './components/InactivitySession/InactivitySession';

const MainLayout = () => {


  const navigate = useNavigate()
  const {error,isLoading,resources} = GetResources();
  
  if(isLoading || error) return <LoadingComponent />

  if(error){
    setTimeout(() => {
      navigate('/',{
        replace: true
      });
    },2000)

    localStorage.clear();
  }

  return (
    <Container fluid className='mainContainer'>
      <Row className='full-height'>
        <NavbarComponent resources={resources}/>
        <Col className='full-height full-width'>
          <Outlet />
        </Col>
      </Row>
      <InactivitySession />
    </Container>
  )
}

export default MainLayout;
