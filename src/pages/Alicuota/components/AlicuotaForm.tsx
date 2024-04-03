import Input from '@main/components/Input/Input'
import React, { useEffect } from 'react'
import { Col, Row } from 'react-bootstrap'
import { SubmitHandler, useForm } from 'react-hook-form'
import { IAlicuotaForm, IAlicuotaFormComponent } from '../models/Alicuota.dto'
import alicuotaRoutes from '@main/api/routes/alicuota.routes'
import { IALICUOTA_ACTIONS } from '../reducers/alicuota.actions'
import {
  displayToastErrorMessages,
  displayToastSuccessMessages,
} from '@main/utils/generalConfigsToast'
import { AxiosError } from 'axios'
import { IErrorAxios } from '@main/common/errorAxios.dto'
import CustomButton from '@main/components/Buttons/Button'

const AlicuotaForm: React.FC<IAlicuotaFormComponent> = ({
  editRecord,
  dispatch,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
    setFocus,
    reset,
    setValue,
    trigger,
  } = useForm<IAlicuotaForm>({
    mode: 'onBlur',
  })

  /**
   * useEffect para hacer focus al input de la alicuota
   */
  useEffect(() => {
    if (editRecord.id) {
      setValue('alicuota', editRecord.alicuota)
      trigger('alicuota')
    }

    setFocus('alicuota')
  }, [setFocus, editRecord, setValue, trigger])

  /**
   * Funcion para manejar el guardado de la alicuota
   * @param { IAlicuotaForm } data
   * @returns { Promise<void> }
   */
  const onSubmitHandler: SubmitHandler<IAlicuotaForm> = async (data) => {
    try {
      data.alicuota = Number(data.alicuota)
      const isUpdate = !!(editRecord.id && editRecord.id > 0)
      let word = 'guardada'

      if (isUpdate) {
        word = 'modificada'
        await alicuotaRoutes.updateAlicuotas(data, editRecord.id as number)
      } else {
        await alicuotaRoutes.storeAlicuotas(data)
      }
      localStorage.removeItem(import.meta.env.VITE_ALICUOTA_LOCALSTORAGE)
      displayToastSuccessMessages(`Alicuota ${word} con éxito`)
      setTimeout(() => {
        dispatch({
          type: IALICUOTA_ACTIONS.FETCH_ALICUOTA,
        })
      }, 250)
      clearForm()
    } catch (error) {
      displayToastErrorMessages(error as AxiosError<IErrorAxios>)
    }
  }

  /**
   * Funcion para resetear el formulario
   */
  const clearForm = () => {
    dispatch({
      type: IALICUOTA_ACTIONS.CANCEL_EDIT_RECORD,
    })
    reset()
  }

  return (
    <form onSubmit={handleSubmit(onSubmitHandler)}>
      <Row>
        <Col>
          <Input
            errors={errors}
            label="Alicuota"
            name="alicuota"
            register={register}
            type="number"
            step="0.01"
            required
            min={0}
          />
        </Col>
      </Row>
      <Row className="justify-content-center mt-4">
        <Col xs={10} lg={6}>
          <CustomButton
            color="main"
            text="Guardar Alicuota"
            type="submit"
            block
            isDisabled={!isValid || isSubmitting}
            isLoading={isValid && isSubmitting}
          />
        </Col>
        {editRecord.id ? (
          <Col xs={10} lg={6} className="mt-2 mt-lg-0">
            <CustomButton
              color="secondary"
              text="Cancelar"
              type="button"
              block
              onClick={clearForm}
            />
          </Col>
        ) : (
          ''
        )}
      </Row>
    </form>
  )
}

export default AlicuotaForm
