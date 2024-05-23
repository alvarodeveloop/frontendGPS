import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer'
//import OpenSansRegular from '../fonts/open-sans.regular.ttf'
//import OpenSansBold from '../fonts/OpenSans-Bold.ttf'
import { getCurrentDate, getValueDateToDisplay } from '@main/utils/time'
import { IIslrRetainedPdf } from './types/IslrRetainedPdf.dto'
import IslrRetainedInformationPdf from './islrRetainedInformationPdf'
import HeaderTableIslrRetainedPdf from './headerTableIslrRetainedPdf'
import BodyTableIslrRetainedPdf from './bodyTableIslrRetainedPdf'
import TotalTdTableIslrRetainedPdf from './totalTdTableIslrRetainedPdf'
import { useMemo } from 'react'
import { formatNumbersWithDecimas } from '@main/utils/numbers'

// Create styles
const styles = StyleSheet.create({
  page: {
    backgroundColor: 'white',
    padding: '30pt 10pt 10pt 10pt',
  },
  borderTitle: {
    width: '100%',
  },
  marginBottonTitle: {
    marginBottom: 5,
  },
  mainTitleH1: {
    textAlign: 'center',
    fontSize: 12,
    fontFamily: 'Times-Bold',
    color: 'black',
    textTransform: 'uppercase',
    fontWeight: 'bold',
  },
  mainTitleH2: {
    fontSize: 11,
    textAlign: 'center',
    color: 'black',
  },
  containerFecha: {
    marginTop: 10,
    padding: '0pt 30pt',
  },
  textFecha: {
    fontSize: 10,
  },
  containerInformation: {
    padding: '0pt 30pt',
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
  containerInformationTitle: {
    marginBottom: 5,
    marginTop: 10,
  },
  textInformationTitle: {
    fontSize: 8,
    textDecoration: 'underline',
  },
  tableContainer: {
    padding: '0pt 30pt',
    marginTop: 10,
    width: '100%',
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
    width: '10%',
    padding: 5,
    border: '1pt solid black',
    alignContent: 'center',
    justifyContent: 'center',
  },
  cellTableBody: {
    width: '9.09%',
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
  textCellTableTotal: {
    fontSize: 8,
    textAlign: 'right',
  },
  cellColSpanTotal: {
    width: '45.45%',
    textAlign: 'right',
    padding: 5,
    borderRight: '1pt solid black',
    borderBottom: '1pt solid black',
    borderLeft: '1pt solid black',
    borderTop: '0pt',
    alignContent: 'center',
    justifyContent: 'center',
  },
  signContainer: {
    marginTop: 50,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  signMainChildContainer: {
    width: '60%',
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  childSignContainer: {
    width: '40%',
    borderTop: '1pt solid black',
  },
  textChildSignContiner: {
    textAlign: 'center',
    fontSize: 10,
    marginTop: 10,
  },
})

// Create Document Component
const IslrRetainedPdf: React.FC<IIslrRetainedPdf> = ({
  body,
  companySelector,
}) => {
  const baseIslr = useMemo(() => {
    if (body.islr_is_accumulated) {
      const totalBase = body.total / (body.alicuota / 100 + 1)
      return formatNumbersWithDecimas(
        (totalBase *
          (body.islr_base_percentage / 100) *
          body.islr_tax_percentage) /
          100
      )
    } else {
      return formatNumbersWithDecimas(
        (body.base *
          (body.islr_base_percentage / 100) *
          body.islr_tax_percentage) /
          100
      )
    }
  }, [body])
  return (
    <Document>
      <Page size="A4" orientation="landscape" style={styles.page}>
        <View style={styles.borderTitle}>
          <Text style={[styles.mainTitleH1, styles.marginBottonTitle]}>
            {companySelector.currentCompany.razon_social}
          </Text>
          <Text style={[styles.mainTitleH2, styles.marginBottonTitle]}>
            {companySelector.currentCompany.rif}
          </Text>
          <Text style={styles.mainTitleH1}>
            COMPROBANTE DE RETENCIÓN DE IMPUESTO SOBRE LA RENTA
          </Text>
        </View>
        <View style={styles.containerFecha}>
          <Text style={styles.textFecha}>
            Fecha: {getValueDateToDisplay(getCurrentDate())}
          </Text>
        </View>
        <View style={styles.containerInformation}>
          <View style={styles.containerInformationTitle}>
            <Text style={styles.textInformationTitle}>
              DATOS DEL AGENTE DE RETENCIÓN
            </Text>
          </View>
          <IslrRetainedInformationPdf
            isFirstDiv
            firstTitle="NOMBRE O RAZON SOCIAL DEL AGENTE DE RETENCIÓN:"
            firstContent={companySelector.currentCompany.razon_social}
          />
          <IslrRetainedInformationPdf
            firstTitle="RIF:"
            firstContent={companySelector.currentCompany.rif}
          />
          <IslrRetainedInformationPdf
            firstTitle="DIRECCIÓN FISCAL DEL AGENTE DE RETENCIÓN:"
            firstContent={companySelector.currentCompany.direccion}
          />
          <View style={styles.containerInformationTitle}>
            <Text style={styles.textInformationTitle}>
              DATOS DEL BENEFICIARIO
            </Text>
          </View>
          <IslrRetainedInformationPdf
            isFirstDiv
            firstTitle="NOMBRE O RAZON SOCIAL DEL SUJETO RETENIDO:"
            firstContent={body.razon_social}
          />
          <IslrRetainedInformationPdf
            firstTitle="RIF:"
            firstContent={body.rif_provider}
          />
          <IslrRetainedInformationPdf
            firstTitle="DIRECCIÓN:"
            firstContent={body.address}
          />
        </View>
        <View style={styles.tableContainer}>
          <HeaderTableIslrRetainedPdf styles={styles} />
          <BodyTableIslrRetainedPdf
            styles={styles}
            body={body}
            baseIslr={baseIslr}
          />
          <TotalTdTableIslrRetainedPdf
            styles={styles}
            body={body}
            baseIslr={baseIslr}
          />
        </View>
        <View style={styles.signContainer}>
          <View style={styles.signMainChildContainer}>
            <View style={styles.childSignContainer}>
              <Text style={styles.textChildSignContiner}>
                AGENTE DE RENTECIÓN
              </Text>
            </View>
            <View style={styles.childSignContainer}>
              <Text style={styles.textChildSignContiner}>
                AGENTE DE RETENIDO
              </Text>
            </View>
          </View>
        </View>
      </Page>
    </Document>
  )
}

export default IslrRetainedPdf
