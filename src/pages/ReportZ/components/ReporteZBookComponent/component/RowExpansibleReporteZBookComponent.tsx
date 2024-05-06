import React from 'react'

export interface IRowExpansibleReporteZComponent {
  expanded: boolean
  children: React.ReactNode
}

export const RowExpansibleReporteZComponent: React.FC<IRowExpansibleReporteZComponent> =
  React.memo(({ expanded, children }) => (
    <tr style={{ display: expanded ? '' : 'none' }}>{children}</tr>
  ))
