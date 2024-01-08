import React from 'react'
import 'react-modern-drawer/dist/index.css'
import { IDrawerCompanies } from '../types/Companies.dto'
import FormCompanies from './FormCompanies'
import CustomDrawer from '@main/components/Drawer/CustomDrawer'

const DrawerCompanies: React.FC<IDrawerCompanies> = ({
  isOpen,
  toggleDrawer,
  estados, 
  dispatch, 
  editCompany,
  isOpenDrawer
}) => {
  return (
    <CustomDrawer
      isOpen={isOpen}
      title='Registro de empresas'
      toggleDrawer={toggleDrawer}
    >
        <FormCompanies
          estados={estados}
          dispatch={dispatch}
          editCompany={editCompany}
          isOpenDrawer={isOpenDrawer}
        />
    </CustomDrawer>
  )
}

export default DrawerCompanies