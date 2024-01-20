import React from 'react'
import 'react-modern-drawer/dist/index.css'
import CustomDrawer from '@main/components/Drawer/CustomDrawer'
import { IDrawerPurchaseBook } from './types/DrawerPurchaseBook.dto'
import PurchaseBookFormComponent from '../PurchaseFormComponent/PurchaseBookFormComponent'

const DrawerPurchaseBook: React.FC<IDrawerPurchaseBook> = ({
    isOpen,
    toggleDrawer,
    idPeriod,
    dispatchPurchase,
    editPurchase
}) => {
  return (
    <CustomDrawer
      isOpen={isOpen}
      title='Registro de Compras'
      toggleDrawer={toggleDrawer}
    >
        <PurchaseBookFormComponent 
          toggleDrawer={toggleDrawer}
          isOpenDrawer={isOpen}
          idPeriod={idPeriod}
          dispatchPurchase={dispatchPurchase}
          editPurchase={editPurchase}
        />
    </CustomDrawer>
  )
}

export default DrawerPurchaseBook