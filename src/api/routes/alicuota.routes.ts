import AxiosInstance from '../axios.confg'
import {
  IAlicuotaForm,
  IAlicuotas,
} from '@main/pages/Alicuota/models/Alicuota.dto'

export default {
  getAlicuotas: (fetchAll = 0) => {
    return AxiosInstance.get<IAlicuotas[]>(
      `configuration/alicuota?fetchAll=${fetchAll}`
    )
  },
  storeAlicuotas: (data: IAlicuotaForm) => {
    return AxiosInstance.post(`configuration/alicuota`, data)
  },
  updateAlicuotas: (data: IAlicuotaForm, id: number) => {
    return AxiosInstance.patch(`configuration/alicuota/${id}`, data)
  },
}
