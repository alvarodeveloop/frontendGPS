import React, { ChangeEvent, useMemo, useState } from 'react'
import { Col, Form, Modal, Row } from 'react-bootstrap'
import { IModalCompanies } from './types/ModalCompanies.dto'
import CustomButton from '@main/components/Buttons/Button'
import { setCurrentCompanyFC } from '@main/redux-store/companiesSlice/companies.slice'
import { AppDispatch, useAppDispatch } from '@main/redux-store/appStore'

const ModalCompanies: React.FC<IModalCompanies> = ({
  companies,
  isOpen,
  toggleModalCompanies,
  currentCompany,
}) => {
  const dispatch: AppDispatch = useAppDispatch()

  const [selectedCompany, setSelectedCompany] = useState<{
    razon_social: string
    rif: string
    direccion: string
  }>({
    direccion: currentCompany.direccion,
    razon_social: currentCompany.razon_social,
    rif: currentCompany.rif,
  })

  const [isSpecial, setIspecial] = useState<boolean>(false)

  const [selectedPeriod, setSelectedPeriod] = useState<number>(
    currentCompany.idPeriod
  )

  const currentPeriods = useMemo(() => {
    const periods = companies.find(
      (company) => company.razon_social === selectedCompany.razon_social
    )?.periods
    if (
      periods?.length &&
      currentCompany.razon_social !== selectedCompany.razon_social
    ) {
      setSelectedPeriod(periods[0].id)
    }

    return periods
  }, [companies, selectedCompany, currentCompany.razon_social])

  const companiesChangeHandler = (e: ChangeEvent<HTMLSelectElement>) => {
    const company = companies.find(
      (element) => element.razon_social === e.target.value
    )
    if (!company) return
    setSelectedCompany({
      direccion: company.direccion,
      razon_social: company.razon_social,
      rif: company.rif,
    })
    setIspecial(company.contribuyente_especial)
  }

  const periodsChangeHandler = (e: ChangeEvent<HTMLSelectElement>) => {
    setSelectedPeriod(+e.target.value)
  }

  const isAbleToApplyChanges = useMemo(() => {
    return (
      selectedCompany.razon_social === currentCompany.razon_social &&
      +selectedPeriod === +currentCompany.idPeriod
    )
  }, [selectedCompany, selectedPeriod, currentCompany])

  const applyChangesHandler = () => {
    const currentPeriod = currentPeriods?.find(
      (period) => period.id === selectedPeriod
    )
    if (currentPeriod) {
      dispatch(
        setCurrentCompanyFC(
          selectedCompany.razon_social,
          selectedPeriod,
          currentPeriod.period,
          isSpecial,
          selectedCompany.direccion,
          selectedCompany.rif
        )
      )

      toggleModalCompanies()
    }
  }

  return (
    <Modal
      show={isOpen}
      centered
      onHide={toggleModalCompanies}
      className="modalInactividad"
      size="lg"
    >
      <Modal.Header className="headerModal" closeButton>
        <Modal.Title className="titleHeader">
          Cambiar compañias | periodos
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Row className="mt-2">
          <Col xs={12} md={6}>
            <Form.Label>Companias</Form.Label>
            <Form.Select
              aria-label="Companias"
              onChange={companiesChangeHandler}
              value={selectedCompany.razon_social}
            >
              {companies.map((company, index: number) => (
                <option
                  key={`${index}-compania_modal_select`}
                  value={company.razon_social}
                >
                  {company.razon_social}
                </option>
              ))}
            </Form.Select>
          </Col>
          <Col xs={12} md={6} className="mt-2 mt-md-0">
            <Form.Label>Periodos</Form.Label>
            <Form.Select
              aria-label="Companias"
              onChange={periodsChangeHandler}
              value={selectedPeriod}
              defaultValue={selectedPeriod}
            >
              {currentPeriods?.map((period, index: number) => (
                <option key={`${index}-periods_modal_select`} value={period.id}>
                  {period.period}
                </option>
              ))}
            </Form.Select>
          </Col>
        </Row>
      </Modal.Body>
      <Modal.Footer>
        <CustomButton
          type="button"
          color="main"
          text="Aplicar Cambios"
          isDisabled={isAbleToApplyChanges}
          onClick={applyChangesHandler}
        />
        <CustomButton
          type="button"
          color="secondary"
          text="Cancelar"
          onClick={toggleModalCompanies}
        />
      </Modal.Footer>
    </Modal>
  )
}

export default ModalCompanies
