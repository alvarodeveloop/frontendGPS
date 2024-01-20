import { IPurchaseBookActionReducer } from "@main/pages/BuySellBook/types/BuySellBook.dto";
import { IFormPurchaseBook } from "../../PurchaseFormComponent/types/PurchaseBookFormComponent.dto";

export interface IDrawerPurchaseBook{
    isOpen: boolean;
    toggleDrawer: () => void
    idPeriod: number
    dispatchPurchase:  (value: IPurchaseBookActionReducer) => void;
    editPurchase: IFormPurchaseBook
}