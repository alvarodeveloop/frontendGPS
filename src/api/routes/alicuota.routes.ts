import AxiosInstance from '../axios.confg'
import {
  IAlicuotaForm,
  IAlicuotas,
} from '@main/pages/Alicuota/models/Alicuota.dto'

export default {
  getAlicuotas: (fetchAll?: number | undefined) => {
    const param = fetchAll ?? 0
    return AxiosInstance.get<IAlicuotas[]>(
      `configuration/alicuota?fetchAll=${param}`
    )
  },
  storeAlicuotas: (data: IAlicuotaForm) => {
    return AxiosInstance.post(`configuration/alicuota`, data)
  },
  updateAlicuotas: (data: IAlicuotaForm, id: number) => {
    return AxiosInstance.patch(`configuration/alicuota/${id}`, data)
  },
  deleteAlicuotas: (id: number) => {
    return AxiosInstance.delete(`configuration/alicuota/${id}`)
  },
}
