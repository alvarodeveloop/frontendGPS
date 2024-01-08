import React from 'react'
import 'react-modern-drawer/dist/index.css'
import { IDrawerCompaniesFilters } from '../types/Companies.dto'
import CustomDrawer from '@main/components/Drawer/CustomDrawer'
import FiltersCompanies from './FiltersCompanies'
import CustomButton from '@main/components/Buttons/Button'
import { Col, Row } from 'react-bootstrap'

const DrawerFilterCompanies: React.FC<IDrawerCompaniesFilters> = ({isOpen,toggleDrawer,estados,dispatch}) => {
  return (
    <CustomDrawer
      isOpen={isOpen}
      title='Filtrar Empresas'
      toggleDrawer={toggleDrawer}
    >
        <FiltersCompanies
          estados={estados}
          dispatch={dispatch}
         />
        <Row className='mt-2'>
            <Col xs={12}>
                <CustomButton 
                    type='button'
                    text='Cancelar'
                    color='secondary'
                    block
                    onClick={toggleDrawer}
                />
            </Col>
        </Row>
    </CustomDrawer>
  )
}

export default DrawerFilterCompanies