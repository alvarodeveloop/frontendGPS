import { IPurchaseBookActionReducer } from "@main/pages/BuySellBook/types/BuySellBook.dto";

export interface IDrawerPurchaseBook{
    isOpen: boolean;
    toggleDrawer: () => void
    idPeriod: number
    dispatchPurchase:  (value: IPurchaseBookActionReducer) => void;
}