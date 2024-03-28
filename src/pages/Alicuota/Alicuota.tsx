import CustomTable from '@main/components/Table/Table'
import { Col, Container, Row } from 'react-bootstrap'
import { IAlicuotas } from './models/Alicuota.dto'
import { useCallback, useEffect, useReducer } from 'react'
import alicuotaRoutes from '@main/api/routes/alicuota.routes'
import { displayToastErrorMessages } from '@main/utils/generalConfigsToast'
import { AxiosError } from 'axios'
import { IErrorAxios } from '@main/common/errorAxios.dto'
import { RenderTooltip } from '@main/utils/tooltip'
import CustomButton from '@main/components/Buttons/Button'
import { PencilFill, XCircle } from 'react-bootstrap-icons'
import {
  AlicuotaReducer,
  AlicuotaReducerInitialState,
} from './reducers/alicuota.reducer'
import { IALICUOTA_ACTIONS } from './reducers/alicuota.actions'
import LoadingComponent from '@main/components/Loading/LoadingComponent'
import AlicuotaForm from './components/AlicuotaForm'
import style from './css/Alicuota.module.scss'

const theads = ['#', 'Alicuota', 'Acciones']

const Alicuota = () => {
  const [state, dispatch] = useReducer(
    AlicuotaReducer,
    AlicuotaReducerInitialState
  )

  const fetchAlicuotas = useCallback(async () => {
    try {
      const result = await alicuotaRoutes.getAlicuotas()
      dispatch({
        type: IALICUOTA_ACTIONS.FETCHED_ALICUOTA,
        payload: {
          alicuotas: result.data,
        },
      })
    } catch (error) {
      displayToastErrorMessages(error as AxiosError<IErrorAxios>)
    }
  }, [])

  useEffect(() => {
    if (state.shouldFetchAlicuotas) {
      fetchAlicuotas()
    }
  }, [fetchAlicuotas, state.shouldFetchAlicuotas])

  const editAlicuota = (alicuota: IAlicuotas) => {
    dispatch({
      type: IALICUOTA_ACTIONS.EDIT_ALICUOTA,
      payload: {
        editRecord: {
          alicuota: alicuota.alicuota,
          id: alicuota.id,
        },
      },
    })
  }

  const deleteAlicuota = (alicuota: IAlicuotas) => {
    dispatch({
      type: IALICUOTA_ACTIONS.DELETE_ALICUOTA,
      payload: {
        deleteRecord: {
          id: alicuota.id,
        },
      },
    })
  }

  return (
    <Container className={style.mainContainer}>
      {state.isLoading && <LoadingComponent />}
      <Row className={style.mainRow}>
        <Col md={6}>
          <AlicuotaForm dispatch={dispatch} editRecord={state.editRecord} />
        </Col>
        <Col md={6} xs={12}>
          <CustomTable theads={theads}>
            {state.alicuotas.map((alicuota, index) => (
              <tr key={`alicuota-${alicuota.alicuota}`}>
                <td>{index + 1}</td>
                <td>{alicuota.alicuota}%</td>
                <td>
                  <RenderTooltip
                    position="top"
                    message="Editar"
                    trigger={['hover', 'focus']}
                  >
                    <CustomButton
                      type="button"
                      color="secondary"
                      text={<PencilFill />}
                      onClick={() => editAlicuota(alicuota)}
                    />
                  </RenderTooltip>
                  <RenderTooltip
                    position="top"
                    message="Eliminar"
                    trigger={['hover', 'focus']}
                  >
                    <CustomButton
                      type="button"
                      color="red"
                      className="actionButtonsTable"
                      text={<XCircle />}
                      onClick={() => deleteAlicuota(alicuota)}
                    />
                  </RenderTooltip>
                </td>
              </tr>
            ))}
          </CustomTable>
        </Col>
      </Row>
    </Container>
  )
}

export default Alicuota
