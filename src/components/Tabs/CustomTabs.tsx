import React from 'react'
import { ICustomTabs } from './CustomTabs.dto'
import { Tabs } from 'react-bootstrap'
import './CustomTabs.scss'

const CustomTabs: React.FC<ICustomTabs> = ({
    children,
    defaultActiveKey,
    fill,
    id,
    className,
    activeKey,
    onSelect
}) => {
  return (
    <Tabs
        defaultActiveKey={defaultActiveKey}
        id={id}
        className={`mb-3 ${className} customTabsItems`}
        fill={fill}
        activeKey={activeKey}
        onSelect={onSelect}
    >
        {children}
    </Tabs>
  )
}

export default CustomTabs