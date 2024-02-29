import { ILastMonthRecords } from "@main/pages/BuySellBook/types/BuySellBook.dto";

export interface ICreditNotesData{
    credit_note: string;
    id_invoice_affected: string;
    base: number;
    base_excenta?: number;
    typeInvoice: number;
}

export interface ICreditNotesForm{
    credit_note: string;
    id_invoice_affected: string;
    typeInvoice: number;
    base: number;
    base_excenta?: number;
    alicuota: number;
    tax_iva: number;
    retained_iva: number;
    percentage_retained_iva: number;
    voucher: string;
    igtf: number;
    total: number;
}

export interface IFormCreditNotesComponent{
    creditNotes: ICreditNotesForm[],
    onSubmitHandler: (param: ICreditNotesForm, isEdit: boolean, index?: number) => void;
    removeCreditNoteHandler: (param: number, typeOperation? : number) => void;
    typeInvoice: number; //0 credito | 1 debito
    isSpecial: number; //0 ordinario | 1 especial
    lastMonthRecords: ILastMonthRecords[]
}

export interface IcalculateDiffAmountNoteResult{
    currentBase: number;
    exceptAmount: number;
}

export interface IExistNoteToUpdate {
    incomeChange: ICreditNotesData[] 
    indexSelected: number
}