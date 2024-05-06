import React, { useMemo } from 'react'
import 'react-modern-drawer/dist/index.css'
import CustomDrawer from '@main/components/Drawer/CustomDrawer'
import { IDrawerPurchaseBook } from './types/DrawerPurchaseBook.dto'
import PurchaseBookFormComponent from '../PurchaseFormComponent/PurchaseBookFormComponent'

const DrawerPurchaseBook: React.FC<IDrawerPurchaseBook> = ({
  isOpen,
  toggleDrawer,
  dispatchPurchase,
  editPurchase,
  lastMonthRecords,
  isPurchase,
}) => {
  const word = useMemo(() => {
    return isPurchase ? 'Compras' : 'Ventas'
  }, [isPurchase])
  return (
    <CustomDrawer
      isOpen={isOpen}
      title={`Registro de ${word}`}
      toggleDrawer={toggleDrawer}
    >
      {isOpen && (
        <PurchaseBookFormComponent
          toggleDrawer={toggleDrawer}
          isOpenDrawer={isOpen}
          dispatchPurchase={dispatchPurchase}
          editPurchase={editPurchase}
          lastMonthRecords={lastMonthRecords}
          isPurchase={isPurchase}
        />
      )}
    </CustomDrawer>
  )
}

export default DrawerPurchaseBook
