export interface IModalDelete {
  idDelete: number
  title: string
  deleteFunction: (param: number) => void
  isOpenModal: boolean
  onCloseModal: () => void
  text?: string
}
