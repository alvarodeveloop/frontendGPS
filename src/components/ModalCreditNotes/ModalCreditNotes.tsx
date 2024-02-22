import { Modal } from "react-bootstrap"
import CustomButton from "../Buttons/Button"
import CustomTable from "../Table/Table"
import { IModalCreditNotes } from "./types/ModalCreditNotes.dto"

const ModalCreditNotes: React.FC<IModalCreditNotes> = ({
    creditNotes,
    isOpen,
    onCloseModalHandler,
    typeOperation
}) => {

    const displayTitleHandler = () => {
        if(typeOperation === 0) return 'Notas de Crédito'
        return 'Notas de Debito'
    }
  return (
        <Modal show={isOpen} onHide={onCloseModalHandler}  centered size="lg" className="modalInactividad ">
            <Modal.Header closeButton className='headerModal'>
            <Modal.Title className="titleHeader"><h4>{displayTitleHandler()}</h4></Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <CustomTable
                    theads={['Nota Credito', 'Nro Factura Afectada','Base','Base Excenta']}
                >
                    {creditNotes.map((creditNote, index: number) => (
                        <tr key={`${creditNote.credit_note}-${creditNote.id_invoice_affected}-tr-${index}`}>
                            <td>{creditNote.credit_note}</td>
                            <td>{creditNote.id_invoice_affected}</td>
                            <td>{creditNote.base}</td>
                            <td>{creditNote.base_excenta}</td>
                        </tr>
                    ))}
                </CustomTable>
            </Modal.Body>
            <Modal.Footer>
                <CustomButton
                    type='button' 
                    color="secondary" 
                    onClick={onCloseModalHandler}
                    text='Cerrar'
                />
            </Modal.Footer>
        </Modal>
  )
}

export default ModalCreditNotes