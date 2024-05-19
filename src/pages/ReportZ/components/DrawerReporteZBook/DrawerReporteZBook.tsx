import React, { useMemo } from 'react'
import 'react-modern-drawer/dist/index.css'
import CustomDrawer from '@main/components/Drawer/CustomDrawer'
import { IDrawerReporteZBook } from './types/DrawerReporteZBook.dto'
import ReporteZBookFormComponent from '../ReporteZFormComponent/ReporteZBookFormComponent'

const DrawerReporteZBook: React.FC<IDrawerReporteZBook> = ({
  isOpen,
  toggleDrawer,
  typeOperation,
  dispatchInvoice,
  editInvoice,
}) => {
  const word = useMemo(() => {
    return typeOperation === 0 ? 'Compras' : 'Ventas'
  }, [typeOperation])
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
          typeOperation={typeOperation}
        />
      )}
    </CustomDrawer>
  )
}

export default DrawerReporteZBook
