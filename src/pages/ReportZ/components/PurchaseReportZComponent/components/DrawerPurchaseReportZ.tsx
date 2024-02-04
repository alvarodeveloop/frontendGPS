import React from 'react'
import 'react-modern-drawer/dist/index.css'
import CustomDrawer from '@main/components/Drawer/CustomDrawer'
import { IDrawerPurchaseReportZ } from '../types/PurchaseReportZComponent.dto'
import PurchaseReportZFormComponent from './PurchaseReportZFormComponent'

const DrawerPurchaseReportZ: React.FC<IDrawerPurchaseReportZ> = ({
    isOpen,
    toggleDrawer,
    dispatchPurchase,
    editPurchase
}) => {
  return (
    <CustomDrawer
      isOpen={isOpen}
      title='Registro de Compras'
      toggleDrawer={toggleDrawer}
    >
        <PurchaseReportZFormComponent
          toggleDrawer={toggleDrawer}
          isOpenDrawer={isOpen}
          dispatchPurchase={dispatchPurchase}
          editPurchase={editPurchase}
        />
    </CustomDrawer>
  )
}

export default DrawerPurchaseReportZ