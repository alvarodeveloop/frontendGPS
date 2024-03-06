import { formatNumbersWithDecimas } from "@main/utils/numbers";
import { ICreditNotesData, ICreditNotesForm, IExistNoteToUpdate, IcalculateDiffAmountNoteResult } from "../types/FormCreditNotes.dto";
const actualIdInvoice = 'Actual'

/**
 * Funcion para saber cual es la diff de la nota de credito o debito
 * con respecto al cambio que sufrio
 * 
 * @param { ICreditNotesData } incomeNote 
 * @param { ICreditNotesData } currentNote 
 * @returns { number } 0 no sufrio cambios | 1 por id de la factura | 2 por el monto de la nota
 */
export const getTypeUpdateCreditNote = (incomeNote: ICreditNotesData, currentNote: ICreditNotesData) => {
    if(
        incomeNote.id_invoice_affected !== currentNote.id_invoice_affected
    )
        return 1
    
    if(
        Number(incomeNote.base) !== Number(currentNote.base) || 
        Number(incomeNote.base_excenta) !== Number(currentNote.base_excenta)
    )
        return 2;

    return 0;
}

/**
 * Funcion que calcula el ajuste del monto de la factura en base al cambio en el monto
 * de la nota que sufrio en el proceso de modificacion
 * 
 * @param { ICreditNotesData } incomeNote 
 * @param { ICreditNotesData } currentNote 
 * @param { boolean } isCredit 
 * @param { number } exceptAmount 
 * @param { number } currentBase 
 * @returns { IcalculateDiffAmountNoteResult }
 */
export const calculateDiffAmountNoteByUpdate = (
    incomeNote: ICreditNotesData, 
    currentNote: ICreditNotesData,
    isCredit: boolean,
    exceptAmount: number,
    currentBase: number
): IcalculateDiffAmountNoteResult => {
    const diffBase = Number(currentNote.base) - Number(incomeNote.base);
    const diffExcemptBase = Number(currentNote.base_excenta) - Number(incomeNote.base_excenta);
    
    if(isCredit){
        if(diffBase < 0) currentBase-= (diffBase * -1);
        if(diffBase > 0) currentBase+= diffBase;
        if(diffExcemptBase < 0) exceptAmount-= (diffExcemptBase * -1);
        if(diffExcemptBase > 0) exceptAmount+= diffExcemptBase;
    }else{
        if(diffBase < 0) currentBase+= (diffBase * -1);
        if(diffBase > 0) currentBase-= diffBase;
        if(diffExcemptBase < 0) exceptAmount+= (diffExcemptBase * -1);
        if(diffExcemptBase > 0) exceptAmount-= diffExcemptBase;
    }

    return {
        currentBase, 
        exceptAmount
    }
                
}


/**
 * Funcion para remover a la factura el monto de la nota que se esta eliminando
 * @param { ICreditNotesData }incomeNote 
 * @param { boolean } isCredit 
 * @param { number } exceptAmount 
 * @param { number } currentBase 
 * @returns { IcalculateDiffAmountNoteResult }
 */
export const removeAmountToInvoiceByOutcomingNote = (
    outcomeNote: ICreditNotesData, 
    isCredit: boolean,
    exceptAmount: number,
    currentBase: number
): IcalculateDiffAmountNoteResult => {
   if(isCredit){
        currentBase+= +outcomeNote.base;
        exceptAmount+= Number(outcomeNote.base_excenta);
    }else{
        currentBase-= +outcomeNote.base;
        exceptAmount-= Number(outcomeNote.base_excenta);
    }
    debugger
    return {
        currentBase, 
        exceptAmount
    }
}

/**
 * Funcion para sumar a la factura el monto de la nota que se esta agregando
 * @param { ICreditNotesData }incomeNote 
 * @param { boolean } isCredit 
 * @param { number } exceptAmount 
 * @param { number } currentBase 
 * @returns { IcalculateDiffAmountNoteResult }
 */
