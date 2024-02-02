import { ISaleBookActionReducer } from "@main/pages/BuySellBook/types/BuySellBook.dto";
import { IFormSaleBook } from "../../SaleFormComponent/types/SaleBookFormComponent.dto";

export interface IDrawerSaleBook{
    isOpen: boolean;
    toggleDrawer: () => void
    dispatchSale:  (value: ISaleBookActionReducer) => void;
    editSale: IFormSaleBook
}