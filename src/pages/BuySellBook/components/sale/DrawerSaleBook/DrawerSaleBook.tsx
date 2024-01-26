import React from 'react'
import 'react-modern-drawer/dist/index.css'
import CustomDrawer from '@main/components/Drawer/CustomDrawer'
import { IDrawerSaleBook } from './types/DrawerSaleBook.dto'
import SaleBookFormComponent from '../SaleFormComponent/SaleBookFormComponent'

const DrawerSaleBook: React.FC<IDrawerSaleBook> = ({
    isOpen,
    toggleDrawer,
    idPeriod,
    dispatchSale,
    editSale
}) => {
  return (
    <CustomDrawer
      isOpen={isOpen}
      title='Registro de Compras'
      toggleDrawer={toggleDrawer}
    >
        <SaleBookFormComponent 
          toggleDrawer={toggleDrawer}
          isOpenDrawer={isOpen}
          idPeriod={idPeriod}
          dispatchSale={dispatchSale}
          editSale={editSale}
        />
    </CustomDrawer>
  )
}

export default DrawerSaleBook