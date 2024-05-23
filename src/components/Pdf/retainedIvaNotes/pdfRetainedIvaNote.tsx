import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer'
//import OpenSansRegular from '../fonts/open-sans.regular.ttf'
//import OpenSansBold from '../fonts/OpenSans-Bold.ttf'
import { getCurrentDate, getValueDateToDisplay } from '@main/utils/time'
import { IRetainedIvaNotePdf } from './types/retainedIvaNote.dto'
import RetainedIvaNoteInformationPdf from './retainedIvaNoteInformationPdf'
import TitleHeaderTableRetainedIvaNotePdf from './titleHeaderTableRetainedIvaNotePdf'
import HeaderTableIvaRetainedNotePdf from './headerTableIvaRetainedNotePdf'
import BodyTableIvaRetainedNotePdf from './bodyTableIvaRetainedNotePdf'
import TotalTdTableIvaRetainedNotePdf from './totalTdTableIvaRetainedNotePdf'

// Create styles
const styles = StyleSheet.create({
  page: {
    backgroundColor: 'white',
    padding: '10pt 10pt',
  },
  borderContainers: {
    border: '1pt solid black',
    padding: '20pt 20pt',
    width: '100%',
  },
  mainTitleH1: {
    textAlign: 'center',
    textDecoration: 'underline',
    fontSize: '20pt',
    fontWeight: 'bold',
    color: 'black',
  },
  mainTitleDescription: {
    fontWeight: 'extrabold',
    fontSize: '8pt',
    marginTop: 10,
  },
  rowInformation: {
    flexDirection: 'row',
    width: '100%',
    marginTop: 10,
  },
  colInformation: {
    width: '50%',
    textAlign: 'left',
  },
  titleInformation: {
    fontSize: 10,
    marginBottom: 5,
  },
  contentInformation: {
    fontSize: 8,
  },
  tableContainer: {
    border: '1pt solid black',
    padding: '10pt 10pt 60pt 10pt',
    width: '100%',
  },
  tdColspanTableTitle: {
    width: '57.1%',
  },
  tdColspanTableTitleFill: {
    width: '28.7%',
    padding: 5,
    border: '1px solid black',
    alignContent: 'center',
    justifyContent: 'center',
  },
  textTdTableTitle: {
    fontSize: 10,
    textAlign: 'center',
  },
  trHeader: {
    flexDirection: 'row',
    width: '100%',
  },
  trBody: {
    flexDirection: 'row',
    width: '100%',
  },
  cellTable: {
    width: '7.4%',
    padding: 5,
    border: '1pt solid black',
    alignContent: 'center',
    justifyContent: 'center',
  },
  cellTableBody: {
    width: '7.4%',
    padding: 5,
    borderRight: '1pt solid black',
    borderBottom: '1pt solid black',
    borderLeft: '1pt solid black',
    borderTop: '0pt',
    alignContent: 'center',
    justifyContent: 'center',
  },
  textCellTable: {
    fontSize: 8,
    textAlign: 'center',
  },
  cellColSpanTotal: {
    width: '81.4%',
    textAlign: 'right',
    padding: 5,
    borderRight: '1pt solid black',
    borderBottom: '1pt solid black',
    borderLeft: '1pt solid black',
    borderTop: '0pt',
    alignContent: 'center',
    justifyContent: 'center',
  },
  textCellTableTotal: {
    fontSize: 8,
  },
  signContainer: {
    marginTop: 10,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  childContainerLeft: {
    width: '40%',
    height: '60pt',
    border: '1pt solid black',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
  },
  textChildContainerLeft: {
    fontSize: 10,
    paddingRight: 5,
  },
  childContainerRight: {
    width: '40%',
    height: '60pt',
    border: '1pt solid black',
    alignItems: 'flex-start',
    justifyContent: 'flex-end',
  },
  textChildContainerRight: {
    fontSize: 10,
    paddingLeft: 5,
  },
})

// Create Document Component
const PdfIvaRetainedNote: React.FC<IRetainedIvaNotePdf> = ({
  body,
  typeOperation,
  companySelector,
}) => {
  /**
   * Funcion para obtener la razon social del agente de rentencion
   * @returns { string }
   */
  const getRazonSocialWithholdingAgent = () => {
    if (typeOperation !== 1) {
      return companySelector.currentCompany.razon_social
    }
    return body.razon_social
  }

  /**
   * Funcion para obtener el rif del agente de rentencion
   * @returns { string }
   */
  const getRiflWithholdingAgent = () => {
    if (typeOperation !== 1) {
      return companySelector.currentCompany.rif
    }

    return body.rif_provider
  }

  /**
   * Funcion para desplegar la direccion del agente de retencion
   */
  const getAddressWithholdingAgent = () => {
    if (typeOperation !== 1) {
      return companySelector.currentCompany.direccion
    }

    return body.address
  }

  /**
   * Funcion para obtener la razon social del agente retenido
   * @returns
   */
  const getRazonSocialRetainedAgent = () => {
    if (typeOperation !== 1) {
      return body.razon_social
    }

    return companySelector.currentCompany.razon_social
  }

  /**
   * Funcion para obtener el rif del agente retenido
   * @returns { string }
   */
  const getRifRetainedAgent = () => {
    if (typeOperation !== 1) {
      return body.rif_provider
    }

    return companySelector.currentCompany.rif
  }

  return (
    <Document>
      <Page size="A4" orientation="landscape" style={styles.page}>
        <View style={styles.borderContainers}>
          <Text style={styles.mainTitleH1}>
            COMPROBANTE DE RETENCIÓN DE IVA
          </Text>
          <Text style={styles.mainTitleDescription}>
            LEYIVA- ART 11: "SERÁN RESPONSABLES DELPAGO DELIMPUESTO EN CALIDAD
            DE AGENTES DE RETENCIÓN, LOS COMPRADORES O ADQUIRIENTES DE
            DETERMINADOS BIENES YLOS RECEPTORES DE CIERTOS SERVICIOS, AQUIENES
            LAADMINISTRACIÓN TRIBUTARIADESIGNE COMO TAL"
          </Text>
        </View>
        <View style={styles.borderContainers}>
          <RetainedIvaNoteInformationPdf
            firstTitle="0.NRO COMPROBANTE"
            firstContent={body.voucher}
            secondTitle="1.FECHA"
            secontContent={getValueDateToDisplay(getCurrentDate())}
            companySelector={companySelector}
          />
          <RetainedIvaNoteInformationPdf
            firstTitle="2. NOMBRE O RAZON SOCIAL DE LA GENTE DE RETENCION"
            firstContent={getRazonSocialWithholdingAgent()}
            secondTitle="3. REGISTRO DE INFORMACIÓN FISCAL DEL AGENTE DE RETENCIÓN:"
            secontContent={getRiflWithholdingAgent()}
            companySelector={companySelector}
          />
          <RetainedIvaNoteInformationPdf
            firstTitle="4. PERIODO FISCAL:"
            firstContent=""
            secondTitle="5. DIRECCIÓN FISCAL DEL AGENTE DE RETENCION:"
            secontContent={getAddressWithholdingAgent()}
            isPeriodoFiscal
            companySelector={companySelector}
          />
          <RetainedIvaNoteInformationPdf
            firstTitle="6. NOMBRE O RAZON SOCIAL DEL SUJETO RETENIDO:"
            firstContent={getRazonSocialRetainedAgent()}
            secondTitle="7. REGISTRO DE INFORMACIÓN FISCAL DEL SUJETO RETENIDO:"
            secontContent={getRifRetainedAgent()}
            companySelector={companySelector}
          />
        </View>
        <View style={styles.tableContainer}>
          <TitleHeaderTableRetainedIvaNotePdf styles={styles} />
          <HeaderTableIvaRetainedNotePdf styles={styles} />
          <BodyTableIvaRetainedNotePdf styles={styles} body={body} />
          <TotalTdTableIvaRetainedNotePdf styles={styles} body={body} />
        </View>
        <View style={styles.signContainer}>
          <View style={styles.childContainerLeft}>
            <Text style={styles.textChildContainerLeft}>
              FIRMA Y SELLO AGENTE DE RENTECIÓN
            </Text>
          </View>
          <View style={styles.childContainerRight}>
            <Text style={styles.textChildContainerRight}>
              FIRMA Y SELLO AGENTE RETENIDO
            </Text>
          </View>
        </View>
      </Page>
    </Document>
  )
}

export default PdfIvaRetainedNote
