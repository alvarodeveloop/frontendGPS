import React from 'react'
import { ICustomTabs } from './css/types/CustomTabs.dto'
import { Tabs } from 'react-bootstrap'
import './css/CustomTabs.scss'

const CustomTabs: React.FC<ICustomTabs> = ({
    children,
    defaultActiveKey,
    fill,
    id,
    className
}) => {
  return (
    <Tabs
        defaultActiveKey={defaultActiveKey}
        id={id}
        className={`mb-3 ${className} customTabsItems`}
        fill={fill}
    >
        {children}
    </Tabs>
  )
}

export default CustomTabs