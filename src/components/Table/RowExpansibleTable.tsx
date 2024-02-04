import React from 'react'

export interface IRowExpansibleTable{
    expanded: boolean;  
    children: React.ReactNode;
}


export const RowExpansibleTable: React.FC<IRowExpansibleTable> = React.memo(({expanded, children}) => (
        <tr style={{ display: expanded ? '' : 'none' }}>
            {children}
        </tr>
));

