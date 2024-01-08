import React from "react";
import { OverlayTrigger, Tooltip } from "react-bootstrap"
import { OverlayInjectedProps } from "react-bootstrap/esm/Overlay";
import { OverlayTriggerType } from "react-bootstrap/esm/OverlayTrigger";
import { Placement } from "react-bootstrap/esm/types";

interface IRenderTooltip{
    position: Placement | undefined;
    children: React.ReactElement;
    message: string;
    trigger: OverlayTriggerType | OverlayTriggerType[] | undefined;
}

export const RenderTooltip = (props: IRenderTooltip) => {
    
    const buildTooltip = (tooltipProps: OverlayInjectedProps) => {
        return (
            <Tooltip {...tooltipProps}>
            {props.message}
            </Tooltip>
        )
    }

    return (
    <OverlayTrigger
      placement={props.position}
      delay={{ show: 250, hide: 400 }}
      overlay={buildTooltip}
      trigger={props.trigger}
    >
        <span>
            {props.children}
        </span>
    </OverlayTrigger>
  );


}