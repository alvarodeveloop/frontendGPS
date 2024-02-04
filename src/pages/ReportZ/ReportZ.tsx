import CustomTabs from "@main/components/Tabs/CustomTabs";
import { AppState } from "@main/redux-store/appStore";
import { ICompaniesStoreSlice } from "@main/redux-store/companiesSlice/companies.slice.dto";
import { useState } from "react";
import { Col, Container, Row, Tab } from "react-bootstrap";
import { useSelector } from "react-redux";
import PurchaseReportZComponent from "./components/PurchaseReportZComponent/PurchaseReportZComponent";

export const ReportZ = () => {

  const companySelector : ICompaniesStoreSlice = useSelector((state: AppState) => state.companyReducer);

  const [activeKey, setActiveKey] = useState<string>('compras');

  const tabActiveKeyHandler = (tab: string | null) => {
    if(!tab) return
    setActiveKey(tab);
  }

  return (
    <Container fluid>
      <Row className="mt-4">
        <Col>
          <CustomTabs
            defaultActiveKey='ordinario'
            id="fill-tab-companies"
            className="mb-3"
            fill
            activeKey={activeKey}
            onSelect={(k) => tabActiveKeyHandler(k)}

          >
            <Tab eventKey="compras" title="Compras">
              {activeKey === "compras" && (
                <PurchaseReportZComponent 
                  idPeriod={companySelector.currentCompany.idPeriod}
                />
              )}
            </Tab>
            <Tab eventKey="ventas" title="Ventas">
              Ventas z
            </Tab>
            <Tab eventKey="gastos" title="Gastos">
              Gastos z
            </Tab>
          </CustomTabs>
        </Col>
      </Row>
    </Container>
  );
}
