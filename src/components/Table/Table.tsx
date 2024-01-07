import React from 'react'
import { ITable } from './types/Table.dto'
import { Table } from 'react-bootstrap'
import './css/CustomTable.scss'

const CustomTable: React.FC<ITable> = ({
    theads,
    children
}) => {
  return (
    <Table bordered hover>
        <thead className='customHeaderTable'>
            <tr>
                {theads.map((thead, index: number) => (
                    <th key={`${index}-tabla-${thead}`}>{thead}</th>
                ))}
            </tr>
        </thead>
        <tbody className='text-center'>
            {children}
        </tbody>
    </Table>
  )
}

export default CustomTable