import React from 'react'
import { Modal } from 'react-bootstrap'
import CustomButton from '@main/components/Buttons/Button'
import { IModalDeletePurchaseBookComponent } from './types/ModalDeletePurchaseBookComponent.dto'

const ModalDeletePurchaseBookComponent: React.FC<IModalDeletePurchaseBookComponent> = ({
    deleteRecord,
    deleteFunction,
    isOpenModal,
    onCloseModal,
}) => {
  return (
        <Modal show={isOpenModal} onHide={onCloseModal} centered>
            <Modal.Header closeButton className='headerModalDeleteCompany'>
            <Modal.Title><h4>Remover Compra</h4></Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <p className='bodyModalDeleteCompany text-center'>
                    Desea realmente remover la compra <span>{deleteRecord.nroInvoice}</span>?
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

export default ModalDeletePurchaseBookComponent