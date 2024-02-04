import { Modal } from "react-bootstrap"
import CustomButton from "../Buttons/Button"
import { IModalDelete } from "./types/ModalDelete.types"

const ModalDelete: React.FC<IModalDelete> = ({
    idDelete,
    title,
    deleteFunction,
    isOpenModal,
    onCloseModal,
}) => {
  return (
        <Modal show={isOpenModal} onHide={onCloseModal} centered>
            <Modal.Header closeButton className='headerModalDeleteCompany'>
            <Modal.Title><h4>{title}</h4></Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <p className='bodyModalDeleteCompany text-center'>
                    Desea realmente anular este registro?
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
                onClick={() => deleteFunction(idDelete)}
                text='Eliminar'
            />
            </Modal.Footer>
        </Modal>
  )
}

export default ModalDelete