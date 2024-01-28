import React from 'react'
import { Modal } from 'react-bootstrap'
import CustomButton from '@main/components/Buttons/Button'
import { IModalDeleteSaleBookComponent } from './types/ModalDeleteSaleBookComponent.dto'

const ModalDeleteSaleBookComponent: React.FC<IModalDeleteSaleBookComponent> = ({
    deleteRecord,
    deleteFunction,
    isOpenModal,
    onCloseModal,
}) => {
  return (
        <Modal show={isOpenModal} onHide={onCloseModal} centered>
            <Modal.Header closeButton className='headerModalDeleteCompany'>
            <Modal.Title><h4>Anular factura de venta</h4></Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <p className='bodyModalDeleteCompany text-center'>
                    Desea realmente anular la venta <span>{deleteRecord.nroInvoice}</span>?
                </p>
            </Modal.Body>
            <Modal.Footer>
            <CustomButton
                type='button' 
                color="secondary" 
                onClick={onCloseModal}
                text='Cerrar'
            />
            <CustomButton
                type='button' 
                color="main" 
                onClick={() => deleteFunction(deleteRecord.id)}
                text='Eliminar'
            />
            </Modal.Footer>
        </Modal>
  )
}

export default ModalDeleteSaleBookComponent