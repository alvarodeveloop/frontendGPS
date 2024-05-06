import React, { useMemo } from 'react'
import 'react-modern-drawer/dist/index.css'
import CustomDrawer from '@main/components/Drawer/CustomDrawer'
import { IDrawerReporteZBook } from './types/DrawerReporteZBook.dto'
import ReporteZBookFormComponent from '../ReporteZFormComponent/ReporteZBookFormComponent'

const DrawerReporteZBook: React.FC<IDrawerReporteZBook> = ({
  isOpen,
  toggleDrawer,
  isPurchase,
  dispatchInvoice,
  editInvoice,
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
        <ReporteZBookFormComponent
          toggleDrawer={toggleDrawer}
          isOpenDrawer={isOpen}
          dispatchInvoice={dispatchInvoice}
          editInvoice={editInvoice}
          isPurchase={isPurchase}
        />
      )}
    </CustomDrawer>
  )
}

export default DrawerReporteZBook
