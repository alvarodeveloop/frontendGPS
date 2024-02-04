import { RenderTooltip } from '@main/utils/tooltip'
import React from 'react'
import { PlusCircle, NodeMinus } from 'react-bootstrap-icons'

export interface IRenderExpansibleRowButton{
    isOpen: boolean
    toggleRow: (param: number) => void 
    index: number
}

const RenderExpansibleRowButton: React.FC<IRenderExpansibleRowButton> = React.memo(({isOpen, toggleRow, index}) => {
    
    const message = isOpen ? 'Haga click para cerrar la fila' : 'Haga click para desplegar la fila';
    
    return <RenderTooltip
        position='top' 
        message={message}
        trigger={['hover','focus']}
    >
        <span onClick={() => toggleRow(index)}>
            {isOpen ? (
                <NodeMinus size={22} color="#115e59" />
            ) : (
                <PlusCircle size={15} color="#115e59" />
            )}
        </span>
    </RenderTooltip>
}) 

export default RenderExpansibleRowButton