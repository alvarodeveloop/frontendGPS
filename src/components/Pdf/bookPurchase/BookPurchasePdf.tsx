import { Document, Page, StyleSheet, Text, View } from '@react-pdf/renderer'
import React from 'react'
import { IBookPurchasePdf } from './types/BookPurchasePdf.types'
import TableHeaderBookPurchasePdf from './components/TableHeaderBookPurchasePdf'

// Create styles
const styles = StyleSheet.create({
  page: {
    backgroundColor: 'white',
    padding: '10pt 10pt',
  },
  borderContainers: {
    padding: '20pt 20pt',
    width: '100%',
  },
  mainTitleH1: {
    textAlign: 'center',
    fontSize: '10pt',
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 3,
  },
  tableContainer: {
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
    width: '5.5%',
    padding: 5,
    border: '1pt solid black',
    alignContent: 'center',
    justifyContent: 'center',
  },
  cellTableBody: {
    width: '5.5%',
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
    textTransform: 'uppercase',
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

const BookPurchasePdf: React.FC<IBookPurchasePdf> = ({ companySelector }) => {
  return (
    <Document>
      <Page size="A3" orientation="landscape" style={styles.page}>
        <View style={styles.borderContainers}>
          <Text style={styles.mainTitleH1}>
            {companySelector.currentCompany.razon_social}
          </Text>
          <Text style={styles.mainTitleH1}>
            {companySelector.currentCompany.rif}
          </Text>
          <Text style={styles.mainTitleH1}>
            {companySelector.currentCompany.direccion}
          </Text>
          <Text style={styles.mainTitleH1}>
            Compras de 01 al 15 de Diciembre 2023
          </Text>
          <Text style={styles.mainTitleH1}>Identificación Factura</Text>
          <Text style={styles.mainTitleH1}>Impuesto al valor agregado</Text>
        </View>
        <TableHeaderBookPurchasePdf styles={styles} />
      </Page>
    </Document>
  )
}

export default BookPurchasePdf
