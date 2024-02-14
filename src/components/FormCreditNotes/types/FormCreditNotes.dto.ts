export interface ICreditNotesData{
    credit_note: string;
    id_invoice_affected: number;
    total: number;
    typeInvoice: number;
}

export interface ICreditNotesForm{
    credit_note: string;
    id_invoice_affected: number;
    total: number;
    typeInvoice: number;
}

export interface IFormCreditNotesComponent{
    creditNotes: ICreditNotesData[],
    onSubmitHandler: (param: ICreditNotesForm, isEdit: boolean, index?: number) => void;
    removeCreditNoteHandler: (param: number) => void;
    typeInvoice: number; //0 credito | 1 debito
}