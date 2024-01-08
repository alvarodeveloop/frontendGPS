import React from 'react'
import { Modal } from 'react-bootstrap'
import { IModalDeleteCompany } from '../types/Companies.dto'
import CustomButton from '@main/components/Buttons/Button'

const ModalDeleteCompany: React.FC<IModalDeleteCompany> = ({
    deleteCompany,
    deleteCompanyFunction,
    isOpenModal,
    onCloseModal
}) => {
  return (
        <Modal show={isOpenModal} onHide={onCloseModal} centered>
            <Modal.Header closeButton className='headerModalDeleteCompany'>
            <Modal.Title><h4>Remover Empresa</h4></Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <p className='bodyModalDeleteCompany text-center'>
                    Desea realmente remover la empresa <span>{deleteCompany.razon_social}</span>?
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
                onClick={deleteCompanyFunction}
                text='Eliminar'
            />
            </Modal.Footer>
        </Modal>
  )
}

export default ModalDeleteCompany