import { IDeleteRecordPurchaseBook, IInitalReducerSaleBook, ISaleOperationsResult } from "@main/pages/BuySellBook/types/BuySellBook.dto";

export interface ITableSaleBookComponent{
    state: IInitalReducerSaleBook;
    editSale: (param : ISaleOperationsResult) => void; 
    deleteSaleHandler: (record: IDeleteRecordPurchaseBook) => void
}