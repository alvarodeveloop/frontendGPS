import { IInitalReducerPurchaseBook, IPurchaseBookActionReducer, IPurchaseOperationsResult } from "@main/pages/BuySellBook/types/BuySellBook.dto";

export interface IPurchaseBookDesktopComponent{
    idPeriod: number;
    dispatchPurchase:  (value: IPurchaseBookActionReducer) => void;
    toggleDrawerFilterPurchase: () => void
    state: IInitalReducerPurchaseBook;
    toggleDrawer: () => void
    editPurchase: (param : IPurchaseOperationsResult) => void; 
}

export interface ITablePurchaseBookTotalComponent{
    state: IInitalReducerPurchaseBook;
}