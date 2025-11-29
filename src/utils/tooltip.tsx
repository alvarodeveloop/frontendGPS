/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import { OverlayTrigger, Tooltip } from 'react-bootstrap'
import { OverlayTriggerType } from 'react-bootstrap/esm/OverlayTrigger'
import { Placement } from 'react-bootstrap/esm/types'

interface IRenderTooltip {
  position: Placement | undefined
  children: React.ReactElement
  message: string
  trigger: OverlayTriggerType | OverlayTriggerType[] | undefined
}

export const RenderTooltip = (props: IRenderTooltip) => {
  const buildTooltip = (tooltipProps: any) => {
    return <Tooltip {...tooltipProps}>{props.message}</Tooltip>
  }

  return (
    <OverlayTrigger
      placement={props.position ?? 'auto'}
      delay={{ show: 250, hide: 250 }}
      overlay={buildTooltip}
      trigger={props.trigger ?? 'hover'}
    >
      <span>{props.children}</span>
    </OverlayTrigger>
  )
}
