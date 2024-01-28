import { IDeleteRecordPurchaseBook } from "@main/pages/BuySellBook/types/BuySellBook.dto";

export interface IModalDeleteSaleBookComponent{
    deleteRecord: IDeleteRecordPurchaseBook,
    deleteFunction : (id: number) => void,
    isOpenModal : boolean,
    onCloseModal: () => void ,
}