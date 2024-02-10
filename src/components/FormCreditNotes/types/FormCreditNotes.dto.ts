export interface ICreditNotesData{
    creditNote: string;
    idInvoiceAffected: number;
    totalCreditNote: number;
    typeInvoice: number;
}

export interface ICreditNotesForm{
    creditNote: string;
    idInvoiceAffected: number;
    totalCreditNote: number;
    typeInvoice: number;
}

export interface IFormCreditNotesComponent{
    creditNotes: ICreditNotesData[],
    onSubmitHandler: (param: ICreditNotesForm, isEdit: boolean, index?: number) => void;
    removeCreditNoteHandler: (param: number) => void;
    typeInvoice: number; //0 credito | 1 debito
}