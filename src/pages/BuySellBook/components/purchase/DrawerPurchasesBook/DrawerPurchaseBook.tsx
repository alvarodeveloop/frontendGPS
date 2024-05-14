import React, { useMemo } from 'react'
import 'react-modern-drawer/dist/index.css'
import CustomDrawer from '@main/components/Drawer/CustomDrawer'
import { IDrawerPurchaseBook } from './types/DrawerPurchaseBook.dto'
import PurchaseBookFormComponent from '../PurchaseFormComponent/PurchaseBookFormComponent'
import { getTypeWord } from '@main/pages/BuySellBook/hooks/getReducer.hook'

const DrawerPurchaseBook: React.FC<IDrawerPurchaseBook> = ({
  isOpen,
  toggleDrawer,
  dispatchPurchase,
  editPurchase,
  lastMonthRecords,
  typeOperation,
}) => {
  const word = useMemo(() => {
    return getTypeWord(typeOperation)
  }, [typeOperation])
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
          typeOperation={typeOperation}
        />
      )}
    </CustomDrawer>
  )
}

export default DrawerPurchaseBook
