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
import { AppState } from '@main/redux-store/appStore';
import { ICompaniesStoreSlice } from '@main/redux-store/companiesSlice/companies.slice.dto';
import { useState } from 'react';
import ModalCompanies from './components/ModalCompanies/ModalCompanies';

const MainLayout = () => {

  const [isOpenModalCompanies, setIsOpenModalCompanies] = useState<boolean>(false);

  const companySelector: ICompaniesStoreSlice = useSelector( (state: AppState) => state.companyReducer);

  const {error,isLoading,resources} = GetResources();
  
  if(isLoading || error) return <LoadingComponent />

  if(error){
    setTimeout(() => {
      closeSession();
    },1350)

    localStorage.clear();
  }

  const toggleModalCompanies = () => {
    setIsOpenModalCompanies(prevState => !prevState);
  }

  return (
    <div className='mainContainer'>
      <NavbarComponent resources={resources}/>
      <Row className='g-0 mainContentDiv'>
        <Col className=''>
          <Outlet />
        </Col>
      </Row>
      <MainFooter 
        toggleModalCompanies={toggleModalCompanies}
        currentCompany={companySelector.currentCompany}
      />
      <InactivitySession />
      <ModalCompanies 
        companies={companySelector.companies}
        isOpen={isOpenModalCompanies}
        toggleModalCompanies={toggleModalCompanies}
        currentCompany={companySelector.currentCompany}
      />
    </div>
  )
}

export default MainLayout;
