import { Outlet } from 'react-router-dom'
import './css/mainLayout.scss';
import {Row, Col} from 'react-bootstrap'
import NavbarComponent from './components/Navbar/Navbar';
import GetResources from './hooks/MainLayout.hooks';
import LoadingComponent from '@main/components/Loading/LoadingComponent';
import InactivitySession from './components/InactivitySession/InactivitySession';
import MainFooter from './components/Footer/MainFooter';
import { closeSession } from '@main/utils/session.functions';

const MainLayout = () => {

  const {error,isLoading,resources} = GetResources();
  
  if(isLoading || error) return <LoadingComponent />

  if(error){
    setTimeout(() => {
      closeSession();
    },1350)

    localStorage.clear();
  }

  return (
    <div className='mainContainer'>
      <NavbarComponent resources={resources}/>
      <Row className='g-0 mainContentDiv'>
        <Col className=''>
          <Outlet />
        </Col>
      </Row>
      <MainFooter />
      <InactivitySession />
    </div>
  )
}

export default MainLayout;
