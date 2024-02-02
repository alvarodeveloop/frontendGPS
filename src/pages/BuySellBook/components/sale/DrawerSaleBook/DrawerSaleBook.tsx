import React from 'react'
import 'react-modern-drawer/dist/index.css'
import CustomDrawer from '@main/components/Drawer/CustomDrawer'
import { IDrawerSaleBook } from './types/DrawerSaleBook.dto'
import SaleBookFormComponent from '../SaleFormComponent/SaleBookFormComponent'

const DrawerSaleBook: React.FC<IDrawerSaleBook> = ({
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
        <SaleBookFormComponent 
          toggleDrawer={toggleDrawer}
          isOpenDrawer={isOpen}
          dispatchSale={dispatchSale}
          editSale={editSale}
        />
    </CustomDrawer>
  )
}

export default DrawerSaleBook