export interface ISaleAccordionMobileBookComponent{
    state: IInitalReducerSaleBook;
    editSale: (param : ISaleOperationsResult) => void; 
    deleteSaleHandler: (record: IDeleteRecordSaleBook) => void
}