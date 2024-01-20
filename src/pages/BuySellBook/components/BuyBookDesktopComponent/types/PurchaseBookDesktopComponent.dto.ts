import { GetPurchaseOperationsResult, IInitalReducerPurchaseBook, IPurchaseBookActionReducer } from "@main/pages/BuySellBook/types/BuySellBook.dto";

export interface IPurchaseBookDesktopComponent{
    idPeriod: number;
    dispatchPurchase:  (value: IPurchaseBookActionReducer) => void;
    state: IInitalReducerPurchaseBook;
    toggleDrawer: () => void
    editPurchase: (param : GetPurchaseOperationsResult) => void; 
}