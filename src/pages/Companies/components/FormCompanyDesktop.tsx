import CustomTabs from '@main/components/Tabs/CustomTabs'
import React from 'react'
import { Col, Row, Tab } from 'react-bootstrap'
import FormCompanyInfo from './FormCompanyInfo'
import FormCompanyRRLL from './FormCompanyRRLL'
import FormCompanyPeriodFiscal from './FormCompanyPeriodFiscal'
import CustomButton from '@main/components/Buttons/Button'
import { ICompaniesForm, IFormCompanyDesktop } from '../types/Companies.dto'

const FormCompanyDesktop: React.FC<IFormCompanyDesktop<ICompaniesForm>> = ({
    activeKey,
    cancelToggleDrawer,
    errors,
    estados,
    handleStateChange,
    handleTabActiveKey,
    isSubmitting,
    isValid,
    municipiosSelect,
    periodFiscal,
    register,
    representantesLegales,
    removePeriodFiscalHandler,
    setPeriodFiscalHandler,
    removeRRLLHandler,
    setRepresentanteLegal,
    watch
}) => {
  return (
    <>
        <CustomTabs
            defaultActiveKey='info'
            id="fill-tab-companies"
            className="mb-3"
            fill
            activeKey={activeKey}
            onSelect={(k) => handleTabActiveKey(k)}
        >
            <Tab eventKey="info" title="Datos Empresa">
                <FormCompanyInfo 
                    errors={errors}
                    estados={estados}
                    handleStateChange={handleStateChange}
                    municipiosSelect={municipiosSelect}
                    register={register}
                    stepFormHandler={() => {}}
                    isValidPrincipalForm={isValid}
                    cancelToggleDrawer={() => {}}
                    watch={watch}
                />
            </Tab>
            <Tab eventKey="rrll" title="Representantes Legales">
                <FormCompanyRRLL 
                    representantesLegales={representantesLegales}
                    setRepresentanteLegal={setRepresentanteLegal}
                    removeRRLLHandler={removeRRLLHandler}
                    stepFormHandler={() => {}}
                    cancelToggleDrawer={() => {}}
                />
            </Tab>
            <Tab eventKey="periodo_fiscal" title="Ejercicios Fiscales">
                <FormCompanyPeriodFiscal 
                    periodFiscal={periodFiscal}
                    removePeriodFiscalHandler={removePeriodFiscalHandler}
                    setPeriodFiscalHandler={setPeriodFiscalHandler}
                    isSubmittingPrincipalForm={false}
                    isValidPrincipalForm={false}
                    stepFormHandler={() => {}}
                    cancelToggleDrawer={() => {}}
                />  
            </Tab>
        </CustomTabs>

        <Row className='justify-content-center mt-4'>
            <Col xs={10} lg={6}>
                <CustomButton 
                    color='main'
                    text='Guardar Empresa'
                    type='submit'
                    block
                    isDisabled={!isValid || isSubmitting}
                    isLoading={isValid && isSubmitting}
                />
            </Col>
            <Col xs={10} lg={6} className='mt-2 mt-lg-0'>
                <CustomButton 
                    color='secondary'
                    text='Cancelar'
                    type='button'
                    block
                    onClick={cancelToggleDrawer}
                />
            </Col>
        </Row>
    </>
  )
}

export default FormCompanyDesktop