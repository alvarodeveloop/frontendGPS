import { IDeleteRecordPurchaseBook } from "@main/pages/BuySellBook/types/BuySellBook.dto";

export interface IModalDeletePurchaseBookComponent{
    deleteRecord: IDeleteRecordPurchaseBook,
    deleteFunction : (id: number) => void,
    isOpenModal : boolean,
    onCloseModal: () => void ,
}