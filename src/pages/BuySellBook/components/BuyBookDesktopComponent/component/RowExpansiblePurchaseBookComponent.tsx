import React from 'react'

export interface IRowExpansiblePurchaseBookComponent{
    expanded: boolean;  
    children: React.ReactNode;
}

export const RowExpansiblePurchaseBookComponent: React.FC<IRowExpansiblePurchaseBookComponent> = React.memo(({expanded, children}) => (
        <tr style={{ display: expanded ? '' : 'none' }}>
            {children}
        </tr>
));

