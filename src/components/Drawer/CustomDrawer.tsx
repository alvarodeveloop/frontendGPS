import React, { useMemo } from 'react'
import Drawer from 'react-modern-drawer'
import 'react-modern-drawer/dist/index.css'
import { IDrawerCompanies, IDrawerCustomProperties } from './types/CustomDrawer.dto'
import './css/CustomDrawer.scss';
import { Col, Row } from 'react-bootstrap';
import CustomButton from '../Buttons/Button';
import { ArrowLeftCircleFill } from 'react-bootstrap-icons';


const CustomDrawer: React.FC<IDrawerCompanies> = ({isOpen,toggleDrawer, children, title}) => {

  const customDrawerProperties: IDrawerCustomProperties = useMemo(() => {
    if(window && window.screen.width > 992){
      return {
        orientation : 'right',
        class: 'customDrawerDimentionsDesktop',
        lockScroll: true
      }
    }

    return {
      orientation : 'top',
      class: 'customDrawerDimentionsPhone',
      lockScroll: false
    }
  },[]);

  return (
    <Drawer
        open={isOpen}
        onClose={toggleDrawer}
        direction={customDrawerProperties.orientation}
        className={customDrawerProperties.class} 
        lockBackgroundScroll={customDrawerProperties.lockScroll}
    >

        <Row className='headerDrawer align-items-center g-0'>
          <Col xs={2} sm={2} className='text-center'>
            <CustomButton
              type='button'
              color='transparent'
              text={<ArrowLeftCircleFill size={'30'} />}
              onClick={toggleDrawer}
            />
          </Col>
          <Col xs={10} sm={10} className=''> 
            <h3>{title}</h3>
          </Col>
        </Row>
        <Row className='bodyDrawer g-0'>
          <Col>
            {children}      
          </Col>
        </Row>
          
        
    </Drawer>
  )
}

export default CustomDrawer