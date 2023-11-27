import React from 'react'
import './css/LoadingComponents.scss';
import { ILoadingComponent } from './types/LoadingComponent.dto';

const LoadingComponent: React.FC<ILoadingComponent> = ({customText}) => {
  const text = customText ?? 'Cargando...'
  return (
    <div className='containerLoader'>{text}</div>
  )
}

export default LoadingComponent