export const addAmountToInvoiceByIncomeNote = (
    incomeNote: ICreditNotesData, 
    isCredit: boolean,
    exceptAmount: number,
    currentBase: number
): IcalculateDiffAmountNoteResult => {
    if(isCredit){
        currentBase-= +incomeNote.base;
        exceptAmount-= Number(incomeNote.base_excenta);
    }else{
        currentBase+= +incomeNote.base;
        exceptAmount+= Number(incomeNote.base_excenta);
    }

    return {
        currentBase, 
        exceptAmount
    }
}

/**
 * Funcion que calcula el ajuste del monto de la factura en base al cambio en el monto
 * de la nota que sufrio en el proceso de modificacion
 * 
 * @param { ICreditNotesData } incomeNote 
 * @param { ICreditNotesData } currentNote 
 * @param { boolean } isCredit 
 * @param { number } exceptAmount 
 * @param { number } currentBase 
 * @returns { IcalculateDiffAmountNoteResult }
 */
export const handleAmountsNoteByIdInvoiceChange = (
    incomeNote: ICreditNotesData, 
    currentNote: ICreditNotesData,
    isCredit: boolean,
    exceptAmount: number,
    currentBase: number
): IcalculateDiffAmountNoteResult => {
    if(incomeNote.id_invoice_affected === actualIdInvoice){
        const addResult = addAmountToInvoiceByIncomeNote(
            incomeNote,
            isCredit,
            exceptAmount,
            currentBase
        )

        currentBase = addResult.currentBase
        exceptAmount = addResult.exceptAmount
    }else{
         const outcomeResult = removeAmountToInvoiceByOutcomingNote(
            currentNote,
            isCredit,
            exceptAmount,
            currentBase
         )

         currentBase = outcomeResult.currentBase
         exceptAmount = outcomeResult.exceptAmount
    }

    return {
        currentBase, 
        exceptAmount
    }
                
}

/**
 * Funcion para saber si la nota que se esta agregando | eliminado | modificando 
 * es de la factura actual o no
 * @param { ICreditNotesData[] } incomeChange 
 * @returns { boolean }
 */
export const checkIsNotCurrentInvoiceOfIncomeChange = (
    incomeChange: ICreditNotesData[]
) => {
    if(incomeChange.length && incomeChange[0].id_invoice_affected !== actualIdInvoice) return true;
    return false
}

/**
 * Funcion para saber si existe alguna nota para modificar
 * @param { ICreditNotesData[] } currentNotes 
 * @param { React.MutableRefObject<ICreditNotesData[]> }currentRefNotes 
 * @returns 
 */
export const checkIfThereIsNoteToUpdate = (
    currentNotes: ICreditNotesData[],
    currentRefNotes: React.MutableRefObject<ICreditNotesData[]>
): IExistNoteToUpdate => {
    let incomeChange : ICreditNotesData[] = [];
    let indexSelected: number = 0;
    currentNotes.forEach((currentNote,index) =>{ 
        if(
            Number(currentRefNotes.current[index].base) !== Number(currentNote.base) || 
            Number(currentRefNotes.current[index].base_excenta) !== Number(currentNote.base_excenta) ||
            currentRefNotes.current[index].id_invoice_affected !== currentNote.id_invoice_affected
        ){
            incomeChange = [currentNote];
            indexSelected = index;
        }
    });

    return {
        incomeChange,
        indexSelected
    }
}

export const addNotesAmountsToBase = (
    base: number,
    baseExcempt : number | undefined,
    creditNotes: ICreditNotesForm[],
    debitNotes: ICreditNotesForm[],
    isExcempt: boolean
) => {  
    const field = isExcempt ? 'base_excenta' : 'base';
    let totalCreditNoteAmout = 0
    let totalDebitNoteAmout = 0
    let totalBase = isExcempt ? baseExcempt ?? 0 : base;
    creditNotes.forEach((creditNote) => {
        totalCreditNoteAmout+= creditNote[field] ?? 0;
    })

    debitNotes.forEach((creditNote) => {
        totalDebitNoteAmout+= creditNote[field] ?? 0;
    })

    totalBase+= totalDebitNoteAmout;
    totalBase-= totalCreditNoteAmout;

    return formatNumbersWithDecimas(totalBase);
} 