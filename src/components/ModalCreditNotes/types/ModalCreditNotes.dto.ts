import { ICreditNotesData } from "@main/components/FormCreditNotes/types/FormCreditNotes.dto"

export interface IModalCreditNotes{
    isOpen: boolean
    creditNotes : ICreditNotesData[],
    typeOperation: number,
    onCloseModalHandler: () => void
}