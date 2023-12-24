import ModalInactivity from '@main/components/ModalInactivity/ModalInactivity'
import React, { useState } from 'react'
import { useIdleTimer } from 'react-idle-timer'

const InactivitySession: React.FC = (): JSX.Element => {
  const [open, setOpen] = useState(false)

  const onIdle = () => {
    setOpen(true)
  }

  const { reset } = useIdleTimer({
    onIdle,
    //timeout: 1000 * 60 * 15,
    timeout: 1000 * 60,
    throttle: 500,
  })

  return <ModalInactivity id="modalInactivity" open={open} setOpen={setOpen} reset={reset} />
}

export default InactivitySession
