import { IDeleteRecordPurchaseBook, IInitalReducerSaleBook, ISaleOperationsResult } from "@main/pages/BuySellBook/types/BuySellBook.dto";

export interface ISaleAccordionMobileBookComponent{
    state: IInitalReducerSaleBook;
    editSale: (param : ISaleOperationsResult) => void; 
    deleteSaleHandler: (record: IDeleteRecordPurchaseBook) => void
}