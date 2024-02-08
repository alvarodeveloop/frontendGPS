import React from 'react'
import 'react-modern-drawer/dist/index.css'
import CustomDrawer from '@main/components/Drawer/CustomDrawer'
import { IDrawerSaleReportZ } from '../types/SaleReportZComponent.dto'
import SaleReportZFormComponent from './SaleReportZFormComponent'

const DrawerSaleReportZ: React.FC<IDrawerSaleReportZ> = ({
    isOpen,
    toggleDrawer,
    dispatchSale,
    editSale
}) => {
  return (
    <CustomDrawer
      isOpen={isOpen}
      title='Registro de Ventas'
      toggleDrawer={toggleDrawer}
    >
        <SaleReportZFormComponent
          toggleDrawer={toggleDrawer}
          isOpenDrawer={isOpen}
          dispatchSale={dispatchSale}
          editSale={editSale}
        />
    </CustomDrawer>
  )
}

export default DrawerSaleReportZ