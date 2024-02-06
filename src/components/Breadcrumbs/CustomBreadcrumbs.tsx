import React from 'react'
import { Breadcrumb } from 'react-bootstrap'
import { ICustomBreadcrumbsDto } from './types/CustomBreadcrumbs.dto'
import styles from './css/CustomBreadcrumps.module.scss';

const CustomBreadcrumbs: React.FC<ICustomBreadcrumbsDto> = ({
    items
}) => {
  return (
    <Breadcrumb>
        {items.map((item,index: number) => {
            if((index + 1) === items.length){
                return <Breadcrumb.Item
                  className={styles.activeBreadCrump} 
                  as={'span'} 
                  active 
                  key={`${item}-${index}-breadcrump`}>
                    {item}
                </Breadcrumb.Item>
            }
            return <Breadcrumb.Item
              className={styles.basicBreadCrump}
              as={'span'} 
               key={`${item}-${index}-breadcrump`}>
              {item}
              </Breadcrumb.Item>
        })}
    </Breadcrumb>
  )
}

export default CustomBreadcrumbs