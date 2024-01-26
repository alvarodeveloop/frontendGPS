export interface IModalDeleteSaleBookComponent{
    deleteRecord: IDeleteRecordSaleBook,
    deleteFunction : (id: number) => void,
    isOpenModal : boolean,
    onCloseModal: () => void ,
}