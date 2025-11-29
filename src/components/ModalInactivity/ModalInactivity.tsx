import React, { useCallback, useEffect, useState } from 'react'
import { Modal } from 'react-bootstrap'
import { closeSession } from '@main/utils/session.functions'
import CustomButton from '../Buttons/Button'
import './ModalInactivity.scss';

const getTimerString = (timer: number): string => {
  if (timer === 60) return '1:00'
  else if (timer >= 10) return `0:${timer}`
  else return `0:0${timer}`
}

interface ModalInactivityProps {
  id: string
  open: boolean
  setOpen: (e: boolean) => void
  reset: () => void
}

/**
 * ModalInactivity component.
 *
 * @param {ModalInactivityProps} props - Component props.
 * @param {string} props.id - Id component.
 * @param {boolean} props.open - The modal is open or close.
 * @param {void} props.setOpen - Set the modal when is open or close.
 * @param {void} props.reset - Reset the idle timer library.
 *
 * @returns {React.FC} ModalInactivity component.
 */
const ModalInactivity: React.FC<ModalInactivityProps> = ({ id, open, setOpen, reset }) => {
  const [timer, setTimer] = useState(60)

  const handleSignOut = useCallback(async () => {
    setOpen(false)
    await closeSession()
  }, [setOpen])

  useEffect(() => {
    if (open) {
      if (!timer) {
        handleSignOut()
        return
      }

      const intervalId = setInterval(() => {
        setTimer(timer - 1)
      }, 1000)

      return () => clearInterval(intervalId)
    }

    return undefined
  }, [handleSignOut, open, timer])

  const onCloseModal = useCallback(() => {
    setOpen(false)
    setTimeout(() => {
      setTimer(60)
    }, 1000)
    reset()
  }, [reset, setOpen])

  return (

    <Modal show={open} centered onHide={handleSignOut} className='modalInactividad'>
        <Modal.Header className='headerModal'>
          <Modal.Title className='titleHeader'>Aviso de Inactividad</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p className='title1ModalInactivity'>
            Tu sesión caducará en
          </p>

          <p className='title2ModalInactivity'>
            <span>{getTimerString(timer)}</span> segundos
          </p>

          <p
            id={`${id}_modalBod y_thirdParagraph`}
          >
            <b id={`${id}_modalBody_thirdParagraphBold`}>¿Necesitas más tiempo?</b>
          </p>
        </Modal.Body>
        <Modal.Footer>
          <CustomButton 
              type='button'
              color='main'
              text='Si, seguir conectado'
              onClick={onCloseModal}
          />
          <CustomButton 
            type='button'
            color='secondary'
            text='No, cerrar sesion'
            onClick={handleSignOut}
          />
        </Modal.Footer>
      </Modal>
  )
}

export default ModalInactivity
