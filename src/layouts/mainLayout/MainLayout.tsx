import { Outlet } from 'react-router-dom'
import './css/mainLayout.scss';
import {Row, Col} from 'react-bootstrap'
import NavbarComponent from './components/Navbar/Navbar';
import GetResources from './hooks/MainLayout.hooks';
import LoadingComponent from '@main/components/Loading/LoadingComponent';
import InactivitySession from './components/InactivitySession/InactivitySession';
import MainFooter from './components/Footer/MainFooter';
import { closeSession } from '@main/utils/session.functions';
import { useSelector } from 'react-redux';
import AppStore from '@main/redux-store/appStore';
import { ICompaniesStoreSlice } from '@main/redux-store/companiesSlice/companies.slice.dto';

const MainLayout = () => {

  const companySelector: ICompaniesStoreSlice = useSelector(AppStore.getState).companyReducer;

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
      <Row className='g-0'>
        <Col className=''>
          <Outlet />
        </Col>
      </Row>
      <InactivitySession />
      <MainFooter 
        companies={companySelector.companies}
        currentCompany={companySelector.currentCompany}
      />
    </div>
  )
}

export default MainLayout;
