import { IInitalReducerSaleBook, ISaleBookActionReducer } from "@main/pages/BuySellBook/types/BuySellBook.dto";

export interface IDrawerSaleFilterBook{
    toggleDrawer: () => void;
    state: IInitalReducerSaleBook;
    dispatchSale: (action : ISaleBookActionReducer) => void
}

export interface IDrawerSaleFilterFormBook{
    fromDate: string;
    toDate: string;
    nroControl: string;
    nroInvoice: string;
    type_transaction: string;
}