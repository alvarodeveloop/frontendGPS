import { IInitalReducerPurchaseBook, IPurchaseOperationsResult } from "@main/pages/BuySellBook/types/BuySellBook.dto";

export interface ITablePurchaseBookComponent{
    state: IInitalReducerPurchaseBook;
    editPurchase: (param : IPurchaseOperationsResult) => void; 
}