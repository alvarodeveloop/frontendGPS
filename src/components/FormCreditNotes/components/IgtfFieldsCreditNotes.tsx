import React, { useEffect } from 'react'
import {
  ICreditNotesForm,
  IIgtfFieldsCreditNotes,
} from '../types/FormCreditNotes.dto'
import Input from '@main/components/Input/Input'
import { Col, Row } from 'react-bootstrap'

const IgtfFieldsCreditNotes: React.FC<
  IIgtfFieldsCreditNotes<ICreditNotesForm>
> = ({
  typeOperation,
  register,
  errors,
  igtfAmountHandler,
  companySlice,
  watchBaseIgtf,
}) => {
  /**
   * useEffect que hace trigger para calcular el % del igtf
   */
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      const amount = watchBaseIgtf ?? 0
      igtfAmountHandler(Number(amount))
    }, 500)

    return () => clearTimeout(delayDebounceFn)
  }, [watchBaseIgtf, igtfAmountHandler])

  if (typeOperation === 1 && companySlice.currentCompany.is_special) {
    return (
      <Row className="">
        <Col xs={12} md={6} lg={6}>
          <Input
            errors={errors}
            label="IGTF base (Monto en bss)"
            name="igtf_base"
            register={register}
            type="number"
            step="0.01"
          />
        </Col>
        <Col xs={12} md={6} lg={6}>
          <Input
            errors={errors}
            label="IGTF total"
            name="igtf_total"
            register={register}
            type="number"
            step="0.01"
            readonly
          />
        </Col>
      </Row>
    )
  }

  return <></>
}

export default IgtfFieldsCreditNotes
