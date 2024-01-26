import { IInitalReducerSaleBook, ISaleBookActionReducer, ISaleOperationsResult } from "@main/pages/BuySellBook/types/BuySellBook.dto";

export interface ISaleBookDesktopComponent{
    idPeriod: number;
    dispatchSale:  (value: ISaleBookActionReducer) => void;
    toggleDrawerFilterSale: () => void
    state: IInitalReducerSaleBook;
    toggleDrawer: () => void
    editSale: (param : ISaleOperationsResult) => void; 
}

export interface ITableSaleBookTotalComponent{
    state: IInitalReducerSaleBook;
}